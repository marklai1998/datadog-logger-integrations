import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'bunyan/index': 'src/bunyan/index.ts',
    'consola/index': 'src/consola/index.ts',
    'electronLog/index': 'src/electronLog/index.ts',
    'pino/index': 'src/pino/index.ts',
    'winston/index': 'src/winston/index.ts',
  },
  format: 'esm',
  platform: 'node',
  sourcemap: true,
  dts: true,
});
