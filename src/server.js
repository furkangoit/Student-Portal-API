import { setupServer } from './app.js';
import { env } from './utils/env.js';
import { initMongoConnection } from './db/initMongoConnection.js';

const bootstrap = async () => {
  try {
    console.log('⏳ Veritabanına bağlanılıyor...');
    // 1. Önce veritabanına bağlanmaya çalış
    await initMongoConnection();
    console.log('✅ Veritabanı bağlantısı başarılı!');

    // 2. Bağlantı başarılıysa sunucuyu başlat
    const app = setupServer();
    const PORT = env('PORT', 3000);

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📄 Swagger Docs: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('❌ SUNUCU BAŞLATILIRKEN HATA OLUŞTU:');
    console.error(error);
    process.exit(1);
  }
};

bootstrap();