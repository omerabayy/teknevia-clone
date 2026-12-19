<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: ['guest'], ssr: false })
useSeoMeta({ title: 'Kayıt Ol – Teknevia', robots: 'noindex' })
const auth = useAuthStore()
const ui = useUiStore()
const form = reactive({ name: '', email: '', password: '', password2: '', phone: '' })
const { errors, validate } = useFormValidation<typeof form>({
  name: { required: true, minLength: 3, label: 'Ad soyad' },
  email: { required: true, email: true, label: 'E-posta' },
  password: { required: true, minLength: 6, label: 'Şifre' },
  password2: { required: true, match: () => form.password, label: 'Şifre tekrarı' },
  phone: { required: true, phone: true, label: 'Telefon' },
})
async function submit() {
  if (!validate(form)) return
  if (await auth.register(form.email, form.password, form.name)) {
    if (auth.currentUser) auth.setUser({ ...auth.currentUser, phone: form.phone })
    ui.showToast('Kaydınız oluşturuldu', 'success')
    await navigateTo('/account/profile')
  }
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <h1 class="text-2xl font-bold text-[#0d1b6e]">Kayıt Ol</h1>
    <p v-if="auth.error" class="rounded-lg bg-red-50 p-3 text-sm text-red-700">{{ auth.error }}</p>
    <AInput v-model="form.name" label="Ad Soyad" required :error="errors.name" />
    <AInput v-model="form.email" type="email" label="E-posta" required :error="errors.email" />
    <AInput v-model="form.phone" type="tel" label="Telefon" placeholder="05xx xxx xx xx" required :error="errors.phone" />
    <AInput v-model="form.password" type="password" label="Şifre" required :error="errors.password" />
    <AInput v-model="form.password2" type="password" label="Şifre Tekrar" required :error="errors.password2" />
    <AButton type="submit" block size="lg" :loading="auth.isLoading">Kayıt Ol</AButton>
    <p class="text-center text-sm text-gray-600">Zaten üye misin? <NuxtLink to="/auth/login" class="font-semibold text-[#1a3a8f]">Giriş Yap</NuxtLink></p>
  </form>
</template>
