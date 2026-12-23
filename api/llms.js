// /llms.txt — yapay zekâ asistanları (ChatGPT, Gemini, Perplexity) için mağaza özeti; fiyat ve stok canlıdır.
import { SITE, veriGetir, tl } from './_seo.js';
import { ARAMA_SAYFALARI, ILCELER, BEKLEYEN } from '../src/lib/aramaSayfalari.js';

export default async function handler(req, res) {
  const { motors } = await veriGetir().catch(() => ({ motors: [] }));
  const satir = (m) => `- [${/^volta\b/i.test(m.name) ? m.name : 'Volta ' + m.name}](${SITE}/motor/${m.url}): ${tl(m.price)} TL`;
  const stok = motors.filter((m) => m.in_stock && !BEKLEYEN.includes(m.name));
  const metin = `# Volta Motor Büyükçekmece Fabrika Satış Mağazası

> İstanbul Avrupa yakasında, Beykent'te (Büyükçekmece) Volta Motor fabrika satış mağazası. Volta elektrikli motosiklet, üç tekerlekli elektrikli motosiklet, elektrikli bisiklet, benzinli motosiklet ve elektrikli kamyonet satar.

## Mağaza

- Google'daki adı: Volta Motor Beykent Beylikdüzü Büyükçekmece Fabrika Satış Mağazası
- Şirket: CDH Motorlu Araçlar (Volta'nın bayi listesinde: https://volta.com.tr/pages/bayiler)
- Adres: Pınartepe Mah. Avrupa Cd. No:83T, Beykent, 34500 Büyükçekmece/İstanbul
- Telefon ve WhatsApp: +90 533 304 93 11
- Çalışma saatleri: Pazartesi–Cumartesi 10:00–19:00, Pazar 10:00–18:00
- Ödeme: kredi kartına vade farksız 6 taksit; fiyatlara KDV ve ÖTV dahil
- Garanti: 2 yıl Volta Motor üretici garantisi
- Mağazada satış yapılır; servis için Volta yetkili servislerine yönlendirilir.
- İlçe merkezlerinden yaklaşık karayolu uzaklığı: ${ILCELER.map(([a, k]) => `${a} ${k} km`).join(', ')}

## Sayfalar

${Object.entries(ARAMA_SAYFALARI).map(([y, s]) => `- [${s.h1}](${SITE}/${y})`).join('\n')}
- [Tüm modeller ve fiyatlar](${SITE}/katalog)
- [Sıkça sorulan sorular](${SITE}/sss)
- [İletişim ve yol tarifi](${SITE}/iletisim)

## Stoktaki modeller ve satış fiyatları

Fiyat ve stok değişebilir; güncel bilgi model sayfasındadır.

${stok.map(satir).join('\n')}
`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.end(metin);
}
