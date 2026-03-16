module.exports = {
  transpileDependencies: true,
  devServer: {
    host: '0.0.0.0', // 允许外网访问
    port: 8080,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3000', // Node.js 后端
        changeOrigin: true,
        pathRewrite: { '^/api': '/api' } // 保持 /api 前缀不变
      }
    }
  }
}
