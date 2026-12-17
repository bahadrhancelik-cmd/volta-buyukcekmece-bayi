<template>
  <main v-if="!motor" class="container empty-page">
    <h2>Model bulunamadı</h2>
    <RouterLink to="/katalog" class="btn btn-primary" @click="trackEvent('clickDetailNotFoundBackToCatalog')">Kataloğa dön</RouterLink>
  </main>

  <main v-else class="detail-page">
    <div class="container">
      <RouterLink to="/katalog" class="breadcrumb" @click="trackEvent('clickDetailBreadcrumbCatalog')">← Katalog</RouterLink>

      <div class="detail-grid">
        <div class="detail-image-side">
          <MotoCarousel :motor="motor" :photos="filteredPhotos" />
          <div class="detail-image-tags" style="margin-top: 12px; display: flex; gap: 8px; flex-wrap: wrap;">
            <span v-if="motor.featured" class="featured-tag">Öne çıkan</span>
            <span v-if="onSale" class="sale-tag">%{{ discountPercent }} indirim</span>
          </div>
        </div>

        <div class="detail-info-side">
          <div class="detail-cat">{{ categoryStore.labelOf(motor.category) }}</div>
          <h1 class="detail-title">{{ motor.name }}</h1>

          <div class="detail-meta">
            <StockBadge :in-stock="motor.inStock" />
            <span v-if="motor.featured" class="meta-tag">★ Öne çıkan</span>
          </div>

          <div class="detail-price-block">
            <div class="detail-price-label">Satış fiyatı (vergiler dahil)</div>
            <div class="detail-price-row">
              <span v-if="onSale" class="detail-compare-price" title="Volta tavsiye satış fiyatı">{{ formatPrice(motor.comparePrice) }}</span>
              <span class="detail-price">{{ formatPrice(motor.price) }}</span>
              <span v-if="onSale" class="detail-discount-badge">%{{ discountPercent }} indirim</span>
            </div>
            <div class="detail-taksit">veya <strong>{{ taksit }}</strong> · kredi kartına vade farksız taksit</div>
          </div>

          <!-- 17.12.2026: stokta olmayan modelde aynı türden stoktaki en yakın fiyatlı modeller (ör. EV2/V1 → EV1 PRO) -->
          <div v-if="!motor.inStock && alternatifler.length" class="alternatif-box">
            <div class="alternatif-title">Hemen teslim alabileceğiniz benzer model</div>
            <RouterLink v-for="a in alternatifler" :key="a.id" :to="`/motor/${a.url || a.slug}`" class="alternatif-satir" @click="trackEvent('clickAlternatifModel')">
              <MotoImage :motor="a" className="alternatif-foto" />
              <span class="alternatif-ad">{{ a.name }}</span>
              <span class="alternatif-fiyat">{{ formatPrice(a.price) }}</span>
              <span class="alternatif-stok">Stokta</span>
            </RouterLink>
          </div>

          <div v-if="!motor.inStock" class="notify-box">
            <template v-if="!notifyDone">
              <div class="notify-title">Stoğa gelince haber verelim</div>
              <p class="notify-text">Bu model şu an mağazamızda yok. Adınızı ve telefonunuzu bırakın, gelir gelmez sizi arayalım.</p>
              <form class="notify-form" @submit.prevent="sendNotify">
                <input v-model.trim="notifyName" type="text" placeholder="Adınız" autocomplete="name" maxlength="100" required />
                <input v-model.trim="notifyPhone" type="tel" placeholder="Telefon (05xx…)" autocomplete="tel" maxlength="20" required />
                <label class="notify-consent">
                  <input v-model="notifyConsent" type="checkbox" required />
                  <span>Bilgilerimin bu talep için kullanılmasına ilişkin <RouterLink to="/kvkk" target="_blank">aydınlatma metnini</RouterLink> okudum.</span>
                </label>
                <button class="btn btn-primary" type="submit" :disabled="notifySending">{{ notifySending ? 'Gönderiliyor…' : 'Gelince haber ver' }}</button>
                <div v-if="notifyError" class="notify-error">{{ notifyError }}</div>
              </form>
            </template>
            <div v-else class="notify-ok">Teşekkürler! {{ motor.name }} stoğa girince sizi arayacağız.</div>
          </div>

          <div class="detail-cta-row">
            <a :href="waLink" target="_blank" rel="noopener" class="btn btn-whatsapp btn-lg" @click="trackEvent('clickDetailWhatsappCta')">WhatsApp'tan sor</a>
            <RouterLink to="/iletisim" class="btn btn-primary btn-lg" @click="trackEvent('clickDetailRequestInfoCta')">Mağazadan bilgi al</RouterLink>
            <a v-if="phoneHref" :href="phoneHref" class="btn btn-ghost btn-lg" @click="trackEvent('clickDetailCallDealerCta')">Hemen ara</a>
          </div>

          <OzellikKartlari v-if="specsList.length" :specs="specsList" />

          <div v-if="motor.colors && motor.colors.length > 1" class="detail-colors">
            <div class="detail-colors-label">Renk seçenekleri</div>
            <div class="detail-colors-row">
              <button
                v-for="(c, i) in motor.colors" :key="i"
                class="color-pick"
                :class="{ active: selectedColor === i }"
                @click="selectedColor = i; trackEvent('clickDetailColorOption')"
                :aria-label="`Renk ${i + 1}`"
              >
                <span :style="{ background: c }"></span>
              </button>
            </div>
          </div>

          <div
            v-if="motor.description"
            class="detail-desc rich-content"
            v-html="motor.description"
          ></div>

        </div>
      </div>

      <KarsilastirmaTablosu :motor="motor" />

      <section v-if="sss.length" class="detail-faq">
        <h2 class="section-title">{{ motor.name }} hakkında sık sorulanlar</h2>
        <details v-for="(q, i) in sss" :key="i" class="faq-item" :open="i === 0">
          <summary>{{ q.s }}</summary>
          <p>{{ q.c }}</p>
        </details>
      </section>

      <section v-if="related.length" class="related">
        <h2 class="section-title">Benzer modeller</h2>
        <div class="moto-grid">
          <MotoCard v-for="m in related" :key="m.id" :motor="m" />
        </div>
      </section>
    </div>

    <RecentlyViewed :exclude-id="motor.id" :limit="4" />
  </main>
</template>

<script setup>
import { urunBaslik, urunAciklama } from '../lib/seoMetin';
import OzellikKartlari from '../components/OzellikKartlari.vue';
import { taksitMetni, whatsappLink, urunWhatsappMetni, urunSSS } from '../lib/magaza';
import { ref, computed, watch, watchEffect } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useMotorStore } from '../stores/motors';
import { useCategoryStore, useSettingsStore } from '../stores/site';
import { formatPrice } from '../data/seed';
import MotoCarousel from '../components/MotoCarousel.vue';
import StockBadge from '../components/StockBadge.vue';
import MotoCard from '../components/MotoCard.vue';
import MotoImage from '../components/MotoImage.vue';
import { modelTuru } from '../lib/modelTur';
import RecentlyViewed from '../components/RecentlyViewed.vue';
import KarsilastirmaTablosu from '../components/KarsilastirmaTablosu.vue';
import { useRecentStore } from '../stores/recent';
import { trackEvent } from '../lib/analytics';
import { supabase } from '../lib/supabase';

const route = useRoute();
const router = useRouter();
const store = useMotorStore();
const categoryStore = useCategoryStore();
const settingsStore = useSettingsStore();
const recentStore = useRecentStore();
const selectedColor = ref(0);

const motor = computed(() => store.bySlug(route.params.slug));
const related = computed(() => {
  if (!motor.value) return [];
  return store.motors
    .filter((m) => m.category === motor.value.category && m.id !== motor.value.id)
    .slice(0, 3);
});

// Stokta olmayan modelde: aynı türden, stokta ve fiyatı en yakın 2 model.
const alternatifler = computed(() => {
  const m = motor.value;
  if (!m || m.inStock) return [];
  const tur = modelTuru(m);
  const p = Number(m.price) || 0;
  return store.motors
    .filter((x) => x.id !== m.id && x.inStock && Number(x.price) > 0 && modelTuru(x) === tur)
    .sort((a, b) => Math.abs(Number(a.price) - p) - Math.abs(Number(b.price) - p))
    .slice(0, 2);
});

// Üstü çizili fiyat = Volta tavsiye fiyatı (uygulamadan otomatik gelir).
const taksit = computed(() => taksitMetni(motor.value?.price));
const waLink = computed(() => whatsappLink(urunWhatsappMetni(motor.value?.name || '', motor.value?.url)));
const sss = computed(() => (motor.value ? urunSSS(motor.value) : []));
const onSale = computed(() => Number(motor.value?.comparePrice) > Number(motor.value?.price));

const discountPercent = computed(() => {
  if (!onSale.value) return 0;
  const cp = Number(motor.value.comparePrice);
  const p = Number(motor.value.price);
  return Math.round(((cp - p) / cp) * 100);
});

// "Gelince haber ver" → uygulamadaki Talepler listesine düşer (site_haber_ver).
const notifyName = ref('');
const notifyPhone = ref('');
const notifyConsent = ref(false);
const notifySending = ref(false);
const notifyDone = ref(false);
const notifyError = ref('');
watch(() => route.params.slug, () => { notifyDone.value = false; notifyError.value = ''; });
async function sendNotify() {
  notifyError.value = '';
  const digits = notifyPhone.value.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) { notifyError.value = 'Lütfen geçerli bir telefon numarası yazın.'; return; }
  notifySending.value = true;
  const { error } = await supabase.rpc('site_haber_ver', { p_motor: motor.value.id, p_ad: notifyName.value, p_telefon: notifyPhone.value });
  notifySending.value = false;
  if (error) { notifyError.value = 'Kaydedilemedi, lütfen bizi telefonla arayın.'; return; }
  notifyDone.value = true;
  trackEvent('submitNotifyWhenInStock');
}

const specsList = computed(() => {
  const arr = Array.isArray(motor.value?.specs) ? motor.value.specs : [];
  return arr.filter((s) => s && s.label && s.value);
});

function stripHtml(s) {
  if (!s) return '';
  return String(s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

// Filter carousel photos by the selected color. Untagged photos are shown
// for every color; if the selected color has its own tagged photos, those
// + untagged ones are shown. Falls back to all photos.
const filteredPhotos = computed(() => {
  const m = motor.value;
  if (!m) return [];
  const all = Array.isArray(m.photos) ? m.photos : [];
  const tags = Array.isArray(m.photoColors) ? m.photoColors : [];
  if (!all.length) return [];
  const colors = Array.isArray(m.colors) ? m.colors : [];
  const sel = colors[selectedColor.value] || '';
  if (!sel || !tags.some((t) => t)) return all; // no color selected OR no tags exist
  const matching = all.filter((_, i) => {
    const tag = tags[i] || '';
    return tag === '' || tag === sel;
  });
  return matching.length ? matching : all;
});

const phoneHref = computed(() => {
  const p = settingsStore.settings?.phone;
  if (!p) return null;
  const cleaned = p.replace(/[^+\d]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
});

watch(() => route.params.slug, () => { selectedColor.value = 0; });

// Track this motor as recently viewed once it's loaded (or when route changes).
watch(
  () => motor.value?.id,
  (id) => { if (id) recentStore.track(id); },
  { immediate: true }
);

// Eski (şablon) adresle gelindiyse okunur adrese geç
watchEffect(() => {
  const m = motor.value;
  if (m && m.url && route.params.slug !== m.url) router.replace(`/motor/${m.url}`);
});

// Per-motor SEO: title + meta description + Product JSON-LD
let jsonLdEl = typeof document !== 'undefined' ? document.querySelector('script[data-detail-jsonld]') : null;
watchEffect(() => {
  if (typeof document === 'undefined') return;
  const m = motor.value;
  if (!m) return;
  const catLabel = categoryStore.labelOf(m.category);
  document.title = urunBaslik({ name: m.name, specs: specsList.value });
  const plainDesc = stripHtml(m.description);
  const desc = urunAciklama({ name: m.name, price: m.price, specs: specsList.value }, m.inStock);
  let metaDesc = document.head.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', desc);

  const photos = Array.isArray(m.photos) ? m.photos : [];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: m.name,
    description: plainDesc || desc,
    category: catLabel,
    image: photos.length ? photos : undefined,
    brand: { '@type': 'Brand', name: 'Volta Motor' },
    additionalProperty: specsList.value.length
      ? specsList.value.map((s) => ({
          '@type': 'PropertyValue',
          name: s.label,
          value: s.unit ? `${s.value} ${s.unit}` : s.value,
        }))
      : undefined,
    offers: {
      '@type': 'Offer',
      price: m.price,
      priceCurrency: 'TRY',
      availability: m.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: typeof window !== 'undefined' ? window.location.href : undefined,
    },
  };
  if (!jsonLdEl) {
    jsonLdEl = document.createElement('script');
    jsonLdEl.setAttribute('type', 'application/ld+json');
    jsonLdEl.setAttribute('data-detail-jsonld', '');
    document.head.appendChild(jsonLdEl);
  }
  jsonLdEl.textContent = JSON.stringify(ld);
});
</script>
