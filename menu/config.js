// ================== НАСТРОЙКИ «НАШЕ МЕНЮ» ==================
// Та же база Firebase и те же почты, что в «Наших тратах».
// Меню хранит свои данные в отдельных разделах базы: menu_dishes, menu_reqs, menu_shop, menu_events, menu_meta.

window.APP_CONFIG = {
  firebase: {
    apiKey: "AIzaSyBEY15U0c1XhODIO36_lrbSW4Pc-f0AKCU",
    authDomain: "traty-16280.firebaseapp.com",
    projectId: "traty-16280",
    storageBucket: "traty-16280.firebasestorage.app",
    messagingSenderId: "676899172764",
    appId: "1:676899172764:web:453e9ff3d6c7383c99d859"
  },

  people: {
    a: { name: "Артём", gen: "Артёма", dat: "Артёму", email: "roza54468542@gmail.com", emoji: "🧑🏻" },
    n: { name: "Настя", gen: "Насти", dat: "Насте", email: "paskonastya05@gmail.com", emoji: "👩🏼" }
  },

  // Через сколько минут напоминать, если на запрос не ответили
  remindMinutes: 30,
  // Тихие часы: уведомления не показываются
  quietFrom: 23,
  quietTo: 8
};
