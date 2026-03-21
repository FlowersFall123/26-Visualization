import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarOpen = ref(false)
  const activeSection = ref('')

  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value
  }

  function setSidebarOpen(open: boolean) {
    sidebarOpen.value = open
  }

  function setActiveSection(id: string) {
    activeSection.value = id
  }

  return { sidebarOpen, activeSection, toggleSidebar, setSidebarOpen, setActiveSection }
})
