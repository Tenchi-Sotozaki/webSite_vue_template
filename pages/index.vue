<template>
  <main class="min-h-screen bg-white text-black selection:bg-black selection:text-white">
    <!-- ミニマルなヘッダー領域 -->
    <header class="w-full px-6 md:px-12 py-12 flex justify-between items-center">
      <h1 class="text-2xl font-bold tracking-tighter uppercase">Selected Works</h1>
      <nav class="text-sm font-medium tracking-wide">
        <a href="#about" class="hover:opacity-50 transition-opacity">About</a>
      </nav>
    </header>

    <!-- ギャラリーコンポーネントの呼び出し -->
    <AsymmetricGrid :images="mockImages" />
    
    <!-- フッター領域 -->
    <footer class="w-full px-6 md:px-12 py-12 text-xs text-gray-400">
      &copy; {{ new Date().getFullYear() }} Portfolio. All rights reserved.
    </footer>
  </main>
</template>

<script setup lang="ts">
import AsymmetricGrid from '~/components/gallery/AsymmetricGrid.vue';

// 【モックデータ】AIが算出したレイアウト情報のシミュレーション
const mockImages = [
  {
    id: '1',
    storage_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    ai_layout_data: {
      col_span: 8, // 大きく見せる
      row_span: 1,
      margin_top: '0',
      margin_bottom: '4rem',
      object_position: 'center',
    },
  },
  {
    id: '2',
    storage_url: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8',
    ai_layout_data: {
      col_span: 4, // 小さく添える
      row_span: 1,
      margin_top: '12rem', // 意図的に下にずらしてリズムを作る
      margin_bottom: '0',
      object_position: 'top',
    },
  },
  {
    id: '3',
    storage_url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e',
    ai_layout_data: {
      col_span: 6,
      row_span: 1,
      margin_top: '2rem',
      margin_bottom: '8rem',
      object_position: 'center',
    },
  },
  {
    id: '4',
    storage_url: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e',
    ai_layout_data: {
      col_span: 6,
      row_span: 1,
      margin_top: '-4rem', // ネガティブマージンで前の画像と少し重ねるような視覚効果
      margin_bottom: '0',
      object_position: 'center',
    },
  }
];
</script>