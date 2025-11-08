import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createServer } from "./server";

// Add compression plugin for massive file size reduction
const compressionPlugin = (): Plugin => ({
  name: 'compression',
  generateBundle(options, bundle) {
    // This will be handled by the build process and deployment
    console.log('Compression will be handled by server/CDN');
  }
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 8084,
    fs: {
      allow: ["./client", "./shared"],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },
  },
  build: {
    outDir: "dist/spa",
    // Performance optimizations
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Vendor chunk - only core React
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'vendor';
          }
          // Router chunk - separate for caching
          if (id.includes('node_modules/react-router')) {
            return 'router';
          }
          // Large UI libraries - split individually
          if (id.includes('node_modules/@radix-ui/')) {
            return 'radix-ui';
          }
          if (id.includes('node_modules/lucide-react/')) {
            return 'icons';
          }
          // Animation libraries
          if (id.includes('node_modules/framer-motion/')) {
            return 'animations';
          }
          // Query libraries
          if (id.includes('node_modules/@tanstack/')) {
            return 'query';
          }
          // Utilities - keep small
          if (id.includes('node_modules/clsx') ||
              id.includes('node_modules/tailwind-merge') ||
              id.includes('node_modules/class-variance-authority')) {
            return 'utils';
          }
          // Three.js and 3D libraries
          if (id.includes('node_modules/three/') ||
              id.includes('node_modules/@react-three/')) {
            return 'three-js';
          }
          // Everything else in vendor-misc
          if (id.includes('node_modules/')) {
            return 'vendor-misc';
          }
        }
      }
    },
    // Aggressive optimization settings
    assetsInlineLimit: 2048, // Inline smaller assets only (2KB instead of 4KB)
    chunkSizeWarningLimit: 250, // Warn for chunks larger than 250KB (stricter)
    sourcemap: false, // Disable sourcemaps in production
    minify: 'esbuild', // Use esbuild for faster builds
    target: 'es2022', // Target newer browsers for better tree-shaking
    // Aggressive esbuild optimization
    esbuild: {
      drop: ['console', 'debugger'], // Remove console.log and debugger in production
      legalComments: 'none', // Remove license comments
      treeShaking: true
    },
    // Experimental optimizations
    modulePreload: {
      polyfill: false // Don't polyfill module preload for modern browsers
    }
  },
  plugins: [react(), expressPlugin(), compressionPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
}));

function expressPlugin(): Plugin {
  return {
    name: "express-plugin",
    apply: "serve", // Only apply during development (serve mode)
    configureServer(server) {
      const app = createServer();

      // Add Express app as middleware to Vite dev server
      server.middlewares.use(app);
    },
  };
}
