export interface FieldRules { required?: boolean; email?: boolean; minLength?: number; phone?: boolean; match?: () => string; label?: string }

export function useFormValidation<T extends Record<string, string>>(rules: Record<keyof T & string, FieldRules>) {
  const errors = ref<Record<string, string>>({})

  function checkField(name: string, value: string): string {
    const r = rules[name as keyof T & string]
    if (!r) return ''
    const v = (value ?? '').trim()
    if (r.required && !v) return `${r.label ?? 'Bu alan'} zorunludur.`
    if (!v) return ''
    if (r.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Geçerli bir e-posta adresi girin.'
    if (r.minLength && v.length < r.minLength) return `En az ${r.minLength} karakter olmalıdır.`
    if (r.phone && !/^(\+90|0)?\s?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/.test(v)) return 'Geçerli bir telefon numarası girin (05xx xxx xx xx).'
    if (r.match && v !== r.match()) return 'Değerler eşleşmiyor.'
    return ''
  }

  function validate(form: T): boolean {
    const next: Record<string, string> = {}
    for (const key of Object.keys(rules)) {
      const msg = checkField(key, form[key] ?? '')
      if (msg) next[key] = msg
    }
    errors.value = next
    return Object.keys(next).length === 0
  }

  const isValid = computed(() => Object.keys(errors.value).length === 0)
  const reset = () => { errors.value = {} }

  return { errors, validate, isValid, reset }
}
