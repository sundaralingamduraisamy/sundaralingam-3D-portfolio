import { Suspense, useEffect, useState, useRef, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ScrollControls, Scroll, useScroll } from '@react-three/drei';
import { CameraRig } from './CameraRig';
import { DataTerrain } from './DataTerrain';

// Intercepts custom events to natively scroll the 3D scroll container
function ScrollToAnchor() {
  const scroll = useScroll();

  useEffect(() => {
    const handleScrollTo = (e: CustomEvent) => {
      const targetId = e.detail;
      if (targetId === 'top') {
        scroll.el.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      
      const targetElement = document.getElementById(targetId);
      if (targetElement && scroll.el) {
        // Since drei's ScrollControls applies a damped CSS transform `translate3d(0, -dampedScrollTop, 0)`,
        // the visual position of the element (targetRect.top) is its true offset MINUS the damped scroll.
        // Therefore, trueOffset = visualTop + dampedScrollTop.
        const targetRect = targetElement.getBoundingClientRect();
        
        // Calculate the current damped scroll position in pixels
        const maxScroll = (scroll.pages - 1) * window.innerHeight;
        const dampedScrollTop = scroll.offset * maxScroll;
        
        // Calculate the exact target offset from the very top of the scrollable area
        // Subtract 100px to account for the fixed Navbar
        const offsetTop = targetRect.top + dampedScrollTop - 100;
        
        // Instantly jump the native scroll. `drei` damping will smoothly animate the visual transition!
        scroll.el.scrollTo({ top: offsetTop, behavior: 'auto' });
      }
    };

    window.addEventListener('scrollToId', handleScrollTo as EventListener);
    return () => window.removeEventListener('scrollToId', handleScrollTo as EventListener);
  }, [scroll]);

  return null;
}

// Preserves scroll position when dynamicPages changes.
// Without this, ScrollControls resets scroll to 0 on every re-render with a new `pages` prop.
function ScrollPreserver({ pages }: { pages: number }) {
  const scroll = useScroll();
  const prevPagesRef = useRef(pages);
  const savedScrollPxRef = useRef(0);

  // Continuously track the scroll position in pixels on every frame
  useFrame(() => {
    const maxScroll = (prevPagesRef.current - 1) * window.innerHeight;
    savedScrollPxRef.current = scroll.offset * maxScroll;
  });

  // When pages changes, restore the saved pixel position
  useEffect(() => {
    if (prevPagesRef.current !== pages && scroll.el) {
      const targetPx = savedScrollPxRef.current;
      // Use a small delay to ensure ScrollControls has finished re-rendering its container
      requestAnimationFrame(() => {
        scroll.el.scrollTo({ top: targetPx, behavior: 'auto' });
      });
      prevPagesRef.current = pages;
    }
  }, [pages, scroll]);

  return null;
}

// The HTML Overlay containing the React components
function HtmlOverlay({ children, onHeightChange }: { children: React.ReactNode, onHeightChange: (pages: number) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const updatePages = () => {
      if (containerRef.current) {
        // Use scrollHeight for a stable height calculation (ignores CSS transforms like translateY)
        const height = containerRef.current.scrollHeight;
        const vh = window.innerHeight;
        // Use exact math for pages to perfectly map scroll height
        onHeightChange(height / vh);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      updatePages();
    });

    resizeObserver.observe(containerRef.current);
    window.addEventListener('resize', updatePages);
    
    // Initial updates to catch lazy loading or slow rendering elements
    setTimeout(updatePages, 100);
    setTimeout(updatePages, 1000);
    document.fonts?.ready.then(updatePages);
    window.addEventListener('load', updatePages);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updatePages);
      window.removeEventListener('load', updatePages);
    };
  }, [onHeightChange]);

  return (
    <div id="html-overlay-container" ref={containerRef} className="w-full relative pointer-events-auto flex flex-col">
      {children}
    </div>
  );
}

export function Scene({ children, pages: defaultPages = 18 }: { children: React.ReactNode, pages?: number }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [dynamicPages, setDynamicPages] = useState(defaultPages);

  // Track content height continuously so the end of the page is always reachable
  // (fonts / images that finish loading late can grow the page). ScrollPreserver
  // keeps the reader's position when the page count changes.
  const handleHeightChange = useCallback((newPages: number) => {
    setDynamicPages(prev => (Math.abs(prev - newPages) > 0.02 ? Number(newPages.toFixed(2)) : prev));
  }, []);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const updateReducedMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', updateReducedMotion);
    
    // Check for mobile device (to disable heavy post-processing)
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      mediaQuery.removeEventListener('change', updateReducedMotion);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full z-0 bg-midnight">
      <Canvas
        shadows
        gl={{ antialias: false, powerPreference: "high-performance", stencil: false, depth: false }}
        dpr={1}
        camera={{ position: [0, 5, 12], fov: 45 }}
      >
        <color attach="background" args={['#05060a']} />
        
        <Suspense fallback={null}>
          {/* Use dynamicPages instead of the hardcoded defaultPages */}
          <ScrollControls pages={dynamicPages} damping={0.25}>
            <ScrollToAnchor />
            <ScrollPreserver pages={dynamicPages} />
            
            {/* The 3D Environment */}
            <CameraRig reducedMotion={reducedMotion} />
            <DataTerrain dense={!isMobile} />

            {/* The 2D DOM Overlay mapped to scroll */}
            <Scroll html style={{ width: '100%', height: '100%' }}>
              <HtmlOverlay onHeightChange={handleHeightChange}>
                {children}
              </HtmlOverlay>
            </Scroll>
          </ScrollControls>


        </Suspense>
      </Canvas>
    </div>
  );
}
