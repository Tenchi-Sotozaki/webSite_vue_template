<template>
  <div
    ref="itemRef"
    class="relative w-full opacity-0 overflow-hidden"
    :class="gridClasses"
    :style="marginStyles"
  >
    <div class="relative w-full h-full bg-gray-100 overflow-hidden group">
      <!-- 画像本体：ホバー時にわずかにスケールアップする上品なインタラクション -->
      <img
        ref="imageRef"
        :src="image.storage_url"
        :alt="image.title || 'Portfolio Image'"
        class="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        :style="{ objectPosition: image.ai_layout_data?.object_position || 'center' }"
        loading="lazy"
      />
      <!-- 黒のオーバーレイ：モノトーンの世界観を強調し、ホバーでクリアになる演出 -->
      <div class="absolute inset-0 bg-black/10 transition-opacity duration-700 group-hover:opacity-0"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AILayoutData {
  col_span: number;
  row_span: number;
  margin_top: string;
  margin_bottom: string;
  object_position: string;
}

interface Image {
  id: string;
  storage_url: string;
  title?: string;
  ai_layout_data: AILayoutData;
}

const props = defineProps<{ image: Image }>();

const itemRef = ref<HTMLElement | null>(null);
const imageRef = ref<HTMLElement | null>(null);
let scrollTriggerInstance: ScrollTrigger | null = null;

// AIデータに基づくTailwind Gridクラスの動的生成
const gridClasses = computed(() => {
  const { col_span, row_span } = props.image.ai_layout_data;
  // モバイルでは全幅（col-span-12）、md以上でAI計算の幅を適用
  return `col-span-12 md:col-span-${col_span} md:row-span-${row_span}`;
});

// AIデータに基づくマージン（余白）の適用
const marginStyles = computed(() => {
  const { margin_top, margin_bottom } = props.image.ai_layout_data;
  return {
    marginTop: margin_top || '0',
    marginBottom: margin_bottom || '0',
  };
});

onMounted(() => {
  if (!itemRef.value || !imageRef.value) return;

  // 1. 全体のフェードアップアニメーション
  gsap.to(itemRef.value, {
    y: 0,
    opacity: 1,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: itemRef.value,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });

  // 2. 画像内部の微細なパララックス（視差）効果
  scrollTriggerInstance = ScrollTrigger.create({
    trigger: itemRef.value,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
    animation: gsap.fromTo(
      imageRef.value,
      { yPercent: -5 },
      { yPercent: 5, ease: 'none' }
    ),
  });
});

onUnmounted(() => {
  if (scrollTriggerInstance) {
    scrollTriggerInstance.kill();
  }
});
</script>