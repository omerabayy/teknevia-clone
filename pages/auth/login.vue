<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: ['guest'], ssr: false })
useSeoMeta({ title: 'Giriş Yap – Teknevia', robots: 'noindex' })
const auth = useAuthStore()
const ui = useUiStore()
const form = reactive({ email: '', password: '' })
const remember = ref(true)
const showPw = ref(false)
const { errors, validate } = useFormValidation<typeof form>({ email: { required: true, email: true, label: 'E-posta' }, password: { required: true, minLength: 6, label: 'Şifre' } })
async function submit() {
  if (!validate(form)) return
  if (await auth.login(form.email, form.password)) {
    ui.showToast('Hoş geldiniz!', 'success')
    await navigateTo('/account/profile')
  }
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <h1 class="text-2xl font-bold text-[#0d1b6e]">Giriş Yap</h1>
    <p v-if="auth.error" class="rounded-lg bg-red-50 p-3 text-sm text-red-700">{{ auth.error }}</p>
    <AInput v-model="form.email" type="email" label="E-posta" required :error="errors.email" />
    <div class="relative">
      <AInput v-model="form.password" :type="showPw ? 'text' : 'password'" label="Şifre" required :error="errors.password" />
      <button type="button" class="absolute right-3 top-9 text-gray-400" :aria-label="showPw ? 'Şifreyi gizle' : 'Şifreyi göster'" @click="showPw = !showPw"><AIcon :name="showPw ? 'eye-off' : 'eye'" :size="18" /></button>
    </div>
    <div class="flex items-center justify-between">
      <ACheckbox v-model="remember" label="Beni Hatırla" />
      <NuxtLink to="/auth/reset-password" class="text-sm text-[#1a3a8f] hover:underline">Şifremi Unuttum</NuxtLink>
    </div>
    <AButton type="submit" block size="lg" :loading="auth.isLoading">Giriş Yap</AButton>
    <p class="text-center text-sm text-gray-600">Hesabın yok mu? <NuxtLink to="/auth/register" class="font-semibold text-[#1a3a8f]">Kayıt Ol</NuxtLink></p>
  </form>
</template>
