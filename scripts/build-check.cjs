const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const rawPlugin = {
  name: 'raw-md',
  setup(build) {
    build.onResolve({ filter: /\?raw$/ }, (args) => {
      const p = args.path.replace(/\?raw$/, '');
      return { path: path.resolve(args.resolveDir, p), namespace: 'rawmd' };
    });
    build.onLoad({ filter: /.*/, namespace: 'rawmd' }, (args) => {
      return {
        contents: JSON.stringify(fs.readFileSync(args.path, 'utf8')),
        loader: 'json',
      };
    });
  },
};

esbuild.build({
  entryPoints: ['scripts/research-check.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: '/tmp/research-check.mjs',
  loader: { '.ts': 'ts' },
  plugins: [rawPlugin],
}).catch(() => process.exit(1));
