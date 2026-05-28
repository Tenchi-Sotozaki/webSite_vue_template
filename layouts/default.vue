<template>
  <div class="min-h-screen flex flex-col bg-mono-base text-mono-primary">
    <header class="px-6 py-4 border-b border-mono">
      <NuxtLink to="/" class="text-sm tracking-widest uppercase">Portfolio</NuxtLink>
    </header>
    <main class="flex-1">
      <slot />
    </main>
    <footer class="px-6 py-4 border-t border-mono text-mono-muted text-xs text-center">
      © {{ new Date().getFullYear() }}
    </footer>
  </div>
</template>
