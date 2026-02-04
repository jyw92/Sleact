import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 여기에 proxy 설정을 넣어야 합니다.
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3095',
        changeOrigin: true,
        // (선택사항) 만약 백엔드 주소에 /api가 없다면 rewrite가 필요할 수 있습니다.
        // rewrite: (path) => path.replace(/^\/api/, ''),
        // secure: false, // https를 쓴다면 false
      },
    },
  },
});
