// Настройки «Еды». База и почты те же, что в «Финансах».
// Данные лежат в своих разделах: eda_log, eda_photos, eda_water, eda_weight, eda_fav, eda_meta.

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

  // Тихие часы: уведомления не показываются
  quietFrom: 23,
  quietTo: 8
};
