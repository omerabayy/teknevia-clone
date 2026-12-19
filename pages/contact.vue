<script setup lang="ts">
useSeoMeta({ title: 'İletişim – Teknevia', description: 'Bize ulaşın.' })
const form = reactive({ name: '', email: '', subject: '', message: '' })
const { errors, validate, reset } = useFormValidation<typeof form>({
  name: { required: true, label: 'Ad soyad' },
  email: { required: true, email: true, label: 'E-posta' },
  subject: { required: true, label: 'Konu' },
  message: { required: true, minLength: 10, label: 'Mesaj' },
})
const sent = ref(false)
function submit() {
  if (!validate(form)) return
  sent.value = true
  Object.assign(form, { name: '', email: '', subject: '', message: '' })
  reset()
}
</script>

<template>
  <div class="container-page py-10">
    <MBreadcrumb :items="[{ label: 'İletişim' }]" />
    <h1 class="mb-6 text-3xl font-bold text-[#0d1b6e]">İletişim</h1>
    <div class="grid gap-8 lg:grid-cols-[1fr_340px]">
      <form class="space-y-4 rounded-xl bg-white p-6 shadow-card" novalidate @submit.prevent="submit">
        <p v-if="sent" class="rounded-lg bg-green-50 p-3 text-sm text-green-700">Mesajınız alındı, en kısa sürede dönüş yapacağız.</p>
        <AInput v-model="form.name" label="Ad Soyad" required :error="errors.name" />
        <AInput v-model="form.email" type="email" label="E-posta" required :error="errors.email" />
        <AInput v-model="form.subject" label="Konu" required :error="errors.subject" />
        <ATextarea v-model="form.message" label="Mesaj" required :maxlength="1000" :error="errors.message" />
        <AButton type="submit" size="lg">Gönder</AButton>
      </form>
      <aside class="space-y-4 rounded-xl bg-white p-6 shadow-card">
        <h2 class="font-bold">Ofisimiz</h2>
        <p class="flex gap-2 text-sm"><AIcon name="map-pin" :size="18" /> Levazım Mah. Örnek Sok. No:1, Beşiktaş / İstanbul</p>
        <p class="flex gap-2 text-sm"><AIcon name="phone" :size="18" /> 0850 000 00 00</p>
        <p class="flex gap-2 text-sm"><AIcon name="mail" :size="18" /> destek@teknevia-klon.dev</p>
        <p class="text-xs text-gray-500">Hafta içi 09:00 – 18:00</p>
      </aside>
    </div>
  </div>
</template>
