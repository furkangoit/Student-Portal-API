import mongoose from 'mongoose';
import { env } from '../utils/env.js';

export const initMongoConnection = async () => {
  try {
    // Tek bir bağlantı stringi okuyoruz (Daha güvenli ve kolay)
    const connectionString = env('MONGODB_CONNECTION_STRING');

    await mongoose.connect(connectionString);
    
    console.log('✅ Mongo connection successfully established!');
  } catch (e) {
    console.error('❌ Error while establishing mongo connection', e);
    throw e;
  }
};