import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { i18n } from '@/trads'

export const useNavStore = defineStore('nav', () => {
  const activeMenu = ref(false)
  const pageSlug = ref('')

  const toggleMenu = (): void => {
    activeMenu.value = !activeMenu.value
  }

  const pageName = computed((): string => {
    const menu: Array<{ slug: string, path: string, label: string }> = i18n.global.tm('nav.menu')
    const item = menu.find((item) => item.slug === pageSlug.value)
    return item?.label || ''
  })

  return { pageSlug, pageName, activeMenu, toggleMenu }
})
