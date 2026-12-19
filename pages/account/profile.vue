<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: ['auth'], ssr: false })
useSeoMeta({ title: 'Profilim – Teknevia', robots: 'noindex' })
const auth = useAuthStore()
const ui = useUiStore()
const form = reactive({ name: auth.currentUser?.displayName ?? '', email: auth.currentUser?.email ?? '', phone: auth.currentUser?.phone ?? '' })
const { errors, validate } = useFormValidation<typeof form>({ name: { required: true, minLength: 3, label: 'Ad soyad' }, email: { required: true, email: true, label: 'E-posta' }, phone: { phone: true, label: 'Telefon' } })
function save() {
  if (!validate(form) || !auth.currentUser) return
  auth.setUser({ ...auth.currentUser, displayName: form.name, email: form.email, phone: form.phone || undefined })
  ui.showToast('Profil bilgileriniz güncellendi', 'success')
}
</script>

<template>
  <div class="rounded-xl bg-white p-6 shadow-card">
    <h1 class="mb-6 text-2xl font-bold text-[#0d1b6e]">Profilim</h1>
    <div class="mb-6 flex items-center gap-4">
      <AAvatar :src="auth.currentUser?.photoURL" :alt="form.name" size="xl" />
      <div><p class="font-semibold">{{ form.name }}</p><p class="text-sm text-gray-500">Profil fotoğrafı Firebase hesabınızdan alınır.</p></div>
    </div>
    <form class="grid max-w-xl gap-4" novalidate @submit.prevent="save">
      <AInput v-model="form.name" label="Ad Soyad" required :error="errors.name" />
      <AInput v-model="form.email" type="email" label="E-posta" required :error="errors.email" />
      <AInput v-model="form.phone" type="tel" label="Telefon" placeholder="05xx xxx xx xx" :error="errors.phone" />
      <AButton type="submit" class="w-fit">Kaydet</AButton>
    </form>
  </div>
</template>
