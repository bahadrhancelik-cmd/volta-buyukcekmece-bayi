// Arama sonucu başlığı ve açıklaması (hem sunucu: api/sayfa.js hem tarayıcı: DetailView.vue).
// Google başlığı ~60, açıklamayı ~155 karakterde keser; önemli bilgi başta.
const sp = (specs, re) => {
  const s = (specs || []).find((x) => x && re.test(String(x.label || '')));
  if (!s || !s.value) return '';
  const deger = String(s.value).trim();
  const birim = String(s.unit || '').trim();
  return birim && !deger.toLowerCase().includes(birim.toLowerCase()) ? `${deger} ${birim}` : deger;
};
const tl = (n) => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 }).format(Number(n) || 0);

export function urunBaslik(m) {
  const ad = /^volta\b/i.test(m.name) ? m.name : `Volta ${m.name}`;
  const menzil = sp(m.specs, /menzil/i);
  const adaylar = [
    `${ad} Fiyatı${menzil ? ', Menzili' : ''} ve Özellikleri`,
    `${ad} Fiyatı ve Özellikleri`,
    `${ad} Fiyatı`,
  ];
  const sec = adaylar.find((a) => a.length <= 62) || adaylar[2];
  return `${sec} | Büyükçekmece`.length <= 62 ? `${sec} | Büyükçekmece` : sec;
}

export function urunAciklama(m, stokta) {
  const ad = /^volta\b/i.test(m.name) ? m.name : `Volta ${m.name}`;
  const menzil = sp(m.specs, /menzil/i), hiz = sp(m.specs, /azami hız/i), sarj = sp(m.specs, /şarj süresi/i);
  const parca = [
    menzil && `menzil ${menzil}`, hiz && `azami hız ${hiz}`, sarj && `şarj ${sarj}`,
  ].filter(Boolean).join(', ');
  const bas = `${ad}: ${tl(m.price)} TL, kredi kartına vade farksız 6 taksit${stokta ? ', stokta' : ''}.`;
  const son = stokta ? " Beykent mağazamızda inceleyin." : ' Stoğa gelince haber verelim.';
  const orta = parca ? ` ${parca.charAt(0).toLocaleUpperCase('tr-TR')}${parca.slice(1)}.` : '';
  const tam = bas + orta + son;
  return tam.length <= 160 ? tam : (bas + son);
}
