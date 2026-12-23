<template>
  <main class="catalog-page arama-sayfasi">
    <section class="page-head container">
      <div class="page-head-text">
        <h1 class="page-title">{{ sayfa.h1 }}</h1>
        <p v-for="p in sayfa.giris" :key="p" class="page-lead">{{ p }}</p>
        <p class="arama-dugmeler">
          <a class="btn btn-primary" :href="whatsappLink('Merhaba, stok ve fiyat bilgisi almak istiyorum.')" target="_blank" rel="noopener" @click="trackEvent('clickDetailWhatsappCta')">WhatsApp'tan sorun</a>
          <a class="btn btn-ghost" :href="YOL_TARIFI" target="_blank" rel="noopener" @click="trackEvent('clickContactDirections')">Yol tarifi al</a>
        </p>
      </div>
    </section>

    <section class="container catalog-grid-section">
      <h2>{{ sayfa.listeBaslik }}</h2>
      <p v-if="store.loading && !modeller.length" class="empty">Yükleniyor…</p>
      <div class="moto-grid">
        <MotoCard v-for="m in modeller" :key="m.id" :motor="m" />
      </div>
      <p><RouterLink to="/katalog">Tüm Volta modelleri ve fiyatları →</RouterLink></p>
    </section>

    <section v-if="sayfa.ilceler" class="container local-section">
      <h2>İlçenizden mağazamıza uzaklık</h2>
      <p>İlçe merkezinden karayoluyla yaklaşık uzaklıklar:</p>
      <ul class="ilce-listesi">
        <li v-for="[ad, km] in ILCELER" :key="ad"><strong>{{ ad }}</strong> {{ km }} km</li>
      </ul>
    </section>

    <section class="container detail-faq">
      <h2>Sık sorulanlar</h2>
      <details v-for="[s, c] in sayfa.sss" :key="s" class="faq-item"><summary>{{ s }}</summary><p>{{ c }}</p></details>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useMotorStore } from '../stores/motors';
import MotoCard from '../components/MotoCard.vue';
import { ARAMA_SAYFALARI, ILCELER, sayfaModelleri } from '../lib/aramaSayfalari';
import { whatsappLink } from '../lib/magaza';
import { YOL_TARIFI } from '../lib/konum';
import { trackEvent } from '../lib/analytics';

const route = useRoute();
const store = useMotorStore();
const sayfa = computed(() => ARAMA_SAYFALARI[route.meta.arama]);
const modeller = computed(() => sayfaModelleri(sayfa.value,
  store.motors.filter((m) => m.visible).map((m) => ({ ...m, ad: m.name, kategoriKodu: m.category, stok: m.inStock, fiyat: m.price }))));
onMounted(() => { if (!store.loaded) store.fetchAll(); });
</script>

<style scoped>
.page-lead + .page-lead { margin-top: 12px; }
.arama-dugmeler { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
.catalog-grid-section h2, .detail-faq h2 { font-size: 22px; margin: 0 0 16px; }
.ilce-listesi { list-style: none; padding: 0; margin: 12px 0 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px 20px; color: #44403c; }
.ilce-listesi strong { color: var(--navy); margin-right: 4px; }
.detail-faq { padding-bottom: 64px; }
</style>
