<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50" :style="cssVars">
    <!-- Modern Header with Glass Effect -->
    <header class="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200/50 shadow-sm">
      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo & Brand -->
          <div class="flex items-center gap-4">
            <div class="relative">
              <img v-if="company.logo" :src="company.logo" :alt="company.name" 
                class="h-14 w-auto object-contain drop-shadow-lg" />
              <div class="absolute -inset-2 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur-xl -z-10"></div>
            </div>
            <div class="hidden md:block">
              <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                {{ company.name }}
              </h1>
              <p class="text-xs text-gray-500 font-medium">Tu hogar ideal te espera</p>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="flex items-center gap-3">
            <button @click="showFilters = !showFilters" 
              class="lg:hidden px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <span class="flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                Filtros
              </span>
            </button>
            <div class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 text-primary font-semibold">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              {{ filteredProperties.length }} Propiedades
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Hero Section with Parallax Effect -->
    <div v-if="company.bannerImage" class="relative h-[500px] overflow-hidden">
      <div class="absolute inset-0">
        <img :src="company.bannerImage" :alt="company.name" 
          class="w-full h-full object-cover scale-110 animate-slow-zoom" />
        <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70"></div>
      </div>
      
      <div class="relative h-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div class="max-w-3xl animate-fade-in-up">
          <h2 class="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl leading-tight">
            Encuentra tu hogar<br/>
            <span class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              perfecto
            </span>
          </h2>
          <p class="text-xl text-white/90 mb-8 drop-shadow-lg">{{ company.mission }}</p>
          
          <!-- Quick Search -->
          <div class="flex flex-col sm:flex-row gap-3">
            <div class="flex-1 relative">
              <input v-model="searchQuery" type="text" placeholder="Buscar por ubicación, características..." 
                class="w-full px-6 py-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-white/50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-primary/30 focus:border-primary transition-all shadow-2xl text-lg" />
              <svg class="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button class="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-2xl hover:shadow-primary/50 transition-all hover:scale-105 whitespace-nowrap">
              Buscar Propiedades
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Company Info Ribbon -->
    <div class="bg-white/80 backdrop-blur-sm border-y border-gray-200/50">
      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex flex-col lg:flex-row items-center justify-between gap-6">
          <!-- Contact Info -->
          <div class="flex flex-wrap justify-center lg:justify-start gap-8 text-sm">
            <div class="flex items-center gap-3 group cursor-pointer">
              <div class="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary group-hover:scale-110 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </div>
              <span class="font-medium text-gray-700">{{ company.location }}</span>
            </div>
            <div class="flex items-center gap-3 group cursor-pointer">
              <div class="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary group-hover:scale-110 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span class="font-medium text-gray-700">{{ company.phone }}</span>
            </div>
            <div class="flex items-center gap-3 group cursor-pointer">
              <div class="p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary group-hover:scale-110 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span class="font-medium text-gray-700">{{ company.email }}</span>
            </div>
          </div>

          <!-- Social Media Links -->
          <div class="flex items-center gap-3">
            <span class="text-sm font-semibold text-gray-600 mr-2">Síguenos:</span>
            <a v-if="company.socialMedia.facebook" :href="company.socialMedia.facebook" target="_blank" 
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a v-if="company.socialMedia.instagram" :href="company.socialMedia.instagram" target="_blank"
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 text-white flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a v-if="company.socialMedia.twitter" :href="company.socialMedia.twitter" target="_blank"
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 text-white flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a v-if="company.socialMedia.linkedin" :href="company.socialMedia.linkedin" target="_blank"
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a v-if="company.socialMedia.youtube" :href="company.socialMedia.youtube" target="_blank"
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-700 text-white flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a v-if="company.socialMedia.tiktok" :href="company.socialMedia.tiktok" target="_blank"
              class="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-900 to-black text-white flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Real Estate Network Credibility Section -->
    <div class="bg-gradient-to-br from-gray-50 via-white to-gray-50 border-y border-gray-200/50 py-16">
      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 mb-4">
            <svg class="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span class="text-primary font-bold">Empresa Verificada y Certificada</span>
          </div>
          <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Confianza y Experiencia
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            {{ company.yearsInBusiness }} años conectando personas con sus hogares ideales
          </p>
        </div>

        <!-- Statistics Grid -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div class="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <div class="text-5xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              {{ company.yearsInBusiness }}+
            </div>
            <p class="text-gray-600 font-semibold">Años de Experiencia</p>
          </div>
          <div class="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <div class="text-5xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              {{ company.totalProperties }}+
            </div>
            <p class="text-gray-600 font-semibold">Propiedades Gestionadas</p>
          </div>
          <div class="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <div class="text-5xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              {{ company.successfulTransactions.toLocaleString() }}+
            </div>
            <p class="text-gray-600 font-semibold">Transacciones Exitosas</p>
          </div>
          <div class="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <div class="flex items-center justify-center gap-2 mb-2">
              <span class="text-5xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {{ company.customerRating }}
              </span>
              <svg class="w-12 h-12 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <p class="text-gray-600 font-semibold">Calificación Promedio</p>
          </div>
        </div>

        <!-- Certifications & Awards -->
        <div class="grid md:grid-cols-2 gap-8 mb-16">
          <!-- Certifications -->
          <div class="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
            <h3 class="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
              <span class="text-3xl">🏆</span>
              Certificaciones Profesionales
            </h3>
            <div class="space-y-4">
              <div v-for="cert in company.certifications" :key="cert.name" 
                class="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-primary/5 to-secondary/5 border-2 border-primary/20">
                <div class="text-4xl">{{ cert.icon }}</div>
                <div class="flex-1">
                  <p class="font-bold text-gray-900">{{ cert.name }}</p>
                  <p class="text-sm text-gray-600">Certificado desde {{ cert.year }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Awards -->
          <div class="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
            <h3 class="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
              <span class="text-3xl">🥇</span>
              Premios y Reconocimientos
            </h3>
            <div class="space-y-4">
              <div v-for="award in company.awards" :key="award.name" 
                class="p-4 rounded-2xl bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200">
                <p class="font-bold text-gray-900 mb-1">{{ award.name }}</p>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">{{ award.organization }}</span>
                  <span class="px-3 py-1 rounded-full bg-yellow-400 text-yellow-900 font-bold">{{ award.year }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Professional Memberships -->
        <div class="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 mb-16">
          <h3 class="text-2xl font-black text-gray-900 mb-6 text-center flex items-center justify-center gap-3">
            <span class="text-3xl">🤝</span>
            Miembros Activos de
          </h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div v-for="membership in company.memberships" :key="membership" 
              class="p-4 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200 text-center">
              <p class="text-sm font-semibold text-gray-700">{{ membership }}</p>
            </div>
          </div>
        </div>

        <!-- Customer Testimonials -->
        <div class="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
          <h3 class="text-3xl font-black text-gray-900 mb-8 text-center flex items-center justify-center gap-3">
            <span class="text-4xl">💬</span>
            Lo Que Dicen Nuestros Clientes
          </h3>
          
          <div class="grid md:grid-cols-2 gap-6">
            <div v-for="testimonial in company.testimonials" :key="testimonial.id" 
              class="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
              <div class="flex items-center gap-4 mb-4">
                <img :src="testimonial.photo" :alt="testimonial.name" 
                  class="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-lg" />
                <div class="flex-1">
                  <p class="font-bold text-gray-900">{{ testimonial.name }}</p>
                  <div class="flex items-center gap-1 mt-1">
                    <svg v-for="star in testimonial.rating" :key="star" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
              </div>
              <p class="text-gray-700 mb-3 italic">"{{ testimonial.comment }}"</p>
              <div class="flex items-center justify-between text-sm">
                <span class="text-primary font-semibold">{{ testimonial.propertyType }}</span>
                <span class="text-gray-500">{{ new Date(testimonial.date).toLocaleDateString('es-CO', { year: 'numeric', month: 'long' }) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Modern Filters Sidebar -->
        <aside :class="['lg:w-80 flex-shrink-0 transition-all duration-300', showFilters ? 'block' : 'hidden lg:block']">
          <div class="sticky top-28 space-y-4">
            <!-- Filter Card -->
            <div class="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div class="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-b border-gray-100">
                <div class="flex items-center justify-between">
                  <h2 class="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                    Filtros
                  </h2>
                  <button @click="resetFilters" class="text-sm font-semibold text-primary hover:text-secondary transition-colors px-3 py-1.5 rounded-lg hover:bg-primary/10">
                    Limpiar
                  </button>
                </div>
              </div>

              <div class="p-6 space-y-6">
                <!-- Property Type -->
                <div>
                  <label class="block text-sm font-bold text-gray-900 mb-3">Tipo de Propiedad</label>
                  <div class="grid grid-cols-3 gap-2">
                    <button @click="filters.type = 'all'" 
                      :class="['px-3 py-2.5 rounded-xl text-sm font-medium transition-all', filters.type === 'all' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']">
                      Todos
                    </button>
                    <button @click="filters.type = 'sale'"
                      :class="['px-3 py-2.5 rounded-xl text-sm font-medium transition-all', filters.type === 'sale' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']">
                      Venta
                    </button>
                    <button @click="filters.type = 'rent'"
                      :class="['px-3 py-2.5 rounded-xl text-sm font-medium transition-all', filters.type === 'rent' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']">
                      Renta
                    </button>
                  </div>
                </div>

                <!-- Price Range -->
                <div>
                  <label class="block text-sm font-bold text-gray-900 mb-3">Rango de Precio</label>
                  <div class="grid grid-cols-2 gap-3">
                    <div class="relative">
                      <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                      <input v-model.number="filters.minPrice" type="number" placeholder="Mínimo" 
                        class="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" />
                    </div>
                    <div class="relative">
                      <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                      <input v-model.number="filters.maxPrice" type="number" placeholder="Máximo" 
                        class="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all" />
                    </div>
                  </div>
                </div>

                <!-- Rooms -->
                <div>
                  <label class="block text-sm font-bold text-gray-900 mb-3">Habitaciones</label>
                  <div class="flex gap-2">
                    <button v-for="n in [1, 2, 3, 4, 5]" :key="n" @click="toggleFilter('rooms', n)"
                      :class="['flex-1 py-3 rounded-xl text-sm font-semibold transition-all', filters.rooms === n ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']">
                      {{ n }}+
                    </button>
                  </div>
                </div>

                <!-- Bathrooms -->
                <div>
                  <label class="block text-sm font-bold text-gray-900 mb-3">Baños</label>
                  <div class="flex gap-2">
                    <button v-for="n in [1, 2, 3, 4]" :key="n" @click="toggleFilter('bathrooms', n)"
                      :class="['flex-1 py-3 rounded-xl text-sm font-semibold transition-all', filters.bathrooms === n ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']">
                      {{ n }}+
                    </button>
                  </div>
                </div>

                <!-- Parking Spaces -->
                <div>
                  <label class="block text-sm font-bold text-gray-900 mb-3">Parqueaderos</label>
                  <div class="flex gap-2">
                    <button v-for="n in [1, 2, 3, 4]" :key="n" @click="toggleFilter('parking', n)"
                      :class="['flex-1 py-3 rounded-xl text-sm font-semibold transition-all', filters.parking === n ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200']">
                      {{ n }}+
                    </button>
                  </div>
                </div>

                <!-- Amenities with Icons -->
                <div>
                  <label class="block text-sm font-bold text-gray-900 mb-3">Características Premium</label>
                  <div class="space-y-2">
                    <label class="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer group transition-all">
                      <input v-model="filters.hasPool" type="checkbox" class="w-5 h-5 rounded-lg text-primary focus:ring-primary focus:ring-offset-0 border-2 border-gray-300" />
                      <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900">🏊 Piscina</span>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer group transition-all">
                      <input v-model="filters.hasElevator" type="checkbox" class="w-5 h-5 rounded-lg text-primary focus:ring-primary focus:ring-offset-0 border-2 border-gray-300" />
                      <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900">🛗 Ascensor</span>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer group transition-all">
                      <input v-model="filters.hasSauna" type="checkbox" class="w-5 h-5 rounded-lg text-primary focus:ring-primary focus:ring-offset-0 border-2 border-gray-300" />
                      <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900">🧖 Sauna Turco</span>
                    </label>
                    <label class="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer group transition-all">
                      <input v-model="filters.hasWineCellar" type="checkbox" class="w-5 h-5 rounded-lg text-primary focus:ring-primary focus:ring-offset-0 border-2 border-gray-300" />
                      <span class="text-sm font-medium text-gray-700 group-hover:text-gray-900">🍷 Bodega de Vinos</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <!-- Properties Grid -->
        <main class="flex-1 min-w-0">
          <!-- Results Header -->
          <div class="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-1">
                Propiedades Disponibles
              </h3>
              <p class="text-gray-600">
                Mostrando <span class="font-semibold text-primary">{{ paginatedProperties.length }}</span> de 
                <span class="font-semibold">{{ filteredProperties.length }}</span> resultados
              </p>
            </div>
            
            <div class="flex items-center gap-3">
              <select v-model.number="itemsPerPage" 
                class="px-4 py-2.5 rounded-xl border-2 border-gray-200 bg-white font-medium text-gray-700 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer">
                <option :value="12">12 por página</option>
                <option :value="24">24 por página</option>
                <option :value="48">48 por página</option>
              </select>
            </div>
          </div>

          <!-- Loading Skeleton -->
          <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
            <div v-for="i in 6" :key="i" class="animate-pulse">
              <div class="bg-gray-200 h-72 rounded-3xl"></div>
              <div class="mt-4 space-y-3">
                <div class="h-6 bg-gray-200 rounded-lg w-3/4"></div>
                <div class="h-4 bg-gray-200 rounded-lg w-1/2"></div>
              </div>
            </div>
          </div>

          <!-- Properties Grid with Modern Cards -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
            <article v-for="property in paginatedProperties" :key="property.id" 
              class="group cursor-pointer relative">
              
              <div class="relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <!-- Property Image -->
                <div class="relative h-72 overflow-hidden" @click="openPropertyDetail(property)">
                  <img :src="property.photos[0]" :alt="property.title" 
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    loading="lazy" />
                  
                  <!-- Gradient Overlay -->
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <!-- Top Badges Row -->
                  <div class="absolute top-4 left-4 right-4 flex items-start justify-between gap-2">
                    <div class="flex flex-wrap gap-2">
                      <!-- Type Badge -->
                      <span class="px-4 py-2 rounded-xl text-xs font-bold text-white backdrop-blur-md shadow-lg"
                        :class="property.type === 'sale' ? 'bg-emerald-500/90' : property.type === 'rent' ? 'bg-blue-500/90' : 'bg-purple-500/90'">
                        {{ property.type === 'sale' ? '🏠 Venta' : property.type === 'rent' ? '🔑 Arriendo' : '🏢 Administración' }}
                      </span>
                      
                      <!-- New Listing Badge -->
                      <span v-if="property.daysOnMarket <= 7" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-500/90 backdrop-blur-md shadow-lg animate-pulse">
                        ✨ Nuevo
                      </span>
                      
                      <!-- Availability Status -->
                      <span v-if="property.availabilityStatus === 'reserved'" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-orange-500/90 backdrop-blur-md shadow-lg">
                        ⏳ Reservado
                      </span>
                      <span v-if="property.availabilityStatus === 'pending'" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-yellow-500/90 backdrop-blur-md shadow-lg">
                        📋 Pendiente
                      </span>
                      
                      <!-- Virtual Tour Badge -->
                      <span v-if="property.hasVirtualTour" class="px-4 py-2 rounded-xl text-xs font-bold text-white bg-indigo-500/90 backdrop-blur-md shadow-lg">
                        🎥 Tour Virtual
                      </span>
                    </div>
                    
                    <!-- Action Buttons -->
                    <div class="flex gap-2">
                      <!-- Favorite Button -->
                      <button @click.stop="toggleFavorite(property.id)" 
                        class="w-10 h-10 rounded-xl backdrop-blur-md shadow-lg transition-all hover:scale-110"
                        :class="isFavorite(property.id) ? 'bg-red-500/90 text-white' : 'bg-white/90 text-gray-700 hover:bg-red-500/90 hover:text-white'">
                        <svg class="w-5 h-5 mx-auto" :fill="isFavorite(property.id) ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                      
                      <!-- Share Button -->
                      <button @click.stop="openShareModal(property.id)" 
                        class="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md shadow-lg text-gray-700 hover:bg-primary hover:text-white transition-all hover:scale-110">
                        <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <!-- Quick View Button -->
                  <div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <button class="px-6 py-3 rounded-xl bg-white text-primary font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                      Ver Detalles →
                    </button>
                  </div>
                </div>

                <!-- Property Info -->
                <div class="p-6" @click="openPropertyDetail(property)">
                  <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {{ property.title }}
                  </h3>
                  
                  <p class="text-gray-600 text-sm mb-4 flex items-center gap-2">
                    <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {{ property.location }}
                  </p>

                  <!-- Price -->
                  <div class="mb-4">
                    <p class="text-3xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      ${{ formatPrice(property.price) }}
                    </p>
                    <div class="flex items-center justify-between mt-1">
                      <p class="text-sm text-gray-500 font-medium">
                        ${{ formatPrice(property.pricePerSqm) }}/m²
                      </p>
                      <p v-if="property.administration" class="text-sm text-gray-500 font-medium">
                        + ${{ formatPrice(property.administration) }} adm
                      </p>
                    </div>
                  </div>

                  <!-- Features Grid -->
                  <div class="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-gray-100">
                    <div class="text-center p-3 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100">
                      <p class="text-2xl font-bold text-primary mb-1">{{ property.rooms }}</p>
                      <p class="text-xs text-gray-600 font-medium">Habitaciones</p>
                    </div>
                    <div class="text-center p-3 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100">
                      <p class="text-2xl font-bold text-primary mb-1">{{ property.bathrooms }}</p>
                      <p class="text-xs text-gray-600 font-medium">Baños</p>
                    </div>
                    <div class="text-center p-3 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100">
                      <p class="text-2xl font-bold text-primary mb-1">{{ property.parking }}</p>
                      <p class="text-xs text-gray-600 font-medium">Parqueos</p>
                    </div>
                  </div>

                  <!-- Additional Info Row -->
                  <div class="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span class="flex items-center gap-1">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                      {{ property.builtArea }}m²
                    </span>
                    <span class="flex items-center gap-1">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {{ property.yearBuilt }} ({{ property.propertyAge }} años)
                    </span>
                  </div>

                  <!-- Top Amenities -->
                  <div v-if="getTopAmenities(property).length > 0" class="flex flex-wrap gap-2 mb-4">
                    <span v-for="amenity in getTopAmenities(property)" :key="amenity.name" 
                      class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 text-xs font-semibold text-primary flex items-center gap-1">
                      <span>{{ amenity.icon }}</span>
                      {{ amenity.name }}
                    </span>
                  </div>

                  <!-- Agent Info & Comparison -->
                  <div class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 flex-1 min-w-0">
                      <div class="relative">
                        <img :src="property.agent.photo" :alt="property.agent.name" 
                          class="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20" />
                        <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
                      </div>
                      <div class="flex-1 min-w-0">
                        <p class="text-sm font-bold text-gray-900 truncate">{{ property.agent.name }}</p>
                        <p class="text-xs text-gray-500 truncate">{{ property.agent.position }}</p>
                      </div>
                    </div>
                    
                    <!-- Comparison Checkbox -->
                    <button @click.stop="toggleComparison(property)"
                      class="px-3 py-2 rounded-lg border-2 transition-all text-xs font-semibold"
                      :class="isInComparison(property.id) ? 'border-primary bg-primary text-white' : 'border-gray-300 text-gray-600 hover:border-primary'">
                      {{ isInComparison(property.id) ? '✓ Comparar' : '+ Comparar' }}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <!-- Modern Pagination -->
          <div v-if="totalPages > 1" class="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p class="text-sm text-gray-600">
              Página <span class="font-bold text-primary">{{ currentPage }}</span> de <span class="font-bold">{{ totalPages }}</span>
            </p>
            
            <div class="flex items-center gap-2">
              <button @click="currentPage = Math.max(1, currentPage - 1)" 
                :disabled="currentPage === 1"
                class="px-5 py-3 rounded-xl border-2 border-gray-200 font-semibold text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary hover:text-primary hover:bg-primary/5 transition-all">
                ← Anterior
              </button>
              
              <div class="hidden sm:flex items-center gap-2">
                <button v-for="page in visiblePages" :key="page" @click="currentPage = page"
                  :class="['px-4 py-3 rounded-xl font-semibold transition-all', 
                    currentPage === page 
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-110' 
                      : 'border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary hover:bg-primary/5']">
                  {{ page }}
                </button>
              </div>

              <button @click="currentPage = Math.min(totalPages, currentPage + 1)"
                :disabled="currentPage === totalPages"
                class="px-5 py-3 rounded-xl border-2 border-gray-200 font-semibold text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:border-primary hover:text-primary hover:bg-primary/5 transition-all">
                Siguiente →
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>

    <!-- Ultra Modern Property Detail Modal -->
    <Transition name="modal">
      <div v-if="selectedProperty" @click="closePropertyDetail" 
        class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div @click.stop class="bg-white rounded-3xl max-w-6xl w-full my-8 shadow-2xl overflow-hidden animate-scale-in">
          <!-- Image Gallery -->
          <div class="relative h-[500px] bg-black">
            <img :src="selectedProperty.photos[currentImageIndex]" :alt="selectedProperty.title" 
              class="w-full h-full object-contain" />
            
            <!-- Navigation -->
            <button @click="previousImage" 
              class="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-2xl bg-white/95 backdrop-blur-sm shadow-2xl hover:scale-110 transition-transform">
              <svg class="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button @click="nextImage"
              class="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-2xl bg-white/95 backdrop-blur-sm shadow-2xl hover:scale-110 transition-transform">
              <svg class="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <!-- Close Button -->
            <button @click="closePropertyDetail"
              class="absolute top-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-sm shadow-2xl hover:rotate-90 transition-transform duration-300">
              <svg class="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <!-- Image Counter -->
            <div class="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-2xl bg-black/80 backdrop-blur-sm text-white font-bold shadow-2xl">
              {{ currentImageIndex + 1 }} / {{ selectedProperty.photos.length }}
            </div>
          </div>

          <!-- Property Details Content -->
          <div class="max-h-[60vh] overflow-y-auto">
            <div class="p-8 lg:p-12">
              <!-- Header Section -->
              <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
                <div class="flex-1">
                  <div class="inline-flex px-4 py-2 rounded-xl text-sm font-bold text-white mb-4"
                    :class="selectedProperty.type === 'sale' ? 'bg-emerald-500' : selectedProperty.type === 'rent' ? 'bg-blue-500' : 'bg-purple-500'">
                    {{ selectedProperty.type === 'sale' ? '🏠 En Venta' : selectedProperty.type === 'rent' ? '🔑 En Arriendo' : '🏢 En Administración' }}
                  </div>
                  <h2 class="text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">
                    {{ selectedProperty.title }}
                  </h2>
                  <p class="text-lg text-gray-600 flex items-center gap-3">
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {{ selectedProperty.location }}
                  </p>
                </div>
                
                <div class="lg:text-right">
                  <p class="text-5xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                    ${{ formatPrice(selectedProperty.price) }}
                  </p>
                  <p v-if="selectedProperty.administration" class="text-lg text-gray-600 font-semibold">
                    + ${{ formatPrice(selectedProperty.administration) }} adm/mes
                  </p>
                </div>
              </div>

              <!-- Key Features Cards -->
              <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <div class="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/20 text-center group hover:scale-105 transition-transform">
                  <div class="text-4xl mb-2">🛏️</div>
                  <p class="text-3xl font-black text-primary mb-1">{{ selectedProperty.rooms }}</p>
                  <p class="text-sm text-gray-600 font-semibold">Habitaciones</p>
                </div>
                <div class="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 text-center group hover:scale-105 transition-transform">
                  <div class="text-4xl mb-2">🚿</div>
                  <p class="text-3xl font-black text-blue-600 mb-1">{{ selectedProperty.bathrooms }}</p>
                  <p class="text-sm text-gray-600 font-semibold">Baños</p>
                </div>
                <div class="p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 border-2 border-emerald-200 text-center group hover:scale-105 transition-transform">
                  <div class="text-4xl mb-2">🚗</div>
                  <p class="text-3xl font-black text-emerald-600 mb-1">{{ selectedProperty.parking }}</p>
                  <p class="text-sm text-gray-600 font-semibold">Parqueaderos</p>
                </div>
                <div class="p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-200 text-center group hover:scale-105 transition-transform">
                  <div class="text-4xl mb-2">📐</div>
                  <p class="text-3xl font-black text-amber-600 mb-1">{{ selectedProperty.builtArea }}</p>
                  <p class="text-sm text-gray-600 font-semibold">m² construidos</p>
                </div>
              </div>

              <!-- Two Column Layout -->
              <div class="grid lg:grid-cols-2 gap-10">
                <!-- Características -->
                <div>
                  <h3 class="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
                    <span class="text-3xl">✨</span>
                    Características
                  </h3>
                  <div class="space-y-3">
                    <div class="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                        📏
                      </div>
                      <div class="flex-1">
                        <p class="text-sm text-gray-600">Área Total</p>
                        <p class="text-lg font-bold text-gray-900">{{ selectedProperty.totalArea }} m²</p>
                      </div>
                    </div>
                    <div class="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                        🏢
                      </div>
                      <div class="flex-1">
                        <p class="text-sm text-gray-600">Número de Pisos</p>
                        <p class="text-lg font-bold text-gray-900">{{ selectedProperty.floors }}</p>
                      </div>
                    </div>
                    <div v-if="selectedProperty.hasPool" class="flex items-center gap-4 p-4 rounded-xl bg-blue-50 border-2 border-blue-200">
                      <div class="text-2xl">🏊</div>
                      <p class="text-lg font-bold text-blue-900">Piscina Incluida</p>
                    </div>
                    <div v-if="selectedProperty.hasElevator" class="flex items-center gap-4 p-4 rounded-xl bg-purple-50 border-2 border-purple-200">
                      <div class="text-2xl">🛗</div>
                      <p class="text-lg font-bold text-purple-900">Ascensor</p>
                    </div>
                    <div v-if="selectedProperty.hasInternet" class="flex items-center gap-4 p-4 rounded-xl bg-emerald-50 border-2 border-emerald-200">
                      <div class="text-2xl">📶</div>
                      <p class="text-lg font-bold text-emerald-900">Internet de Alta Velocidad</p>
                    </div>
                    <div v-if="selectedProperty.hasSauna" class="flex items-center gap-4 p-4 rounded-xl bg-orange-50 border-2 border-orange-200">
                      <div class="text-2xl">🧖</div>
                      <p class="text-lg font-bold text-orange-900">Sauna Turco</p>
                    </div>
                    <div v-if="selectedProperty.hasWineCellar" class="flex items-center gap-4 p-4 rounded-xl bg-red-50 border-2 border-red-200">
                      <div class="text-2xl">🍷</div>
                      <p class="text-lg font-bold text-red-900">Bodega de Vinos</p>
                    </div>
                  </div>
                </div>

                <!-- Agent Contact Card -->
                <div>
                  <h3 class="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
                    <span class="text-3xl">👤</span>
                    Agente de Contacto
                  </h3>
                  <div class="p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
                    <div class="flex items-center gap-6 mb-6">
                      <div class="relative">
                        <img :src="selectedProperty.agent.photo" :alt="selectedProperty.agent.name" 
                          class="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-xl" />
                        <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-xl border-4 border-white flex items-center justify-center">
                          <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <div class="flex-1">
                        <p class="text-2xl font-black text-gray-900 mb-1">{{ selectedProperty.agent.name }}</p>
                        <p class="text-sm font-semibold text-gray-600 mb-2">{{ selectedProperty.agent.position }}</p>
                        <div class="flex items-center gap-2 text-sm text-primary font-medium">
                          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                          </svg>
                          {{ selectedProperty.agent.email }}
                        </div>
                      </div>
                    </div>
                    
                    <div class="space-y-3">
                      <button class="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Contactar por Email
                      </button>
                      <button class="w-full px-6 py-4 rounded-xl bg-white border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-3">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        Llamar Ahora
                      </button>
                      <button class="w-full px-6 py-4 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-3">
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Photo Gallery Thumbnails -->
              <div class="mt-10">
                <h3 class="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
                  <span class="text-3xl">📸</span>
                  Galería de Fotos
                </h3>
                <div class="grid grid-cols-4 lg:grid-cols-6 gap-3">
                  <button v-for="(photo, index) in selectedProperty.photos" :key="index"
                    @click="currentImageIndex = index"
                    :class="['h-24 lg:h-32 rounded-2xl overflow-hidden ring-4 transition-all hover:scale-105', 
                      currentImageIndex === index ? 'ring-primary shadow-xl scale-105' : 'ring-transparent hover:ring-gray-300']">
                    <img :src="photo" :alt="`Foto ${index + 1}`" class="w-full h-full object-cover" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Share Modal -->
    <Transition name="modal">
      <div v-if="showShareModal" @click="closeShareModal" 
        class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div @click.stop class="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl animate-scale-in">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-2xl font-black text-gray-900">Compartir Propiedad</h3>
            <button @click="closeShareModal" class="p-2 rounded-xl hover:bg-gray-100 transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div class="space-y-3">
            <button @click="shareViaWhatsApp(properties.find(p => p.id === sharePropertyId))" 
              class="w-full px-6 py-4 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-3">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              WhatsApp
            </button>
            
            <button @click="shareViaEmail(properties.find(p => p.id === sharePropertyId))" 
              class="w-full px-6 py-4 rounded-xl bg-blue-500 text-white font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-3">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email
            </button>
            
            <button @click="copyLink(properties.find(p => p.id === sharePropertyId))" 
              class="w-full px-6 py-4 rounded-xl border-2 border-gray-300 text-gray-700 font-bold hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-3">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copiar Enlace
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Comparison Bar -->
    <Transition name="slide-up">
      <div v-if="comparisonList.length > 0" class="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-primary shadow-2xl z-40 p-6">
        <div class="max-w-[1600px] mx-auto">
          <div class="flex items-center justify-between gap-6">
            <div class="flex items-center gap-4">
              <h3 class="text-xl font-black text-gray-900">Comparar Propiedades</h3>
              <span class="px-4 py-2 rounded-xl bg-primary/10 text-primary font-bold">
                {{ comparisonList.length }} / 3
              </span>
            </div>
            
            <div class="flex items-center gap-3">
              <button v-if="comparisonList.length >= 2" @click="showComparison = true"
                class="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                Ver Comparación
              </button>
              <button @click="comparisonList = []"
                class="px-6 py-3 rounded-xl border-2 border-gray-300 text-gray-700 font-bold hover:border-red-500 hover:text-red-500 transition-all">
                Limpiar Todo
              </button>
            </div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 mt-4">
            <div v-for="property in comparisonList" :key="property.id" 
              class="relative bg-gray-50 rounded-2xl p-4 border-2 border-gray-200">
              <button @click="toggleComparison(property)" 
                class="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 text-white hover:bg-red-600 transition-all">
                <svg class="w-4 h-4 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <img :src="property.photos[0]" :alt="property.title" class="w-full h-24 object-cover rounded-xl mb-3" />
              <h4 class="font-bold text-sm text-gray-900 line-clamp-2 mb-2">{{ property.title }}</h4>
              <p class="text-lg font-black text-primary">${{ formatPrice(property.price) }}</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Floating Action Button -->
    <button class="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-2xl hover:scale-110 transition-transform z-40 flex items-center justify-center">
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const company = ref({
  name: 'Inmobiliaria Premium',
  logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200',
  bannerImage: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200',
  primaryColor: '#3b82f6',
  secondaryColor: '#8b5cf6',
  mission: 'Conectamos personas con sus hogares ideales a través de un servicio excepcional y tecnología de vanguardia',
  vision: 'Ser la inmobiliaria líder en innovación y satisfacción del cliente',
  location: 'Cali, Valle del Cauca, Colombia',
  phone: '+57 300 123 4567',
  email: 'contacto@inmobiliaria.com',
  socialMedia: {
    facebook: 'https://facebook.com/inmobiliaria',
    instagram: 'https://instagram.com/inmobiliaria',
    twitter: 'https://twitter.com/inmobiliaria',
    linkedin: 'https://linkedin.com/company/inmobiliaria',
    youtube: 'https://youtube.com/inmobiliaria',
    tiktok: 'https://tiktok.com/@inmobiliaria'
  },
  // Trust & Credibility Information
  yearsInBusiness: 15,
  founded: 2009,
  totalProperties: 450,
  activeListings: 250,
  successfulTransactions: 3200,
  customerRating: 4.8,
  totalReviews: 1250,
  totalAgents: 24,
  certifications: [
    { name: 'Lonja de Propiedad Raíz', icon: '🏆', year: 2010 },
    { name: 'Cámara Colombiana de la Construcción', icon: '🏗️', year: 2011 },
    { name: 'ISO 9001:2015', icon: '✅', year: 2018 }
  ],
  awards: [
    { name: 'Mejor Inmobiliaria del Valle 2023', organization: 'Fenalco', year: 2023 },
    { name: 'Excelencia en Servicio al Cliente', organization: 'CAMACOL', year: 2022 },
    { name: 'Innovación Digital', organization: 'PropTech Colombia', year: 2023 }
  ],
  memberships: [
    'Lonja de Propiedad Raíz de Cali',
    'Cámara Colombiana de la Construcción (CAMACOL)',
    'Federación Nacional de Lonjas (FEDELONJAS)',
    'PropTech Colombia'
  ],
  testimonials: [
    {
      id: 1,
      name: 'María González',
      rating: 5,
      comment: 'Excelente servicio, encontré mi apartamento ideal en menos de un mes. El equipo fue muy profesional y atento.',
      photo: 'https://i.pravatar.cc/150?img=5',
      propertyType: 'Apartamento en Ciudad Jardín',
      date: '2024-11-15'
    },
    {
      id: 2,
      name: 'Carlos Ramírez',
      rating: 5,
      comment: 'La mejor experiencia comprando vivienda. Me asesoraron en todo el proceso y siempre estuvieron disponibles.',
      photo: 'https://i.pravatar.cc/150?img=12',
      propertyType: 'Casa en El Peñón',
      date: '2024-10-28'
    },
    {
      id: 3,
      name: 'Ana Martínez',
      rating: 4,
      comment: 'Muy buen servicio, profesionales confiables. Recomendado 100%.',
      photo: 'https://i.pravatar.cc/150?img=9',
      propertyType: 'Apartamento en San Fernando',
      date: '2024-11-02'
    },
    {
      id: 4,
      name: 'Jorge Pérez',
      rating: 5,
      comment: 'Increíble atención al detalle. Me ayudaron a encontrar exactamente lo que buscaba.',
      photo: 'https://i.pravatar.cc/150?img=15',
      propertyType: 'Casa en Granada',
      date: '2024-10-10'
    }
  ]
})

const generateProperties = () => {
  const types = ['sale', 'rent', 'administration']
  const locations = ['El Peñón', 'Ciudad Jardín', 'San Fernando', 'Granada', 'Santa Mónica', 'Norte', 'Sur']
  const availabilityStatuses = ['available', 'reserved', 'pending']
  const properties = []

  // Helper function to generate nearby places
  const generateNearbyPlaces = () => ({
    schools: [
      { name: 'Colegio Bolívar', distance: Math.random() * 2 + 0.5, type: 'Privado' },
      { name: 'Liceo Benalcázar', distance: Math.random() * 3 + 0.8, type: 'Público' }
    ],
    hospitals: [
      { name: 'Clínica Imbanaco', distance: Math.random() * 4 + 1, type: 'Clínica' },
      { name: 'Hospital Universitario', distance: Math.random() * 5 + 1.5, type: 'Hospital' }
    ],
    transport: [
      { name: 'Estación MIO', distance: Math.random() * 1 + 0.2, type: 'Bus' },
      { name: 'Parada de Taxi', distance: Math.random() * 0.5 + 0.1, type: 'Taxi' }
    ],
    shopping: [
      { name: 'Centro Comercial Jardín Plaza', distance: Math.random() * 3 + 0.5, type: 'Mall' },
      { name: 'Supermercado Éxito', distance: Math.random() * 1.5 + 0.3, type: 'Supermercado' }
    ],
    parks: [
      { name: 'Parque del Perro', distance: Math.random() * 2 + 0.5, type: 'Parque' },
      { name: 'Parque de la Música', distance: Math.random() * 3 + 1, type: 'Parque' }
    ]
  })

  for (let i = 1; i <= 250; i++) {
    const builtArea = Math.floor(Math.random() * 150) + 40
    const price = Math.floor(Math.random() * 900000000) + 100000000
    const yearBuilt = Math.floor(Math.random() * 24) + 2000 // 2000-2024
    const daysOnMarket = Math.floor(Math.random() * 90) + 1
    
    properties.push({
      id: i,
      title: `Apartamento Moderno en ${locations[Math.floor(Math.random() * locations.length)]} - Ref ${i}`,
      type: types[Math.floor(Math.random() * types.length)],
      location: `${locations[Math.floor(Math.random() * locations.length)]}, Cali`,
      price: price,
      pricePerSqm: Math.round(price / builtArea),
      administration: Math.random() > 0.5 ? Math.floor(Math.random() * 500000) + 200000 : null,
      rooms: Math.floor(Math.random() * 4) + 1,
      bathrooms: Math.floor(Math.random() * 3) + 1,
      parking: Math.floor(Math.random() * 3) + 1,
      totalArea: Math.floor(Math.random() * 200) + 50,
      builtArea: builtArea,
      floors: Math.floor(Math.random() * 20) + 1,
      yearBuilt: yearBuilt,
      propertyAge: 2024 - yearBuilt,
      availabilityStatus: availabilityStatuses[Math.floor(Math.random() * availabilityStatuses.length)],
      daysOnMarket: daysOnMarket,
      hasPool: Math.random() > 0.7,
      hasElevator: Math.random() > 0.6,
      hasInternet: Math.random() > 0.3,
      hasSauna: Math.random() > 0.8,
      hasWineCellar: Math.random() > 0.9,
      hasGym: Math.random() > 0.7,
      hasVirtualTour: Math.random() > 0.6,
      hasBalcony: Math.random() > 0.5,
      hasTerrace: Math.random() > 0.7,
      photos: [
        `https://images.unsplash.com/photo-${1560000000000 + i}?w=800&h=600`,
        `https://images.unsplash.com/photo-${1560100000000 + i}?w=800&h=600`,
        `https://images.unsplash.com/photo-${1560200000000 + i}?w=800&h=600`,
        `https://images.unsplash.com/photo-${1560300000000 + i}?w=800&h=600`,
        `https://images.unsplash.com/photo-${1560400000000 + i}?w=800&h=600`,
        `https://images.unsplash.com/photo-${1560500000000 + i}?w=800&h=600`
      ],
      nearbyPlaces: generateNearbyPlaces(),
      documents: [
        { name: 'Plano arquitectónico', type: 'PDF', size: '2.4 MB' },
        { name: 'Certificado de tradición', type: 'PDF', size: '1.1 MB' },
        { name: 'Certificado energético', type: 'PDF', size: '850 KB' }
      ],
      priceHistory: [
        { date: new Date(Date.now() - daysOnMarket * 24 * 60 * 60 * 1000).toISOString().split('T')[0], price: price },
        ...(daysOnMarket > 30 ? [{ date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], price: Math.round(price * 1.05) }] : [])
      ],
      agent: {
        name: `Agente ${Math.floor(Math.random() * 20) + 1}`,
        position: 'Asesor Inmobiliario Senior',
        email: `agente${Math.floor(Math.random() * 20) + 1}@inmobiliaria.com`,
        phone: `+57 ${300 + Math.floor(Math.random() * 20)} ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 9000) + 1000}`,
        photo: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`,
        specialties: ['Apartamentos', 'Casas', 'Comercial'][Math.floor(Math.random() * 3)],
        yearsExperience: Math.floor(Math.random() * 15) + 2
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

// New features state
const favorites = ref(JSON.parse(localStorage.getItem('favorites') || '[]'))
const comparisonList = ref([])
const showComparison = ref(false)
const showShareModal = ref(false)
const sharePropertyId = ref(null)
const showMortgageCalc = ref(false)
const mortgageData = ref({
  propertyPrice: 0,
  downPayment: 20,
  interestRate: 12,
  loanTerm: 20
})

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

const cssVars = computed(() => ({
  '--color-primary': company.value.primaryColor,
  '--color-secondary': company.value.secondaryColor
}))

const filteredProperties = computed(() => {
  return properties.value.filter(prop => {
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      if (!prop.title.toLowerCase().includes(query) && 
          !prop.location.toLowerCase().includes(query)) {
        return false
      }
    }

    if (filters.value.type !== 'all' && prop.type !== filters.value.type) return false
    if (prop.price < filters.value.minPrice || 
        (filters.value.maxPrice !== Infinity && prop.price > filters.value.maxPrice)) return false
    if (filters.value.rooms && prop.rooms < filters.value.rooms) return false
    if (filters.value.bathrooms && prop.bathrooms < filters.value.bathrooms) return false
    if (filters.value.hasPool && !prop.hasPool) return false
    if (filters.value.hasElevator && !prop.hasElevator) return false
    if (filters.value.hasSauna && !prop.hasSauna) return false
    if (filters.value.hasWineCellar && !prop.hasWineCellar) return false

    return true
  })
})

const paginatedProperties = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  return filteredProperties.value.slice(start, start + itemsPerPage.value)
})

const totalPages = computed(() => Math.ceil(filteredProperties.value.length / itemsPerPage.value))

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
      pages.push(1, '...', current - 1, current, current + 1, '...', total)
    }
  }
  
  return pages
})

const formatPrice = (price) => new Intl.NumberFormat('es-CO').format(price)

const toggleFilter = (filterName, value) => {
  filters.value[filterName] = filters.value[filterName] === value ? null : value
  currentPage.value = 1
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

// New feature functions
const toggleFavorite = (propertyId) => {
  const index = favorites.value.indexOf(propertyId)
  if (index > -1) {
    favorites.value.splice(index, 1)
  } else {
    favorites.value.push(propertyId)
  }
  localStorage.setItem('favorites', JSON.stringify(favorites.value))
}

const isFavorite = (propertyId) => {
  return favorites.value.includes(propertyId)
}

const toggleComparison = (property) => {
  const index = comparisonList.value.findIndex(p => p.id === property.id)
  if (index > -1) {
    comparisonList.value.splice(index, 1)
  } else {
    if (comparisonList.value.length < 3) {
      comparisonList.value.push(property)
    }
  }
}

const isInComparison = (propertyId) => {
  return comparisonList.value.some(p => p.id === propertyId)
}

const openShareModal = (propertyId) => {
  sharePropertyId.value = propertyId
  showShareModal.value = true
}

const closeShareModal = () => {
  showShareModal.value = false
  sharePropertyId.value = null
}

const shareViaWhatsApp = (property) => {
  const message = `¡Mira esta propiedad! ${property.title} - $${formatPrice(property.price)} - ${window.location.origin}/?property=${property.id}`
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank')
  closeShareModal()
}

const shareViaEmail = (property) => {
  const subject = `Propiedad: ${property.title}`
  const body = `Te comparto esta propiedad:\n\n${property.title}\nPrecio: $${formatPrice(property.price)}\nUbicación: ${property.location}\n\nVer más: ${window.location.origin}/?property=${property.id}`
  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  closeShareModal()
}

const copyLink = (property) => {
  const link = `${window.location.origin}/?property=${property.id}`
  navigator.clipboard.writeText(link).then(() => {
    alert('¡Enlace copiado al portapapeles!')
    closeShareModal()
  })
}

const calculateMortgage = computed(() => {
  const principal = mortgageData.value.propertyPrice * (1 - mortgageData.value.downPayment / 100)
  const monthlyRate = mortgageData.value.interestRate / 100 / 12
  const numberOfPayments = mortgageData.value.loanTerm * 12
  
  if (monthlyRate === 0) return principal / numberOfPayments
  
  const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                         (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
  
  return Math.round(monthlyPayment)
})

const openMortgageCalc = (price) => {
  mortgageData.value.propertyPrice = price
  showMortgageCalc.value = true
}

const getSimilarProperties = (property) => {
  return properties.value
    .filter(p => p.id !== property.id && 
                 p.type === property.type && 
                 Math.abs(p.price - property.price) < property.price * 0.3 &&
                 p.location === property.location)
    .slice(0, 4)
}

const getTopAmenities = (property) => {
  const amenities = []
  if (property.hasPool) amenities.push({ icon: '🏊', name: 'Piscina' })
  if (property.hasElevator) amenities.push({ icon: '🛗', name: 'Ascensor' })
  if (property.hasGym) amenities.push({ icon: '💪', name: 'Gimnasio' })
  if (property.hasSauna) amenities.push({ icon: '🧖', name: 'Sauna' })
  if (property.hasBalcony) amenities.push({ icon: '🌅', name: 'Balcón' })
  if (property.hasTerrace) amenities.push({ icon: '🏡', name: 'Terraza' })
  if (property.hasWineCellar) amenities.push({ icon: '🍷', name: 'Cava' })
  return amenities.slice(0, 3)
}

onMounted(() => {
  document.documentElement.style.setProperty('--color-primary', company.value.primaryColor)
  document.documentElement.style.setProperty('--color-secondary', company.value.secondaryColor)
})
</script>

<style scoped>
@keyframes slow-zoom {
  0%, 100% { transform: scale(1.1); }
  50% { transform: scale(1.15); }
}

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-slow-zoom {
  animation: slow-zoom 20s ease-in-out infinite;
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out;
}

.animate-scale-in {
  animation: scale-in 0.3s ease-out;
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

.ring-primary {
  --tw-ring-color: var(--color-primary);
}

.from-primary {
  --tw-gradient-from: var(--color-primary);
}

.to-secondary {
  --tw-gradient-to: var(--color-secondary);
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .animate-scale-in,
.modal-leave-to .animate-scale-in {
  transform: scale(0.9);
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: var(--color-primary);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--color-secondary);
}
</style>