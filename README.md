# 🚀 Sundaralingam D. - AI Engineer Portfolio

An Awwwards-level, high-performance 3D portfolio built for an AI Systems Architect. This project moves beyond generic templates, utilizing React Three Fiber to build an interactive "Command Desk" that visually represents complex AI engineering concepts like RAG pipelines, LangGraph state machines, and dependency mapping.

---

## 🏗 Project Architecture & Folder Structure

```
portfolio/
├── public/                 # Static assets (images, certificates)
├── src/
│   ├── components/
│   │   ├── 3d/             # React Three Fiber components
│   │   │   ├── Scene.tsx       # Main WebGL canvas & Post-Processing
│   │   │   ├── CameraRig.tsx   # GSAP/Drei scroll-bound camera path
│   │   │   └── CommandDesk.tsx # Programmatic 3D geometries (InstancedMesh)
│   │   ├── layout/         # UI Shell (Navbar, Footer, Preloader)
│   │   ├── sections/       # HTML content sections overlaying 3D
│   │   └── ui/             # Reusable micro-components (Buttons, Pills)
│   ├── data/               # TypeScript data models (Projects, Certificates)
│   ├── index.css           # Tailwind v4 configuration & base styles
│   ├── App.tsx             # Main React Router & Layout orchestrator
│   └── main.tsx            # React root & strict mode
├── vite.config.ts          # Vite bundler configuration
└── package.json            # Project dependencies
```

---

## ⚡ Technology Stack

### Core Frameworks
- **React 19**: Component architecture and state management.
- **Vite**: Ultra-fast HMR and optimized production bundling.
- **TypeScript**: Strict type-checking for robust data architecture.

### 3D Rendering Engine
- **Three.js**: The underlying WebGL engine.
- **React Three Fiber (R3F)**: React reconciler for Three.js, managing the scene graph declaratively.
- **@react-three/drei**: Useful helpers (`<ScrollControls>`, `<Instances>`, `useProgress`) that accelerate R3F development.
- **@react-three/postprocessing**: Selective Bloom effects to create the "glowing node" aesthetic.

### Styling & Animation
- **Tailwind CSS (v4)**: Utility-first styling for the HTML overlay.
- **Framer Motion**: Fluid DOM entrance animations and layout transitions.

---

## 💻 Installation & Development Guide

### Prerequisites
- Node.js (v18+)
- npm or pnpm

### Setup
1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```
   *The server will start at `http://localhost:5173`. Vite will optimize dependencies (like `@react-three/postprocessing`) on the first run.*

---

## 🚀 Deployment Guide (GitHub Pages)

This project is perfectly configured to deploy to GitHub Pages without throwing 404 routing errors.

### Configuration Validations
1. **Router**: We utilize `HashRouter` instead of `BrowserRouter` inside `main.tsx`. This guarantees that reloading a page on GitHub Pages won't result in a 404 error (since GitHub Pages does not support SPA rewrite rules by default).
2. **Base Path**: The `vite.config.ts` has `base: './'` set, ensuring all CSS, JS, and image assets resolve correctly regardless of the repository name.

### Deployment Steps
1. Run the production build:
   ```bash
   npm run build
   ```
2. The compiled assets will be in the `/dist` directory.
3. Push the `/dist` directory to your `gh-pages` branch, or use a GitHub Action (like `peaceiris/actions-gh-pages`) to automate deployment on `git push`.

---

## 🏎 Performance Optimizations Executed

1. **Draw Call Reduction**: Instead of rendering 50+ individual boxes and spheres for the blueprint graphs, we used `@react-three/drei`'s `<Instances>` and `<Instance>`. This collapses all geometries sharing the same material into a **single draw call**, radically improving CPU overhead.
2. **Dynamic Degradation**: The `Scene.tsx` detects mobile devices and aggressively strips away heavy WebGL features (like Post-Processing Bloom and high Device-Pixel-Ratios) while maintaining the core aesthetic.
3. **Lazy Asset Loading**: Heavy textures and geometry calculation happen within a `<Suspense>` boundary. The application does not dismiss the `<Preloader>` until WebGL shaders have compiled.
4. **Accessibility (A11y)**: Complete support for `prefers-reduced-motion`. If enabled, the complex cinematic camera path reverts to a static, highly readable fixed shot.

---

## 🔮 Future Improvements

While this portfolio is production-ready, potential future enhancements include:
- **CMS Integration**: Moving `src/data/*.ts` into Sanity.io or Contentful to allow updating projects without redeploying code.
- **GLSL Shaders**: Implementing custom fragment shaders for the holographic projector to add scanlines and chromatic aberration for an even more futuristic feel.
- **WebXR**: Allowing recruiters with VR headsets to "step inside" the AI command desk.
