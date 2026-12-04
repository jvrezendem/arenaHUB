import base from '../../../frontend/vite.config.js'

export default {
    ...base,
    server: {
        ...base.server,
        port: 5180,
        strictPort: true,
        proxy: { '/v1': { target: 'http://localhost:8091', changeOrigin: true } },
    },
}
