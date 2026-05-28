<template>
  <div class="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-24">
    <!-- Tailwindの12カラムグリッド。ギャップはあえて広く取り、余白の美しさを強調 -->
    <div class="grid grid-cols-12 gap-x-6 gap-y-12 md:gap-x-12 md:gap-y-24 items-start auto-rows-min">
      <GridItem
        v-for="image in images"
        :key="image.id"
        :image="image"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import GridItem from './GridItem.vue';

interface Image {
  id: string;
  storage_url: string;
  ai_layout_data: {
    col_span: number;
    row_span: number;
    margin_top: string;
    margin_bottom: string;
    object_position: string;
  };
}

defineProps<{ images: Image[] }>();
</script>