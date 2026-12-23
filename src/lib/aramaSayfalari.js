// Google ve yapay zekâ aramaları için sayfalar: İstanbul Avrupa yakası + model türleri (23.12.2026).
// Metinler hem sunucuda (api/sayfa.js) hem tarayıcıda (AramaSayfasiView.vue) buradan okunur.
// Fiyat ve stok metne yazılmaz; her zaman veritabanından gelir.

// Satışı geçici olarak bekletilen modeller: bu sayfalarda ve llms.txt'de gösterilmez.
// EV1 PRO: tip onayı bekleniyor (23.12.2026). Onay gelince listeden çıkarılır.
export const BEKLEYEN = ['EV1 PRO Elektrikli Araç'];

// İlçe merkezlerinden mağazaya yaklaşık karayolu uzaklığı (km; OpenStreetMap rotası, 23.12.2026).
export const ILCELER = [
  ['Beylikdüzü', 3], ['Esenyurt', 9], ['Avcılar', 13], ['Küçükçekmece', 17], ['Bahçelievler', 25],
  ['Başakşehir', 27], ['Bağcılar', 27], ['Bakırköy', 28], ['Çatalca', 28], ['Zeytinburnu', 30],
  ['Arnavutköy', 30], ['Silivri', 36],
];

const TESLIM = 'Stoktaki modellerde evet. Elektrikli bisikletleri ödemeden sonra hemen teslim alabilirsiniz. Plakalı araçlarda noter ve plaka işlemlerini aynı gün tamamlarsanız motorunuzu aynı gün mağazamızdan alabilirsiniz.';
const TAKSIT = 'Evet. Kredi kartına vade farksız 6 taksit yapılır. Fiyatlara KDV ve ÖTV dahildir.';

export const ARAMA_SAYFALARI = {
  'istanbul-volta-motor-bayi': {
    menu: 'İstanbul Avrupa Yakası',
    baslik: 'İstanbul Avrupa Yakası Volta Motor Bayi | Beykent Mağazası',
    aciklama: 'İstanbul Avrupa yakasında Volta Motor fabrika satış mağazası: Beykent, Büyükçekmece. Beylikdüzü, Esenyurt ve Avcılar\'a yakın. Güncel fiyat, stok, vade farksız 6 taksit.',
    h1: 'İstanbul Avrupa Yakası Volta Motor Bayi',
    giris: [
      'Volta Motor Büyükçekmece Fabrika Satış Mağazası, İstanbul Avrupa yakasında Beykent\'te, Avrupa Caddesi No:83T adresindedir. Volta\'nın elektrikli motosiklet, elektrikli bisiklet, benzinli motosiklet, üç tekerlekli ve ticari modellerini satıyoruz.',
      'Müşterilerimiz Büyükçekmece, Beylikdüzü ve Esenyurt başta olmak üzere Avcılar, Küçükçekmece, Bakırköy, Bağcılar, Başakşehir, Çatalca ve Silivri\'den geliyor. Hangi modelin mağazada olduğunu ve güncel fiyatını aşağıdaki listeden görebilirsiniz.',
    ],
    ilceler: true,
    listeBaslik: 'Şu an mağazada stokta olan modeller',
    sec: (m) => m.stok,
    sss: [
      ['İstanbul Avrupa yakasında Volta bayisi nerede?', 'Mağazamız Pınartepe Mahallesi Avrupa Caddesi No:83T, Beykent, Büyükçekmece adresindedir. Pazartesi–Cumartesi 10:00–19:00, Pazar 10:00–18:00 saatleri arasında açığız. Telefon ve WhatsApp: 0533 304 93 11.'],
      ['Avcılar\'dan gelecekler için mağazanız ne kadar uzakta?', 'Avcılar merkezden mağazamıza karayoluyla yaklaşık 13 km\'dir. Gelmeden önce istediğiniz modelin ve rengin stokta olduğunu WhatsApp\'tan sorabilirsiniz.'],
      ['Beylikdüzü ve Esenyurt\'a yakın mısınız?', 'Evet. Beylikdüzü merkeze yaklaşık 3 km, Esenyurt merkeze yaklaşık 9 km uzaktayız.'],
      ['Motoru aynı gün teslim alabilir miyim?', TESLIM],
      ['Kredi kartına taksit var mı?', TAKSIT],
    ],
  },
  'elektrikli-motosiklet': {
    menu: 'Elektrikli Motosiklet',
    baslik: 'Volta Elektrikli Motosiklet Fiyatları | İstanbul Büyükçekmece',
    aciklama: 'Volta elektrikli motosiklet modelleri: VSM, VSX, VS1 ve diğerleri. Güncel fiyat, menzil, hız ve stok bilgisi. Vade farksız 6 taksit. Beykent, Büyükçekmece.',
    h1: 'Volta elektrikli motosiklet modelleri ve fiyatları',
    giris: [
      'İki tekerlekli Volta elektrikli motosikletlerin güncel fiyatları ve stok durumu aşağıda. Kısa mesafede, sakin kullanım için azami hızı 25 km/sa olan VSM ve VSX var. Daha güçlü motor ve 45 km/sa azami hız isteyenler VS1\'e bakabilir.',
      'Model sayfalarındaki menzil değerleri üretici verisidir; yük, hız, yokuş ve hava sıcaklığına göre değişir. Hangisinin size uygun olduğundan emin değilseniz günlük kaç kilometre yaptığınızı WhatsApp\'tan yazın, birlikte bakalım.',
    ],
    listeBaslik: 'Modeller',
    sec: (m) => m.kategoriKodu === 'bike' && !/(üç|dört) tekerlekli/i.test(m.ad),
    sss: [
      ['Volta elektrikli motosiklet nasıl şarj edilir?', 'Ürünle birlikte verilen şarj cihazıyla evdeki standart prizden şarj edilir. Şarj süresi her modelin sayfasında yazar.'],
      ['Garanti süresi ne kadar?', 'Tüm modellerde 2 yıl Volta Motor üretici garantisi vardır.'],
      ['Kredi kartına taksit var mı?', TAKSIT],
      ['Aynı gün teslim alabilir miyim?', TESLIM],
    ],
  },
  'uc-tekerlekli-elektrikli-motosiklet': {
    menu: 'Üç Tekerlekli Elektrikli Motosiklet',
    baslik: 'Üç Tekerlekli Elektrikli Motosiklet Fiyatları | Volta İstanbul',
    aciklama: 'Volta üç tekerlekli elektrikli motosiklet modelleri: APM2, APM5, VM5 NEO, VT5 PRO ve diğerleri. Fiyat, menzil, taşıma kapasitesi, stok. Vade farksız 6 taksit.',
    h1: 'Volta üç tekerlekli elektrikli motosiklet modelleri',
    giris: [
      'Üç tekerlekli elektrikli modeller iki ayrı işe göre seçilir: kişisel ulaşım ve yük taşıma. APM2, APM5 ve VM5 NEO günlük ulaşım için; VT5, VT5 PRO ve VT7 PRO kasalı, yük taşıyan modellerdir.',
      'Seçerken önce taşıma kapasitesine, sonra menzile bakmanızı öneririz. İkisi de modelin kendi sayfasında yazıyor.',
    ],
    listeBaslik: 'Modeller',
    sec: (m) => /üç tekerlekli/i.test(m.ad),
    sss: [
      ['Üç tekerlekli elektrikli motosikleti mağazada görebilir miyim?', 'Stoktaki modeller Beykent\'teki mağazamızda sergilenir; ölçülerini ve özelliklerini yerinde detaylı inceleyebilirsiniz.'],
      ['Şirket adına fatura kesiyor musunuz?', 'Evet. Fatura şahsınız ya da şirketiniz adına düzenlenebilir.'],
      ['Kredi kartına taksit var mı?', TAKSIT],
    ],
  },
  'elektrikli-bisiklet': {
    menu: 'Elektrikli Bisiklet',
    baslik: 'Volta Elektrikli Bisiklet Fiyatları | VB2 PRO ve VB5',
    aciklama: 'Volta elektrikli bisiklet modelleri VB2 PRO ve VB5: güncel fiyat, menzil, batarya ve stok bilgisi. Vade farksız 6 taksit. Beykent, Büyükçekmece mağazası.',
    h1: 'Volta elektrikli bisiklet modelleri ve fiyatları',
    giris: [
      'Volta elektrikli bisikletlerde 250 W motor ve lityum iyon batarya bulunur, azami hız 25 km/sa\'tir. Tescil ve plaka gerektirmez.',
      'Stoktaki bisikleti ödemeden sonra aynı gün mağazamızdan teslim alabilirsiniz.',
    ],
    listeBaslik: 'Modeller',
    sec: (m) => m.kategoriKodu === 'elektrikli-bisiklet',
    sss: [
      ['Elektrikli bisiklet için plaka gerekir mi?', 'Hayır. Elektrikli bisikletler tescil ve plaka gerektirmez.'],
      ['Garanti süresi ne kadar?', 'Tüm modellerde 2 yıl Volta Motor üretici garantisi vardır.'],
      ['Kredi kartına taksit var mı?', TAKSIT],
    ],
  },
  'benzinli-motosiklet': {
    menu: 'Benzinli Motosiklet',
    baslik: 'Volta Benzinli Motosiklet Fiyatları | 50 cc, 125 cc, 150 cc',
    aciklama: 'Volta benzinli motosiklet modelleri: PS4, RS4, RSX6, RSX7 ve diğerleri. Güncel fiyat, motor hacmi, yakıt tüketimi, stok. Vade farksız 6 taksit. Beykent.',
    h1: 'Volta benzinli motosiklet modelleri ve fiyatları',
    giris: [
      '50 cc, 125 cc, 150 cc ve üzeri Volta benzinli motosikletlerin güncel fiyatları ve stok durumu aşağıda. PS4 ve RS4 50 cc, RSX6 125 cc, RSX7 150 cc sınıfındadır.',
      'Yakıt tüketimi ve azami hız her modelin sayfasında yazıyor. Stokta olmayan bir model için "Gelince haber ver" formunu doldurabilirsiniz.',
    ],
    listeBaslik: 'Modeller',
    sec: (m) => m.kategoriKodu === 'benzinli-motosiklet',
    sss: [
      ['Fiyatlara ÖTV ve KDV dahil mi?', 'Evet. Sitedeki satış fiyatlarına ÖTV ve KDV dahildir.'],
      ['Motosikletler plakalı mı satılıyor?', 'Benzinli motosikletler tescile tabidir ve plaka takılır. Noter işlem belgesini mağazamız hazırlar; noter ve plaka işlemlerini tamamladıktan sonra motorunuzu teslim alırsınız.'],
      ['Kredi kartına taksit var mı?', TAKSIT],
    ],
  },
};


export function sayfaModelleri(sayfa, liste) {
  return liste.filter((m) => !BEKLEYEN.includes(m.ad) && sayfa.sec(m))
    .sort((a, b) => Number(b.stok) - Number(a.stok) || a.fiyat - b.fiyat);
}
