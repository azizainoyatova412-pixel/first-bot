const mongoose = require('mongoose');

// O'quv markazi uchun model
const CenterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true }, // Masalan: english, math, it
  price: { type: String, required: true },
  time: { type: String, required: true },
  result: { type: String, required: true },
  locationUrl: String, // Google/Yandex xarita linki
  rating: { type: Number, default: 5 }, // Markaz reytingi
  reviews: [{ username: String, comment: String, rating: Number }] // Izohlar ro'yxati
});

// Foydalanuvchi (User) uchun model
const UserSchema = new mongoose.Schema({
  telegramId: { type: Number, unique: true, required: true },
  username: String,
  firstName: String,
  role: { type: String, default: 'user' } // 'user' yoki 'admin'
});

const Center = mongoose.model('Center', CenterSchema);
const User = mongoose.model('User', UserSchema);

module.exports = { Center, User };