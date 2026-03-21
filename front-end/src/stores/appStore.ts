import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarOpen = ref(true)
  const activeSection = ref('')

  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value
  }

  function setActiveSection(id: string) {
    activeSection.value = id
  }

  return { sidebarOpen, activeSection, toggleSidebar, setActiveSection }
})
