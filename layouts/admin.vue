<template>
  <div class="min-h-screen flex bg-mono-surface text-mono-primary">
    <aside class="w-48 bg-mono-dark text-white flex flex-col py-8 px-4 gap-4 text-sm">
      <span class="tracking-widest uppercase text-xs text-mono-muted mb-4">Admin</span>
      <NuxtLink to="/admin/dashboard" class="hover:text-white/60 transition-colors">Dashboard</NuxtLink>
      <button @click="logout" class="mt-auto text-left hover:text-white/60 transition-colors">Logout</button>
    </aside>
    <main class="flex-1 p-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { user } = useSupabase();
const router = useRouter();

const logout = async () => {
  const client = useSupabaseClient();
  await client.auth.signOut();
  router.push('/admin/login');
};
</script>
