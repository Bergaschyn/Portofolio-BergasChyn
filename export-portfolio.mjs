import { createServer } from 'vite';
import { writeFileSync } from 'node:fs';

const vite = await createServer({
  configFile: false,

  server: {
    middlewareMode: true,
    hmr: false,
    watch: null,
  },

  optimizeDeps: {
    noDiscovery: true,
  },
});

try {
  const data = await vite.ssrLoadModule(
    '/src/lib/data.ts'
  );

  const skills = data.skills.map(
    ({ icon, ...item }) => ({
      ...item,
      icon: icon.displayName || 'Braces',
    })
  );

  writeFileSync(
    'backend/database/seeders/portfolio.json',

    JSON.stringify(
      {
        ...data,
        skills,
      },
      null,
      2
    ),

    'utf8'
  );

  console.log('Data portofolio berhasil diekspor.');

} finally {
  await vite.close();
}