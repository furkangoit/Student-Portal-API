import fs from 'fs';
import swaggerUI from 'swagger-ui-express';
import createHttpError from 'http-errors';
import yaml from 'yamljs';
import path from 'path';

export const swaggerDocs = () => {
  try {
    // Projenin çalıştığı ana dizini alıp docs/openapi.yaml yolunu oluşturuyoruz
    const swaggerDocPath = path.join(process.cwd(), 'docs', 'openapi.yaml');

    // Dosya var mı kontrol edelim (Hata ayıklama için önemli)
    if (!fs.existsSync(swaggerDocPath)) {
      throw new Error(`Swagger dosyası şu yolda bulunamadı: ${swaggerDocPath}`);
    }

    // Dosyayı oku ve parse et
    const file = fs.readFileSync(swaggerDocPath, 'utf8');
    const swaggerDoc = yaml.parse(file);
    
    // Swagger arayüzünü başlat
    return [...swaggerUI.serve, swaggerUI.setup(swaggerDoc)];
  } catch (err) {
    console.error('❌ SWAGGER HATASI:', err.message);
    // Hata durumunda tarayıcıya 500 hatası dönüyoruz
    return (req, res, next) => next(createHttpError(500, "Swagger yüklenemedi. Terminal loglarını kontrol edin."));
  }
};