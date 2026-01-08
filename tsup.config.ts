import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
  },
  format: ['cjs', 'esm'],
  dts: {
    compilerOptions: {
      incremental: false,
    },
  },
  splitting: false,
  sourcemap: true,
  clean: true,
  tsconfig: './tsconfig.build.json',
  external: [
    'react',
    'react-dom',
    'next',
    'next/navigation',
    'next-themes',
    '@radix-ui/react-dialog',
    '@radix-ui/react-slot',
    '@radix-ui/react-visually-hidden',
    'class-variance-authority',
    'clsx',
    'framer-motion',
    'lucide-react',
    'ribbit-wallet-connect',
    'sonner',
    'supra-l1-sdk-core',
    'tailwind-merge',
    'tweetnacl',
  ],
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    };
    options.loader = {
      ...options.loader,
      '.png': 'dataurl',
      '.jpg': 'dataurl',
      '.jpeg': 'dataurl',
    };
  },
});

