import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';

const IMAGES_DIR = resolve('public/images');

// List every file under public/images, so the app can show placeholders for missing
// assets without firing 404 requests.
function listPublicImages(dir = IMAGES_DIR, base = '/images') {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    const url = `${base}/${name}`;
    return statSync(full).isDirectory() ? listPublicImages(full, url) : [url];
  });
}

/**
 * `import images from 'virtual:public-images'` → array of `/images/...` paths.
 * In dev, adding/removing a file in public/images refreshes the list and reloads the page.
 */
function publicImages() {
  const id = 'virtual:public-images';
  const resolvedId = `\0${id}`;
  return {
    name: 'dayin-public-images',
    resolveId: (source) => (source === id ? resolvedId : null),
    load: (moduleId) =>
      moduleId === resolvedId ? `export default ${JSON.stringify(listPublicImages())};` : null,
    configureServer(server) {
      server.watcher.add(IMAGES_DIR);
      // Windows paths can differ in drive-letter case between watcher and resolve().
      const norm = (p) => (process.platform === 'win32' ? p.toLowerCase() : p);
      const imagesDir = norm(IMAGES_DIR + sep);
      const onChange = (file) => {
        if (!norm(resolve(file)).startsWith(imagesDir)) return;
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', onChange);
      server.watcher.on('unlink', onChange);
    },
  };
}

export default defineConfig({
  plugins: [react(), publicImages()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
