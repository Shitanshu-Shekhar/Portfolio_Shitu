import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createContactHandler } from './api/contact.js';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: 'local-contact-api',
      configureServer(server) {
        const env = { ...process.env, ...loadEnv(mode, process.cwd(), '') };
        const handler = createContactHandler({ env });
        server.middlewares.use(async (request, response, next) => {
          if (request.url?.split('?')[0] !== '/api/contact') return next();
          let body = {};
          if (request.method === 'POST') {
            try {
              let content = '';
              for await (const chunk of request) content += chunk;
              body = JSON.parse(content);
            } catch {
              response.writeHead(400, { 'Content-Type': 'application/json' });
              response.end(JSON.stringify({ error: 'Invalid form submission.' }));
              return;
            }
          }
          let statusCode = 200;
          const adapter = {
            setHeader: (name, value) => response.setHeader(name, value),
            status(code) { statusCode = code; return this; },
            json(value) {
              response.writeHead(statusCode, { 'Content-Type': 'application/json' });
              response.end(JSON.stringify(value));
            },
          };
          await handler({ method: request.method, body }, adapter);
        });
      },
    },
  ],
}));
