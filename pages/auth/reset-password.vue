<script setup lang="ts">
definePageMeta({ layout: 'auth', ssr: false })
useSeoMeta({ title: 'Şifre Sıfırlama – Teknevia', robots: 'noindex' })
const auth = useAuthStore()
const form = reactive({ email: '' })
const sent = ref(false)
const { errors, validate } = useFormValidation<typeof form>({ email: { required: true, email: true, label: 'E-posta' } })
async function submit() {
  if (!validate(form)) return
  sent.value = await auth.resetPassword(form.email)
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <h1 class="text-2xl font-bold text-[#0d1b6e]">Şifremi Unuttum</h1>
    <p class="text-sm text-gray-600">E-posta adresinizi girin, size şifre sıfırlama bağlantısı gönderelim.</p>
    <p v-if="sent" class="rounded-lg bg-green-50 p-3 text-sm text-green-700">Sıfırlama bağlantısı {{ form.email }} adresine gönderildi.</p>
    <p v-if="auth.error" class="rounded-lg bg-red-50 p-3 text-sm text-red-700">{{ auth.error }}</p>
    <AInput v-model="form.email" type="email" label="E-posta" required :error="errors.email" />
    <AButton type="submit" block size="lg" :loading="auth.isLoading">Sıfırlama linki gönder</AButton>
    <p class="text-center text-sm"><NuxtLink to="/auth/login" class="text-[#1a3a8f]">← Girişe dön</NuxtLink></p>
  </form>
</template>
