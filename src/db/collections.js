import mongoose from 'mongoose';

// --- User Schema (Öğretmen/Veli) ---
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['teacher', 'parent'], default: 'parent' },
}, { timestamps: true, versionKey: false });

// --- Session Schema (Oturum Yönetimi) ---
const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
  accessToken: { type: String, required: true },
  refreshToken: { type: String, required: true },
  accessTokenValidUntil: { type: Date, required: true },
  refreshTokenValidUntil: { type: Date, required: true },
}, { timestamps: true, versionKey: false });

// --- Student Schema (Öğrenci Bilgileri) ---
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
  grade: { type: String, enum: ['9', '10', '11', '12'], required: true },
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' }, // Veli ile ilişki
  photo: { type: String },
}, { timestamps: true, versionKey: false });

export const UsersCollection = mongoose.model('users', userSchema);
export const SessionsCollection = mongoose.model('sessions', sessionSchema);
export const StudentsCollection = mongoose.model('students', studentSchema);