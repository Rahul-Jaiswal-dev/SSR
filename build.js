import esbuild from 'esbuild';

Promise.all([
  esbuild.build({
    entryPoints: ['src/server.js'],
    outdir: 'dist',
    platform: 'node',
    format: 'esm',
    target: 'node18',
    sourcemap: true,
    bundle: true,
    packages: 'external',
  }),
  esbuild.build({
    entryPoints: ['src/Client.jsx'],
    outdir: 'dist',
    platform: 'browser',
    target: 'es2020',
    sourcemap: true,
    bundle: true,
  }),
]).catch(() => process.exit(1));
