// Turkish is the source language; English strings are keyed by the Turkish text.
// The language is read once per page load: changing it in Settings reloads the app.
export const lang = () => {
  const saved = typeof localStorage !== 'undefined' && localStorage.getItem('lang');
  if (saved) return saved;
  const nav = typeof navigator !== 'undefined' ? navigator.language || 'en' : 'en';
  return nav.toLowerCase().startsWith('tr') ? 'tr' : 'en';
};

export const EN = {
  'Domates soslu, peynirli bir pizza lütfen!': 'A tomato pizza with cheese, please!',
  'Domates soslu bir pizza lütfen, peynir olmasın!': 'A tomato pizza, please. No cheese!',
  'Kremalı, peynirli bir pizza lütfen!': 'A creamy pizza with cheese, please!',
  'Kremalı bir pizza lütfen, peynir olmasın!': 'A creamy pizza, please. No cheese!',
  'Pesto soslu, peynirli bir pizza lütfen!': 'A pesto pizza with cheese, please!',
  'Pesto soslu bir pizza lütfen, peynir olmasın!': 'A pesto pizza, please. No cheese!',
  // games
  'Hafıza Kartları': 'Memory Cards', 'Resimleri ezberle, çiftleri bul': 'Remember, then find pairs',
  'Zamana Karşı': 'Beat the Clock', 'Saatle yarış!': 'Race the clock!',
  'Pizza Atölyesi': 'Pizza Kitchen', 'Siparişe göre pizzayı hazırla': 'Make the pizza on the order',
  'Sonsuz Servis': 'Endless Service', '3 canın var, siparişler hızlanıyor': '3 lives, orders get faster',
  'Sırayla Hatırla': 'Light Chase', 'Resimlere sırayla dokun': 'Tap the pictures in order',
  'Sonsuz Sıra': 'Endless Sequence', 'Hata yapana kadar sırayı uzat': 'Keep going until you miss',
  'Renk Sihirbazı': 'Color Wizard', 'Boyaları karıştır, rengi bul': 'Mix paints, find the color',
  'Renk Yarışı': 'Color Race', '60 saniyede en çok rengi tuttur': 'Match the most colors in 60 seconds',
  // pizza
  'Domates sos': 'Tomato sauce', 'Krema sos': 'Cream sauce', 'Pesto sos': 'Pesto sauce',
  'Sucuk': 'Pepperoni', 'Mantar': 'Mushroom', 'Zeytin': 'Olive', 'Biber': 'Pepper', 'Mısır': 'Corn', 'Domates': 'Tomato',
  'Peynir': 'Cheese', 'Peynirsiz': 'No cheese', 'Sipariş': 'Order', 'Siparişi hatırla!': 'Remember the order!',
  'Sos ve peynir': 'Sauce and cheese', 'Malzeme': 'Toppings', 'Temizle': 'Clear', 'Fırına ver': 'Bake it',
  'Servis': 'Served', 'Can': 'Lives', 'Doğru': 'Correct', 'Süre': 'Time',
  'Domates soslu, peynirli pizza!': 'Tomato sauce pizza with cheese!', 'Domates soslu pizza, peynirsiz!': 'Tomato sauce pizza, no cheese!',
  'Kremalı, peynirli pizza!': 'Cream sauce pizza with cheese!', 'Kremalı pizza, peynirsiz!': 'Cream sauce pizza, no cheese!',
  'Pesto soslu, peynirli pizza!': 'Pesto pizza with cheese!', 'Pesto soslu pizza, peynirsiz!': 'Pesto pizza, no cheese!',
  'Olmadı': 'Oops', 'Olmadı, fişe tekrar bak': 'Oops! Look at the order again',
  'Doğru pizza': 'Correct pizzas', 'Toplam sipariş': 'Total orders', 'Doğru sipariş': 'Correct orders',
  'Usta şef!': 'Master chef!', 'Bölüm geçildi!': 'Level passed!', 'Servis bitti!': 'Service over!',
  // paint
  'Kırmızı': 'Red', 'Sarı': 'Yellow', 'Mavi': 'Blue', 'Beyaz': 'White', 'Renk': 'Colors',
  'Geri al': 'Undo', 'Boşalt': 'Empty', 'Kontrol et': 'Check', 'Bu rengi yap': 'Make this color',
  'Tüplere dokunup boya ekle': 'Tap the tubes to add paint', 'Tam oldu!': 'Perfect!', 'Çok yakın!': 'So close!',
  'Yaklaştın': 'Getting closer', 'Uzak': 'Far away', 'Biraz farklı!': 'A bit different!', 'Biraz farklı, tekrar dene': 'A bit different, try again',
  '{c} yap!': 'Make {c}!', 'Tutturulan renk': 'Colors matched', 'Güzel boyadın!': 'Nice painting!', 'Usta ressam!': 'Master painter!',
  'Turuncu': 'Orange', 'Yeşil': 'Green', 'Mor': 'Purple', 'Kızıl turuncu': 'Red orange', 'Altın sarısı': 'Golden yellow',
  'Fıstık yeşili': 'Lime green', 'Deniz yeşili': 'Sea green', 'Erik moru': 'Plum', 'Gece moru': 'Midnight purple',
  'Pembe': 'Pink', 'Bebek mavisi': 'Baby blue', 'Nane yeşili': 'Mint green', 'Lila': 'Lilac', 'Şeftali': 'Peach',
  'Açık pembe': 'Light pink', 'Buz mavisi': 'Ice blue', 'Kahverengi': 'Brown', 'Kiremit': 'Brick red', 'Zeytin yeşili': 'Olive green',
  'Karamel': 'Caramel', 'Çimen yeşili': 'Grass green', 'Gül kurusu': 'Dusty rose', 'Gizemli renk': 'Mystery color',
  // simon
  'İzle...': 'Watch...', 'Sıra sende!': 'Your turn!', 'Harika!': 'Great!', 'Olmadı!': 'Oops!', 'Tekrar izle': 'Watch again',
  'Adım': 'Steps', 'Rekor': 'Best', 'Mod': 'Mode', 'Kutu {n}': 'Box {n}', 'Hata': 'Mistakes', 'Sıra uzunluğu': 'Sequence length',
  'Süper hafıza!': 'Super memory!', 'Ulaşılan adım': 'Steps reached', 'Sıra bitti!': 'Game over!',
  // memory
  'Ezberle!': 'Remember!', 'Resimleri ezberle!': 'Remember the pictures!', 'Masa': 'Table', 'Kalan': 'Left', 'Çift': 'Pairs',
  'Hamle': 'Moves', 'Kart': 'Card', 'Temizlenen masa': 'Tables cleared', 'Bulunan çift': 'Pairs found', 'Süre bitti!': "Time's up!",
  'Tebrikler!': 'Well done!',
  // shared screens
  'Bölüm': 'Level', 'Bölüm {n}': 'Level {n}', 'Geri': 'Back', 'Koleksiyon': 'Collection', 'Ayarlar': 'Settings',
  'Günlük Görevler': 'Daily Missions', 'Ödülün hazır, almayı unutma!': 'Your reward is ready!', '{a} / {b} tamamlandı': '{a} / {b} done',
  'Macera': 'Adventure', '{n} bölüm, gittikçe zorlaşıyor': '{n} levels, getting harder', '{a} / {b} bölüm': '{a} / {b} levels',
  'Rekor: {n}': 'Best: {n}', 'Nasıl oynanır': 'How to play', 'Menü': 'Menu', 'Tekrar': 'Again', 'Sonraki': 'Next',
  'Yeni rekor!': 'New best!', 'Görev tamamlandı: {m}': 'Mission complete: {m}', 'Tekrar dene!': 'Try again!',
  'Tekrar dinle': 'Listen again', 'Başla': 'Start',
  'Resimlere iyi bak. Kartlar kapanınca aynı iki resmi bul!': 'Look closely at the pictures. When the cards close, find the two that match!',
  'Fişteki pizzayı yap: sos, peynir ve malzemeler. Sonra fırına ver!': 'Make the pizza on the order: sauce, cheese and toppings. Then bake it!',
  'Yanan resimleri izle. Sonra aynı sırayla dokun!': 'Watch the pictures light up. Then tap them in the same order!',
  'Boya tüplerine dokun. Kâsede istenen rengi yap!': 'Tap the paint tubes. Make the color in the bowl!',
  'Ebeveyn onayı': 'Grown-ups only', 'Devam etmek için işlemi çözün': 'Solve the sum to continue', 'Vazgeç': 'Cancel',
  'Her gün {n} yeni görev · yenilenmesine {h} saat var': '{n} new missions every day · new ones in {h}h',
  'Günün Sandığı': "Today's Chest", 'Açıldı, yarın yine gel!': 'Opened! Come back tomorrow', 'Tüm ödülleri al: {a} / {b}': 'Claim all rewards: {a} / {b}',
  'Alındı': 'Claimed',
  'Bölümlerden yıldız topla, oyunlarını süsle': 'Collect stars in levels, decorate your games',
  'Kedinin kıyafetleri': "Kitty's outfits", 'Ana sayfadaki kedi bunu giyer': 'The kitty on the home screen wears it',
  'Kart arkaları': 'Card backs', 'Hafıza oyununda kartların arkası böyle görünür': 'How the cards look in Memory Cards',
  'Pizza tahtaları': 'Pizza boards', 'Pizza Atölyesi’nde pizzan bu tahtada hazırlanır': 'Your pizza is made on this board',
  'Seçili': 'Selected', 'Seç': 'Choose',
  'Sade': 'Plain', 'Astronot': 'Astronaut', 'İtfaiyeci': 'Firefighter', 'Kral': 'King', 'Prenses': 'Princess', 'Prens': 'Prince',
  'Üzüm': 'Grape', 'Roket': 'Rocket', 'Çilek': 'Strawberry', 'Dondurma': 'Ice Cream', 'Dinozor': 'Dinosaur', 'Orman': 'Forest', 'Futbol': 'Football',
  'Lavanta': 'Lavender', 'Araba': 'Car', 'Portakal': 'Orange', 'Gökkuşağı': 'Rainbow',
  'Kalp': 'Heart', 'Kelebek': 'Butterfly', 'Robot': 'Robot', 'Tekboynuz': 'Unicorn', 'Çiçek tacı': 'Flowers', 'Peri': 'Fairy',
  'Saha': 'Pitch', 'Çiçekli': 'Flowers', 'Uzay': 'Space', 'Kalpli': 'Hearts',
  'Ahşap': 'Wood', 'Mermer': 'Marble', 'Kareli örtü': 'Picnic cloth', 'Mavi tabak': 'Blue plate', 'Karpuz': 'Watermelon', 'Altın': 'Gold',
  // settings
  'Ses efektleri': 'Sound effects', 'Dokunma, eşleşme ve oyun sesleri': 'Taps, matches and game sounds',
  'Sesli anlatım': 'Voice', 'Renkleri, siparişleri ve görevleri sesli okur': 'Reads colors, orders and missions aloud',
  'Sesli anlatım açık': 'Voice is on',
  'Hatırlatıcılar': 'Reminders', 'Günlük görevler için akşam bildirimi': 'Evening reminder for daily missions',
  'İlerlemeyi sıfırla': 'Reset progress', 'Yıldızlar, rekorlar, görevler ve seçimler silinir': 'Deletes stars, records, missions and choices',
  'Sıfırla': 'Reset', 'Sıfırlandı': 'Reset done', 'Dil': 'Language', 'sürüm': 'version',
  // daily missions ({g} = goal)
  'Hafıza Kartları’nda {g} bölüm bitir': 'Finish {g} Memory Cards levels', 'Pizza Atölyesi’nde {g} bölüm bitir': 'Finish {g} Pizza Kitchen levels',
  'Sırayla Hatırla’da {g} bölüm bitir': 'Finish {g} Light Chase levels', 'Toplam {g} bölüm bitir': 'Finish {g} levels in total',
  '{g} bölümden 3 yıldız al': 'Get 3 stars in {g} levels', 'Sonsuz Servis’te {g} doğru pizza yap': 'Make {g} correct pizzas in Endless Service',
  'Zamana Karşı’da {g} masa temizle': 'Clear {g} tables in Beat the Clock', 'Sonsuz Sıra’da {g} adıma ulaş': 'Reach {g} steps in Endless Sequence',
  '{g} kart çifti bul': 'Find {g} card pairs', '{g} doğru pizza yap': 'Make {g} correct pizzas',
  'Sırayla Hatırla’da {g} tur tamamla': 'Finish {g} rounds of Light Chase',
  'Renk Sihirbazı’nda {g} bölüm bitir': 'Finish {g} Color Wizard levels', 'Renk Sihirbazı’nda {g} renk tuttur': 'Match {g} colors in Color Wizard',
  'Beyaz boyayla {g} açık renk yap': 'Make {g} light colors with white paint', 'Renk Yarışı’nda {g} renk tuttur': 'Match {g} colors in Color Race',
  // unlock everything
  'Tüm bölümleri aç': 'Unlock all levels', 'Tümünü Aç': 'Unlock all',
  'Her oyunda 50 yeni bölüm, toplam 200 bölüm. Tek seferlik ödeme: reklam yok, abonelik yok.': '50 new levels in every game, 200 in total. One-time payment: no ads, no subscription.',
  'Ödeme bekleniyor. Onaylanınca bölümler açılır.': 'Payment pending. The levels open once it is approved.',
  'Satın alma tamamlanamadı.': 'The purchase could not be completed.',
  'Tüm bölümler': 'All levels', 'Açık, teşekkürler!': 'Unlocked, thank you!', 'Daha önce satın aldıysanız geri yükleyin': 'Bought it before? Restore it here',
  'Geri yükle': 'Restore', 'Bulunamadı': 'Not found',
  // notifications
  'Bugünün görevleri hazır, sandığı açmayı unutma!': "Today's missions are ready. Don't forget the chest!",
  'Yeni görevler geldi. Bakmaya ne dersin?': 'New missions are here. Want to take a look?',
  'Renk Sihirbazı yeni bir renk bekliyor!': 'The Color Wizard is waiting for a new color!',
  'Fırın sıcak, pizza siparişleri geldi!': 'The oven is hot, pizza orders are in!',
  'Kedicik seni özledi': 'Kitty misses you', 'Kasabada yeni yıldızlar seni bekliyor!': 'New stars are waiting for you in town!',
};

export const tl = (lng, s, vars = {}) => {
  let r = lng === 'tr' ? s : EN[s] ?? s;
  for (const k in vars) r = r.replaceAll(`{${k}}`, vars[k]);
  // English singular for a goal of one: "Finish 1 Memory Cards level", "Clear 1 table"
  if (lng === 'en' && vars.g === 1) r = r.replace(/\b(levels|tables)\b/, w => w.slice(0, -1));
  return r;
};
export const t = (s, vars) => tl(lang(), s, vars);
