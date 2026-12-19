<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#0d1b6e] to-[#1a3a8f] px-4 py-10">
    <NuxtLink to="/" class="mb-6 text-4xl font-extrabold tracking-tight text-white">teknevia</NuxtLink>
    <div class="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"><slot /></div>
  </div>
</template>
