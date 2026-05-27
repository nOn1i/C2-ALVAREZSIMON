<template>
  <div class="flex flex-col min-h-screen bg-gray-50 text-gray-900">
    <div class="fixed inset-0 -z-10">
      <img src="https://previews.123rf.com/images/photosky99/photosky991503/photosky99150300008/37564729-background-texture-abstract-grey-background-grunge-design.jpg" class="w-full h-full object-cover opacity-110 blur-xs brightness-80">
    </div>

    <nav class="bg-blue-700 text-white">
      <div class="container mx-auto px-1 py-1 flex items-baseline-last justify-between">
        <div class="text-5xl">
          <span class="font-bold">USM</span>
          <span class="font-normal">events</span>
        </div>
        <ul class="hidden md:flex space-x-6">
          <li><NuxtLink to="/" class="hover:underline">Portada</NuxtLink></li>
          <li><NuxtLink to="/eventos" class="hover:underline">Eventos</NuxtLink></li>
          <li><NuxtLink to="/admin" class="hover:underline font-semibold">Admin</NuxtLink></li>
        </ul>
      </div>
    </nav>

    <main class="flex-grow">
      <slot />
    </main>

    <footer class="bg-gray-900 text-gray-300 py-8 px-4 mt-auto">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <p class="font-bold text-white">Simon Alvarez Rojas</p>
          <p>Ingeniería en informática</p>
          <p>Taller de Lenguaje de Programación</p>
        </div>
        <div class="text-sm">
          <p>Certamen 2 - 2026</p>
        </div>
      </div>
    </footer>
  </div>
</template>