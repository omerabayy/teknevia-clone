<script setup lang="ts">
import type { Address } from '~/types'
definePageMeta({ layout: 'account', middleware: ['auth'], ssr: false })
useSeoMeta({ title: 'Adreslerim – Teknevia', robots: 'noindex' })
const auth = useAuthStore()
const ui = useUiStore()
const uid = auth.currentUser?.uid ?? 'guest'
const list = ref<Address[]>(loadAddresses(uid))
const form = reactive({ title: '', fullName: '', phone: '', city: '', district: '', fullAddress: '' })
const { errors, validate, reset } = useFormValidation<typeof form>({
  title: { required: true, label: 'Başlık' }, fullName: { required: true, label: 'Ad soyad' }, phone: { required: true, phone: true, label: 'Telefon' },
  city: { required: true, label: 'İl' }, district: { required: true, label: 'İlçe' }, fullAddress: { required: true, minLength: 10, label: 'Açık adres' },
})
const persist = () => saveAddresses(uid, list.value)
function add() {
  if (!validate(form)) return
  list.value = [...list.value, { ...form, id: `adr-${Date.now()}`, userId: uid, isDefault: list.value.length === 0 }]
  persist()
  Object.assign(form, { title: '', fullName: '', phone: '', city: '', district: '', fullAddress: '' })
  reset()
  ui.isAddressModalOpen = false
  ui.showToast('Adres eklendi', 'success')
}
function makeDefault(id: string) { list.value = list.value.map((a) => ({ ...a, isDefault: a.id === id })); persist() }
function remove(id: string) { list.value = list.value.filter((a) => a.id !== id); persist() }
</script>

<template>
  <div>
    <div class="mb-6 flex items-center justify-between">
      <h1 class="text-2xl font-bold text-[#0d1b6e]">Adreslerim</h1>
      <AButton @click="ui.isAddressModalOpen = true"><AIcon name="plus" :size="16" /> Yeni Adres Ekle</AButton>
    </div>
    <p v-if="!list.length" class="rounded-xl bg-white p-10 text-center text-gray-500 shadow-card">Kayıtlı adresiniz yok.</p>
    <div class="grid gap-4 md:grid-cols-2">
      <div v-for="a in list" :key="a.id" :class="['rounded-xl bg-white p-5 shadow-card', a.isDefault ? 'ring-2 ring-[#3b82f6]' : '']">
        <div class="flex items-center gap-2"><p class="font-semibold">{{ a.title }}</p><ABadge v-if="a.isDefault" text="Varsayılan" /></div>
        <p class="mt-1 text-sm">{{ a.fullName }} · {{ a.phone }}</p>
        <p class="text-sm text-gray-500">{{ a.fullAddress }}, {{ a.district }}/{{ a.city }}</p>
        <div class="mt-3 flex gap-2">
          <AButton v-if="!a.isDefault" size="sm" variant="outline" @click="makeDefault(a.id)">Varsayılan Yap</AButton>
          <AButton size="sm" variant="ghost" @click="remove(a.id)"><AIcon name="trash" :size="14" /> Sil</AButton>
        </div>
      </div>
    </div>
    <div v-if="ui.isAddressModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" @click.self="ui.isAddressModalOpen = false">
      <form class="grid w-full max-w-lg gap-3 rounded-xl bg-white p-6" novalidate @submit.prevent="add">
        <div class="flex items-center justify-between"><h2 class="text-lg font-bold">Yeni Adres</h2><button type="button" aria-label="Kapat" @click="ui.isAddressModalOpen = false"><AIcon name="close" /></button></div>
        <AInput v-model="form.title" label="Başlık" required :error="errors.title" />
        <AInput v-model="form.fullName" label="Ad Soyad" required :error="errors.fullName" />
        <AInput v-model="form.phone" label="Telefon" required :error="errors.phone" />
        <div class="grid grid-cols-2 gap-3"><AInput v-model="form.city" label="İl" required :error="errors.city" /><AInput v-model="form.district" label="İlçe" required :error="errors.district" /></div>
        <ATextarea v-model="form.fullAddress" label="Açık adres" :rows="3" required :error="errors.fullAddress" />
        <AButton type="submit" block>Kaydet</AButton>
      </form>
    </div>
  </div>
</template>
