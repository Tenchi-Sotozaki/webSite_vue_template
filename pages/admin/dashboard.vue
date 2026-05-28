<template>
  <div class="min-h-screen bg-gray-50 text-black selection:bg-black selection:text-white">
    <header class="bg-white border-b border-gray-200 px-6 py-5 flex justify-between items-center sticky top-0 z-50">
      <h1 class="text-sm font-bold tracking-widest uppercase">Workspace</h1>
      <button @click="handleLogout" class="text-xs uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
        Sign Out
      </button>
    </header>

    <main class="max-w-6xl mx-auto px-6 py-12">
      <section class="mb-16">
        <h2 class="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Upload & Auto-Layout</h2>
        
        <div
          class="relative w-full h-64 border-2 border-dashed flex flex-col items-center justify-center transition-all duration-300"
          :class="[
            isDragOver ? 'border-black bg-gray-100' : 'border-gray-300 bg-white hover:border-gray-400',
            isUploading ? 'pointer-events-none opacity-50' : 'cursor-pointer'
          ]"
          @click="triggerFileInput"
          @dragover.prevent="isDragOver = true"
          @dragleave.prevent="isDragOver = false"
          @drop.prevent="handleDrop"
        >
          <input
            ref="fileInput"
            type="file"
            multiple
            accept="image/jpeg, image/png, image/webp"
            class="hidden"
            @change="handleFileSelect"
          />
          
          <div v-if="!isUploading" class="text-center">
            <span class="block text-2xl mb-2">+</span>
            <p class="text-sm font-medium tracking-wide">Click or Drag & Drop images</p>
            <p class="text-xs text-gray-400 mt-2">JPEG, PNG, WEBP (Max 5MB)</p>
          </div>
          
          <div v-else class="text-center animate-pulse">
            <p class="text-sm font-bold tracking-wide uppercase">Processing...</p>
            <p class="text-xs text-gray-500 mt-2">AI is analyzing the perfect layout.</p>
          </div>
        </div>
        
        <p v-if="uploadError" class="text-xs text-red-500 mt-3 font-medium">{{ uploadError }}</p>
      </section>

      <section>
        <h2 class="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Manage Selected Works</h2>
        
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <div
            v-for="img in images"
            :key="img.id"
            class="group relative aspect-square bg-gray-200 overflow-hidden"
          >
            <img :src="img.storage_url" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            
            <div class="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
              <div class="text-[10px] font-mono leading-relaxed opacity-80">
                <p>COL_SPAN: {{ img.ai_layout_data?.col_span || 'Processing' }}</p>
                <p>MT: {{ img.ai_layout_data?.margin_top || '-' }}</p>
                <p>MB: {{ img.ai_layout_data?.margin_bottom || '-' }}</p>
              </div>
              <button
                @click="deleteImage(img.id)"
                class="text-xs uppercase tracking-widest text-red-400 hover:text-red-300 text-left w-full"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

// 認証ミドルウェアとレイアウトの設定
definePageMeta({
  middleware: ['auth'],
  layout: 'empty',
});

const supabase = useSupabaseClient();
const { uploadImage, isUploading, uploadError } = useAdminImage();

const fileInput = ref<HTMLInputElement | null>(null);
const isDragOver = ref(false);
const images = ref<any[]>([]);

const ACTIVE_WORK_ID = '00000000-0000-0000-0000-000000000000';

const fetchImages = async () => {
  const { data } = await supabase
    .from('images')
    .select('*')
    .order('created_at', { ascending: false });
  if (data) images.value = data;
};

onMounted(fetchImages);

// --- 修正箇所: 呼び出し元より前に processFiles を function 構文で宣言（巻き上げを利用） ---
async function processFiles(files: File[]) {
  for (const file of files) {
    if (!file.type.startsWith('image/')) continue;
    await uploadImage(file, ACTIVE_WORK_ID);
  }
  await fetchImages();
}

const triggerFileInput = () => fileInput.value?.click();

const handleFileSelect = async (event: Event) => {
  const files = (event.target as HTMLInputElement).files;
  if (files) await processFiles(Array.from(files));
};

const handleDrop = async (event: DragEvent) => {
  isDragOver.value = false;
  const files = event.dataTransfer?.files;
  if (files) await processFiles(Array.from(files));
};
// --------------------------------------------------------------------------------

const deleteImage = async (id: string) => {
  if (!confirm('本当に削除しますか？')) return;
  await supabase.from('images').delete().eq('id', id);
  await fetchImages();
};

const handleLogout = async () => {
  await supabase.auth.signOut();
  navigateTo('/admin/login');
};
</script>