<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <h1 class="font-bold text-4xl mb-8 text-blue-900">Eventos</h1>

    <div v-if="pending" class="text-center py-12 text-gray-500">Cargando eventos...</div>

    <div v-else-if="!eventos || eventos.length === 0" class="text-center py-12 text-gray-500">
      No hay eventos publicados.
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div v-for="evento in eventos" :key="evento.id" class="bg-white rounded-lg shadow-md flex flex-col">
        <img
          :src="evento.imagen || 'https://usm.cl/wp-content/uploads/2024/03/VALPO_3-1.jpg'"
          :alt="evento.titulo"
          class="w-full h-48 object-cover rounded-t-lg"
        >
        <div class="p-4 flex flex-col flex-grow">
          <h3 class="text-lg font-bold text-blue-900 mb-2">{{ evento.titulo }}</h3>
          <p class="text-sm text-gray-600 mb-1">
            <span class="font-semibold">Fecha:</span> {{ formatFecha(evento.fecha) }}
          </p>
          <p class="text-sm text-gray-600 mb-1">
            <span class="font-semibold">Lugar:</span> {{ evento.ubicacion }}
          </p>
          <p class="text-sm text-gray-600 mb-1">
            <span class="font-semibold">Valor:</span> {{ evento.valor || 'Gratis' }}
          </p>
          <p class="text-sm text-gray-600 mb-3">
            <span class="font-semibold">Inscritos:</span> {{ evento._count.inscripciones }}
          </p>

          <button
            class="mt-auto w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800 font-semibold"
            @click="alternarVisibilidad(evento.id)"
          >
            {{ formularioVisible[evento.id] ? 'Cancelar' : 'Inscribirse' }}
          </button>

          <form
            v-if="formularioVisible[evento.id]"
            class="mt-4 space-y-2"
            @submit.prevent="inscribirse(evento.id)"
          >
            <input
              v-model="formDatos[evento.id].nombre"
              type="text"
              placeholder="Nombre completo"
              required
              class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
            <input
              v-model="formDatos[evento.id].email"
              type="email"
              placeholder="Correo electrónico"
              required
              class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
            <input
              v-model="formDatos[evento.id].rut"
              type="text"
              placeholder="RUT (ej: 12345678-9)"
              required
              class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
            <button
              type="submit"
              class="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 font-semibold text-sm"
            >
              Confirmar inscripción
            </button>
            <p v-if="mensajeExito[evento.id]" class="text-green-600 text-sm text-center font-medium">
              ¡Inscripción realizada con éxito!
            </p>
            <p v-if="mensajeError[evento.id]" class="text-red-600 text-sm text-center">
              {{ mensajeError[evento.id] }}
            </p>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { data: eventos, pending, refresh } = await useFetch('/api/eventos')

const formularioVisible = ref({})
const formDatos = ref({})
const mensajeExito = ref({})
const mensajeError = ref({})

function alternarVisibilidad(eventoId) {
  formularioVisible.value[eventoId] = !formularioVisible.value[eventoId]
  if (!formDatos.value[eventoId]) {
    formDatos.value[eventoId] = { nombre: '', email: '', rut: '' }
  }
  mensajeExito.value[eventoId] = false
  mensajeError.value[eventoId] = ''
}

async function inscribirse(eventoId) {
  mensajeError.value[eventoId] = ''
  try {
    await $fetch('/api/inscripciones', {
      method: 'POST',
      body: { ...formDatos.value[eventoId], eventoId }
    })
    mensajeExito.value[eventoId] = true
    formDatos.value[eventoId] = { nombre: '', email: '', rut: '' }
    await refresh()
    setTimeout(() => {
      formularioVisible.value[eventoId] = false
      mensajeExito.value[eventoId] = false
    }, 2000)
  }
  catch {
    mensajeError.value[eventoId] = 'Error al registrar. Intenta nuevamente.'
  }
}

function formatFecha(fechaStr) {
  const fecha = new Date(fechaStr)
  return fecha.toLocaleString('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
