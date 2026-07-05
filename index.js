const { Telegraf, Markup } = require('telegraf');
require('dotenv').config();

const BOT_TOKEN = process.env.BOT_TOKEN;
const bot = new Telegraf(BOT_TOKEN);

// Ma'lumotlar bazasi
const centersData = {
  english: [
    { id: 1, name: "🎯 Cambridge Learning Center", price: "550,000 so'm", time: "Du-Chor-Ju (16:00)", result: "IELTS 7.5+", rating: 4.8 },
    { id: 2, name: "🚀 Everest Academy", price: "500,000 so'm", time: "Se-Pay-Sha (09:00)", result: "IELTS 7.0+", rating: 4.5 }
  ],
  math: [
    { id: 3, name: "🧮 Registon O'quv Markazi", price: "480,000 so'm", time: "Du-Chor-Ju (14:00)", result: "92% talaba bo'lgan", rating: 4.7 }
  ],
  it: [
    { id: 4, name: "💻 Astrum IT Academy", price: "1,200,000 so'm", time: "Har kuni", result: "Xalqaro sertifikat", rating: 4.9 },
    { id: 5, name: "💻 Young Adults", price: "600,000 so'm", time: "Du-Chor-Ju (18:00)", result: "Zamonaviy IT mutaxassislar", rating: 4.7 }
  ]
};

// 1. START buyrug'i (Biktiklarsiz, oddiy tirnoq va plyus bilan)
bot.start((ctx) => {
  console.log('💬 Start bosildi, kimdan: ' + ctx.from.first_name);
  
  ctx.reply('👋 Assalomu alaykum, ' + ctx.from.first_name + '!\n\nShahardagi o\'quv markazlari bazasiga xush kelibsiz. Qaysi yo\'nalish bo\'yicha darslar izlayapsiz?', 
    Markup.inlineKeyboard([
      [Markup.button.callback('🇬🇧 Ingliz tili', 'subject_english'), Markup.button.callback('🔢 Matematika', 'subject_math')],
      [Markup.button.callback('💻 IT (Dasturlash)', 'subject_it')]
    ])
  );
});

// 2. Yo'nalish tanlanganda (Biktiklarsiz)
bot.action(/^subject_(.+)$/, (ctx) => {
  ctx.answerCbQuery();
  const subjectKey = ctx.match[1]; // Yo'nalish nomini olish
  const centers = centersData[subjectKey];

  if (!centers || centers.length === 0) {
    return ctx.editMessageText('📌 Hozircha bu yo\'nalishda markazlar kiritilmagan.', 
      Markup.inlineKeyboard([[Markup.button.callback('⬅️ Orqaga', 'back_to_home')]])
    );
  }

  const buttons = centers.map(center => [
    Markup.button.callback('🏢 ' + center.name + ' (' + center.rating + ' ⭐)', 'info_' + subjectKey + '_' + center.id)
  ]);
  buttons.push([Markup.button.callback('⬅️ Bosh menyu', 'back_to_home')]);

  ctx.editMessageText('📚 Quyidagi o\'quv markazlaridan birini tanlang:', Markup.inlineKeyboard(buttons));
});

// 3. Markaz haqida batafsil ma'lumot (Biktiklarsiz)
bot.action(/^info_(.+)_(.+)$/, (ctx) => {
  ctx.answerCbQuery();
  const subjectKey = ctx.match[1];
  const centerId = parseInt(ctx.match[2]);
  
  const center = centersData[subjectKey].find(c => c.id === centerId);

  if (!center) return ctx.reply('Ma\'lumot topilmadi.');

  let text = '🏢 *O\'quv markazi:* ' + center.name + '\n\n' +
             '💰 *Narxi:* ' + center.price + '\n' +
             '🕒 *Dars vaqtlari:* ' + center.time + '\n' +
             '🏆 *Natijalari:* ' + center.result + '\n' +
             '⭐ *Reyting:* ' + center.rating + ' / 5\n';

  ctx.editMessageText(text, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [Markup.button.callback('⬅️ Ro\'yxatga qaytish', 'subject_' + subjectKey)],
      [Markup.button.callback('🏠 Bosh menyu', 'back_to_home')]
    ])
  });
});

// 4. Bosh menyuga qaytish
bot.action('back_to_home', (ctx) => {
  ctx.answerCbQuery();
  ctx.editMessageText('Qaysi yo\'nalish bo\'yicha darslar izlayapsiz?', 
    Markup.inlineKeyboard([
      [Markup.button.callback('🇬🇧 Ingliz tili', 'subject_english'), Markup.button.callback('🔢 Matematika', 'subject_math')],
      [Markup.button.callback('💻 IT (Dasturlash)', 'subject_it')]
    ])
  );
});

bot.launch().then(() => console.log('🚀 Bot 100% muvaffaqiyatli ishga tushdi!'));

bot.catch((err, ctx) => {
  console.log('Xato:', err.message);
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));