import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ChevronLeft, ChevronRight } from 'lucide-react';

export function MediaModal({ url, onClose }: { url: string | string[] | null; onClose: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const urls = Array.isArray(url) ? url : url ? [url] : [];
  const currentUrl = urls[currentIndex] || null;

  useEffect(() => {
    setCurrentIndex(0);
  }, [url]);

  useEffect(() => {
    if (urls.length > 0) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [urls.length]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % urls.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + urls.length) % urls.length);
  };

  return (
    <AnimatePresence>
      {urls.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
        >
          <div className="absolute top-4 right-4 md:top-8 md:right-8 z-[210] flex gap-2">
            {currentUrl && currentUrl.endsWith('.pdf') && (
              <a 
                href={currentUrl}
                download
                onClick={(e) => e.stopPropagation()}
                className="p-3 md:p-4 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 text-white transition-all backdrop-blur-md cursor-pointer hover:scale-110 duration-300 flex items-center justify-center"
                title="Download Document"
              >
                <Download size={24} />
              </a>
            )}
            <button 
              onClick={onClose}
              className="p-3 md:p-4 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 text-white transition-all backdrop-blur-md cursor-pointer hover:scale-110 hover:rotate-90 duration-300"
            >
              <X size={24} />
            </button>
          </div>

          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-full max-h-[90vh] bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col"
          >
            {/* Top Bar for styling */}
            <div className="w-full h-12 bg-white/5 border-b border-white/10 flex items-center px-4 flex-shrink-0 justify-between">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest px-4 truncate">
                Document Viewer {urls.length > 1 && `(${currentIndex + 1} / ${urls.length})`}
              </div>
              <div className="w-12"></div> {/* Spacer for balance */}
            </div>
            
            {/* Content Container */}
            <div className="w-full flex-grow relative flex justify-center items-center overflow-hidden bg-[#0a0a0a] group">
              
              {urls.length > 1 && (
                <>
                  <button 
                    onClick={handlePrev}
                    className="absolute left-2 md:left-4 z-10 p-2 md:p-3 bg-black/50 hover:bg-black/80 rounded-full border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:text-neonCyan hover:border-neonCyan"
                  >
                    <ChevronLeft size={32} />
                  </button>
                  <button 
                    onClick={handleNext}
                    className="absolute right-2 md:right-4 z-10 p-2 md:p-3 bg-black/50 hover:bg-black/80 rounded-full border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:text-neonCyan hover:border-neonCyan"
                  >
                    <ChevronRight size={32} />
                  </button>
                </>
              )}

              {currentUrl?.match(/\.(jpeg|jpg|gif|png)$/i) ? (
                <img 
                  key={currentUrl} // forces re-render of img to allow animation if needed, or just normal switch
                  src={currentUrl} 
                  alt={`Document ${currentIndex + 1}`} 
                  className="w-full h-full object-contain p-2 md:p-6"
                />
              ) : (
                <iframe 
                  key={currentUrl}
                  src={currentUrl?.includes('.pdf') && !currentUrl.includes('#') ? `${currentUrl}#view=FitH` : currentUrl || undefined} 
                  className="absolute inset-0 w-full h-full border-0 bg-white"
                  title={`Document ${currentIndex + 1}`}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
