import { ref, computed, watch } from 'vue'

export function useCompanyTheme() {
  const primaryColor = ref('#000000')
  const secondaryColor = ref('#666666')
  
  const applyTheme = (primary, secondary) => {
    primaryColor.value = primary
    secondaryColor.value = secondary
    
    // Apply CSS variables for dynamic theming
    document.documentElement.style.setProperty('--color-primary', primary)
    document.documentElement.style.setProperty('--color-secondary', secondary)
    
    // Generate lighter/darker variants
    document.documentElement.style.setProperty('--color-primary-light', lightenColor(primary, 20))
    document.documentElement.style.setProperty('--color-primary-dark', darkenColor(primary, 20))
  }
  
  return { primaryColor, secondaryColor, applyTheme }
}