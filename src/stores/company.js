import { defineStore } from 'pinia'

export const useCompanyStore = defineStore('company', {
  state: () => ({
    companyData: null,
    properties: [],
    currentPage: 1,
    itemsPerPage: 12,
    filters: {
      type: 'all', // sale, rent, administration
      minPrice: 0,
      maxPrice: Infinity,
      rooms: null,
      bathrooms: null,
      hasPool: false,
      hasElevator: false,
      // ... more filters
    }
  }),
  
  getters: {
    filteredProperties: (state) => {
      // Apply all filters
      return state.properties.filter(prop => {
        // Filter logic
      })
    },
    
    paginatedProperties: (state) => {
      const start = (state.currentPage - 1) * state.itemsPerPage
      return state.filteredProperties.slice(start, start + state.itemsPerPage)
    }
  },
  
  actions: {
    async fetchCompanyData(companyId) {
      // API call
    }
  }
})