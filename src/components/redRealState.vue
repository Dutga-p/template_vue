<template>
  <div class="min-h-screen bg-gray-50" :style="cssVars">
    <!-- Header Section -->
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <img v-if="company.logo" :src="company.logo" :alt="company.name" class="h-12 w-auto object-contain" />
            <h1 class="text-2xl font-bold text-gray-900">{{ company.name }}</h1>
          </div>
          <button @click="showFilters = !showFilters" class="lg:hidden btn-primary">
            Filtros
          </button>
        </div>
      </div>
    </header>

    <!-- Hero Banner -->
    <div v-if="company.bannerImage" class="relative h-64 md:h-96 overflow-hidden">
      <img :src="company.bannerImage" :alt="company.name" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white">
          <p class="text-lg md:text-xl max-w-3xl">{{ company.mission }}</p>
        </div>
      </div>
    </div>

    <!-- Company Info Bar -->
    <div class="bg-white border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex flex-wrap gap-6 text-sm text-gray-600">
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{{ company.location }}</span>
          </div>
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>{{ company.phone }}</span>
          </div>
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{{ company.email }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Filters Sidebar -->
        <aside :class="['lg:w-80 flex-shrink-0', showFilters ? 'block' : 'hidden lg:block']">
          <div class="bg-white rounded-lg shadow-sm p-6 sticky top-24">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-lg font-semibold">Filtros</h2>
              <button @click="resetFilters" class="text-sm text-primary hover:underline">
                Limpiar
              </button>
            </div>

            <!-- Property Type -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
              <select v-model="filters.type" class="input-field">
                <option value="all">Todos</option>
                <option value="sale">Venta</option>
                <option value="rent">Arriendo</option>
                <option value="administration">Administración</option>
              </select>
            </div>

            <!-- Price Range -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Precio</label>
              <div class="grid grid-cols-2 gap-2">
                <input v-model.number="filters.minPrice" type="number" placeholder="Mín" class="input-field" />
                <input v-model.number="filters.maxPrice" type="number" placeholder="Máx" class="input-field" />
              </div>
            </div>

            <!-- Rooms -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Habitaciones</label>
              <div class="flex gap-2">
                <button v-for="n in [1, 2, 3, 4, 5]" :key="n" @click="filters.rooms = n" 
                  :class="['px-4 py-2 rounded-lg border transition-colors', filters.rooms === n ? 'bg-primary text-white border-primary' : 'border-gray-300 hover:border-primary']">
                  {{ n }}+
                </button>
              </div>
            </div>

            <!-- Bathrooms -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Baños</label>
              <div class="flex gap-2">
                <button v-for="n in [1, 2, 3, 4]" :key="n" @click="filters.bathrooms = n"
                  :class="['px-4 py-2 rounded-lg border transition-colors', filters.bathrooms === n ? 'bg-primary text-white border-primary' : 'border-gray-300 hover:border-primary']">
                  {{ n }}+
                </button>
              </div>
            </div>

            <!-- Amenities -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Características</label>
              <div class="space-y-2">
                <label class="flex items-center">
                  <input v-model="filters.hasPool" type="checkbox" class="rounded text-primary focus:ring-primary" />
                  <span class="ml-2 text-sm">Piscina</span>
                </label>
                <label class="flex items-center">
                  <input v-model="filters.hasElevator" type="checkbox" class="rounded text-primary focus:ring-primary" />
                  <span class="ml-2 text-sm">Ascensor</span>
                </label>
                <label class="flex items-center">
                  <input v-model="filters.hasSauna" type="checkbox" class="rounded text-primary focus:ring-primary" />
                  <span class="ml-2 text-sm">Sauna Turco</span>
                </label>
                <label class="flex items-center">
                  <input v-model="filters.hasWineCellar" type="checkbox" class="rounded text-primary focus:ring-primary" />
                  <span class="ml-2 text-sm">Bodega de Vinos</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        <!-- Properties Grid -->
        <main class="flex-1">
          <!-- Search Bar -->
          <div class="mb-6">
            <input v-model="searchQuery" type="text" placeholder="Buscar por título, ubicación..." 
              class="w-full input-field text-lg" />
          </div>

          <!-- Results Count -->
          <div class="mb-4 flex items-center justify-between">
            <p class="text-gray-600">
              Mostrando {{ paginatedProperties.length }} de {{ filteredProperties.length }} propiedades
            </p>
            <select v-model="itemsPerPage" class="input-field w-auto">
              <option :value="12">12 por página</option>
              <option :value="24">24 por página</option>
              <option :value="48">48 por página</option>
            </select>
          </div>

          <!-- Loading State -->
          <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <div v-for="i in 6" :key="i" class="animate-pulse">
              <div class="bg-gray-200 h-64 rounded-t-lg"></div>
              <div class="bg-white p-4 rounded-b-lg">
                <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div class="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </div>

          <!-- Properties Grid -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <article v-for="property in paginatedProperties" :key="property.id" 
              @click="openPropertyDetail(property)"
              class="bg-white rounded-lg shadow-sm hover:shadow-xl transition-shadow cursor-pointer overflow-hidden group">
              
              <!-- Property Image -->
              <div class="relative h-64 overflow-hidden">
                <img :src="property.photos[0]" :alt="property.title" 
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                  loading="lazy" />
                <div class="absolute top-3 left-3">
                  <span class="px-3 py-1 rounded-full text-xs font-semibold text-white bg-primary">
                    {{ property.type === 'sale' ? 'Venta' : property.type === 'rent' ? 'Arriendo' : 'Administración' }}
                  </span>
                </div>
              </div>

              <!-- Property Info -->
              <div class="p-5">
                <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {{ property.title }}
                </h3>
                
                <p class="text-gray-600 text-sm mb-3 flex items-center gap-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {{ property.location }}
                </p>

                <!-- Price -->
                <p class="text-2xl font-bold text-primary mb-4">
                  ${{ formatPrice(property.price) }}
                  <span v-if="property.administration" class="text-sm font-normal text-gray-600">
                    + ${{ formatPrice(property.administration) }} adm.
                  </span>
                </p>

                <!-- Features -->
                <div class="flex gap-4 text-sm text-gray-600 border-t pt-3">
                  <div class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    {{ property.rooms }} hab.
                  </div>
                  <div class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                    </svg>
                    {{ property.bathrooms }} baños
                  </div>
                  <div class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                    {{ property.builtArea }}m²
                  </div>
                </div>

                <!-- Agent Info -->
                <div class="flex items-center gap-3 mt-4 pt-4 border-t">
                  <img :src="property.agent.photo" :alt="property.agent.name" 
                    class="w-10 h-10 rounded-full object-cover" />
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">{{ property.agent.name }}</p>
                    <p class="text-xs text-gray-500 truncate">{{ property.agent.position }}</p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <!-- Pagination -->
          <div v-if="totalPages > 1" class="mt-8 flex justify-center gap-2">
            <button @click="currentPage = Math.max(1, currentPage - 1)" 
              :disabled="currentPage === 1"
              class="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50">
              Anterior
            </button>
            
            <button v-for="page in visiblePages" :key="page" @click="currentPage = page"
              :class="['px-4 py-2 rounded-lg border transition-colors', currentPage === page ? 'bg-primary text-white border-primary' : 'border-gray-300 hover:bg-gray-50']">
              {{ page }}
            </button>

            <button @click="currentPage = Math.min(totalPages, currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50">
              Siguiente
            </button>
          </div>
        </main>
      </div>
    </div>

    <!-- Property Detail Modal -->
    <div v-if="selectedProperty" @click="closePropertyDetail" 
      class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div @click.stop class="bg-white rounded-lg max-w-5xl w-full my-8 max-h-[90vh] overflow-y-auto">
        <!-- Image Gallery -->
        <div class="relative h-96">
          <img :src="selectedProperty.photos[currentImageIndex]" :alt="selectedProperty.title" 
            class="w-full h-full object-cover" />
          
          <button @click="previousImage" 
            class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full hover:bg-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button @click="nextImage"
            class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full hover:bg-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button @click="closePropertyDetail"
            class="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {{ currentImageIndex + 1 }} / {{ selectedProperty.photos.length }}
          </div>
        </div>

        <!-- Property Details -->
        <div class="p-8">
          <div class="flex items-start justify-between mb-6">
            <div>
              <h2 class="text-3xl font-bold text-gray-900 mb-2">{{ selectedProperty.title }}</h2>
              <p class="text-gray-600 flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {{ selectedProperty.location }}
              </p>
            </div>
            <div class="text-right">
              <p class="text-3xl font-bold text-primary">
                ${{ formatPrice(selectedProperty.price) }}
              </p>
              <p v-if="selectedProperty.administration" class="text-gray-600">
                + ${{ formatPrice(selectedProperty.administration) }} adm.
              </p>
            </div>
          </div>

          <!-- Key Features -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-6 bg-gray-50 rounded-lg">
            <div class="text-center">
              <p class="text-2xl font-bold text-primary">{{ selectedProperty.rooms }}</p>
              <p class="text-sm text-gray-600">Habitaciones</p>
            </div>
            <div class="text-center">
              <p class="text-2xl font-bold text-primary">{{ selectedProperty.bathrooms }}</p>
              <p class="text-sm text-gray-600">Baños</p>
            </div>
            <div class="text-center">
              <p class="text-2xl font-bold text-primary">{{ selectedProperty.parking }}</p>
              <p class="text-sm text-gray-600">Parqueaderos</p>
            </div>
            <div class="text-center">
              <p class="text-2xl font-bold text-primary">{{ selectedProperty.builtArea }}m²</p>
              <p class="text-sm text-gray-600">Área Construida</p>
            </div>
          </div>

          <!-- Additional Info -->
          <div class="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 class="font-semibold text-lg mb-3">Características</h3>
              <ul class="space-y-2">
                <li class="flex items-center gap-2 text-gray-700">
                  <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  Bodega de Vinos
                </li>
              </ul>
            </div>

            <!-- Agent Contact -->
            <div>
              <h3 class="font-semibold text-lg mb-3">Contacto del Agente</h3>
              <div class="bg-gray-50 p-4 rounded-lg">
                <div class="flex items-center gap-4 mb-4">
                  <img :src="selectedProperty.agent.photo" :alt="selectedProperty.agent.name" 
                    class="w-16 h-16 rounded-full object-cover" />
                  <div>
                    <p class="font-semibold text-gray-900">{{ selectedProperty.agent.name }}</p>
                    <p class="text-sm text-gray-600">{{ selectedProperty.agent.position }}</p>
                  </div>
                </div>
                <a :href="`mailto:${selectedProperty.agent.email}`" 
                  class="block w-full text-center px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity">
                  Contactar por Email
                </a>
              </div>
            </div>
          </div>

          <!-- Thumbnail Gallery -->
          <div class="grid grid-cols-6 gap-2">
            <button v-for="(photo, index) in selectedProperty.photos" :key="index"
              @click="currentImageIndex = index"
              :class="['h-20 rounded-lg overflow-hidden border-2 transition-all', currentImageIndex === index ? 'border-primary' : 'border-transparent hover:border-gray-300']">
              <img :src="photo" :alt="`Photo ${index + 1}`" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// Company Data
const company = ref({
  name: 'Inmobiliaria Premium',
  logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
  bannerImage: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200',
  primaryColor: '#2563eb',
  secondaryColor: '#1e40af',
  mission: 'Conectamos personas con sus hogares ideales a través de un servicio excepcional y tecnología de vanguardia',
  vision: 'Ser la inmobiliaria líder en innovación y satisfacción del cliente',
  location: 'Cali, Valle del Cauca, Colombia',
  phone: '+57 300 123 4567',
  email: 'contacto@inmobiliaria.com'
})

// Generate Mock Properties (200-300)
const generateProperties = () => {
  const types = ['sale', 'rent', 'administration']
  const locations = ['El Peñón', 'Ciudad Jardín', 'San Fernando', 'Granada', 'Santa Mónica', 'Norte', 'Sur']
  const properties = []

  for (let i = 1; i <= 250; i++) {
    properties.push({
      id: i,
      title: `Apartamento Moderno en ${locations[Math.floor(Math.random() * locations.length)]} - Ref ${i}`,
      type: types[Math.floor(Math.random() * types.length)],
      location: `${locations[Math.floor(Math.random() * locations.length)]}, Cali`,
      price: Math.floor(Math.random() * 900000000) + 100000000,
      administration: Math.random() > 0.5 ? Math.floor(Math.random() * 500000) + 200000 : null,
      rooms: Math.floor(Math.random() * 4) + 1,
      bathrooms: Math.floor(Math.random() * 3) + 1,
      parking: Math.floor(Math.random() * 3) + 1,
      totalArea: Math.floor(Math.random() * 200) + 50,
      builtArea: Math.floor(Math.random() * 150) + 40,
      floors: Math.floor(Math.random() * 20) + 1,
      hasPool: Math.random() > 0.7,
      hasElevator: Math.random() > 0.6,
      hasInternet: Math.random() > 0.3,
      hasSauna: Math.random() > 0.8,
      hasWineCellar: Math.random() > 0.9,
      photos: [
        `https://images.unsplash.com/photo-${1560000000000 + i}?w=800&h=600`,
        `https://images.unsplash.com/photo-${1560100000000 + i}?w=800&h=600`,
        `https://images.unsplash.com/photo-${1560200000000 + i}?w=800&h=600`,
        `https://images.unsplash.com/photo-${1560300000000 + i}?w=800&h=600`
      ],
      agent: {
        name: `Agente ${Math.floor(Math.random() * 20) + 1}`,
        position: 'Asesor Inmobiliario Senior',
        email: `agente${Math.floor(Math.random() * 20) + 1}@inmobiliaria.com`,
        photo: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`
      }
    })
  }

  return properties
}

const properties = ref(generateProperties())
const loading = ref(false)
const showFilters = ref(false)
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = ref(12)
const selectedProperty = ref(null)
const currentImageIndex = ref(0)

// Filters
const filters = ref({
  type: 'all',
  minPrice: 0,
  maxPrice: Infinity,
  rooms: null,
  bathrooms: null,
  hasPool: false,
  hasElevator: false,
  hasSauna: false,
  hasWineCellar: false
})

// CSS Variables for Dynamic Theming
const cssVars = computed(() => ({
  '--color-primary': company.value.primaryColor,
  '--color-secondary': company.value.secondaryColor
}))

// Filtered Properties
const filteredProperties = computed(() => {
  return properties.value.filter(prop => {
    // Search query
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      if (!prop.title.toLowerCase().includes(query) && 
          !prop.location.toLowerCase().includes(query)) {
        return false
      }
    }

    // Type filter
    if (filters.value.type !== 'all' && prop.type !== filters.value.type) {
      return false
    }

    // Price range
    if (prop.price < filters.value.minPrice || 
        (filters.value.maxPrice !== Infinity && prop.price > filters.value.maxPrice)) {
      return false
    }

    // Rooms
    if (filters.value.rooms && prop.rooms < filters.value.rooms) {
      return false
    }

    // Bathrooms
    if (filters.value.bathrooms && prop.bathrooms < filters.value.bathrooms) {
      return false
    }

    // Amenities
    if (filters.value.hasPool && !prop.hasPool) return false
    if (filters.value.hasElevator && !prop.hasElevator) return false
    if (filters.value.hasSauna && !prop.hasSauna) return false
    if (filters.value.hasWineCellar && !prop.hasWineCellar) return false

    return true
  })
})

// Paginated Properties
const paginatedProperties = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  return filteredProperties.value.slice(start, start + itemsPerPage.value)
})

// Total Pages
const totalPages = computed(() => {
  return Math.ceil(filteredProperties.value.length / itemsPerPage.value)
})

// Visible Pages for Pagination
const visiblePages = computed(() => {
  const pages = []
  const total = totalPages.value
  const current = currentPage.value
  
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) pages.push(i)
      pages.push('...', total)
    } else if (current >= total - 3) {
      pages.push(1, '...')
      for (let i = total - 4; i <= total; i++) pages.push(i)
    } else {
      pages.push(1, '...')
      for (let i = current - 1; i <= current + 1; i++) pages.push(i)
      pages.push('...', total)
    }
  }
  
  return pages.filter(p => p !== '...' || pages.indexOf(p) === pages.lastIndexOf(p))
})

// Methods
const formatPrice = (price) => {
  return new Intl.NumberFormat('es-CO').format(price)
}

const resetFilters = () => {
  filters.value = {
    type: 'all',
    minPrice: 0,
    maxPrice: Infinity,
    rooms: null,
    bathrooms: null,
    hasPool: false,
    hasElevator: false,
    hasSauna: false,
    hasWineCellar: false
  }
  searchQuery.value = ''
  currentPage.value = 1
}

const openPropertyDetail = (property) => {
  selectedProperty.value = property
  currentImageIndex.value = 0
  document.body.style.overflow = 'hidden'
}

const closePropertyDetail = () => {
  selectedProperty.value = null
  document.body.style.overflow = 'auto'
}

const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % selectedProperty.value.photos.length
}

const previousImage = () => {
  currentImageIndex.value = (currentImageIndex.value - 1 + selectedProperty.value.photos.length) % selectedProperty.value.photos.length
}

// Apply theme on mount
onMounted(() => {
  document.documentElement.style.setProperty('--color-primary', company.value.primaryColor)
  document.documentElement.style.setProperty('--color-secondary', company.value.secondaryColor)
})
</script>

<style scoped>
@reference "tailwindcss";

.btn-primary {
  @apply px-6 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:opacity-90 transition-opacity;
}

.input-field {
  @apply w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent;
}

.bg-primary {
  background-color: var(--color-primary);
}

.text-primary {
  color: var(--color-primary);
}

.border-primary {
  border-color: var(--color-primary);
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>