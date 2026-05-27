<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <h1 class="font-bold text-4xl mb-8 text-blue-900">Panel de Administración</h1>


    <section class="bg-white rounded-xl shadow-md p-6 mb-10">
      <h2 class="text-2xl font-bold mb-6 text-blue-800 border-b pb-2">Agregar Evento</h2>
      <form class="grid grid-cols-1 md:grid-cols-2 gap-4" @submit.prevent="agregarEvento">
        <div class="md:col-span-2">
          <label class="block text-sm font-semibold text-gray-700 mb-1">Título</label>
          <input
            v-model="nuevoEvento.titulo"
            type="text"
            required
            placeholder="Nombre del evento"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
          >
        </div>
        <div class="md:col-span-2">
          <label class="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
          <textarea
            v-model="nuevoEvento.descripcion"
            required
            placeholder="Descripción del evento"
            rows="3"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Fecha y hora</label>
          <input
            v-model="nuevoEvento.fecha"
            type="datetime-local"
            required
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
          >
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Lugar</label>
          <input
            v-model="nuevoEvento.ubicacion"
            type="text"
            required
            placeholder="Lugar del evento"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
          >
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Cupos</label>
          <input
            v-model="nuevoEvento.cupos"
            type="number"
            min="1"
            required
            placeholder="Número de cupos"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
          >
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Valor</label>
          <input
            v-model="nuevoEvento.valor"
            type="text"
            placeholder="Ej: Gratis, $5000"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
          >
        </div>
        <div class="md:col-span-2">
          <label class="block text-sm font-semibold text-gray-700 mb-1">URL de imagen</label>
          <input
            v-model="nuevoEvento.imagen"
            type="url"
            placeholder="https://... (opcional)"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
          >
        </div>
        <div class="md:col-span-2 flex items-center gap-4">
          <button
            type="submit"
            :disabled="guardando"
            class="bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-800 font-semibold disabled:opacity-50"
          >
            {{ guardando ? 'Guardando...' : 'Guardar Evento' }}
          </button>
          <p v-if="exitoEvento" class="text-green-600 font-medium">¡Evento creado exitosamente!</p>
          <p v-if="errorEvento" class="text-red-600">{{ errorEvento }}</p>
        </div>
      </form>
    </section>


    <section class="bg-white rounded-xl shadow-md p-6">
      <h2 class="text-2xl font-bold mb-6 text-blue-800 border-b pb-2">Inscripciones por Evento</h2>

      <div v-if="pendingAdmin" class="text-center py-8 text-gray-500">Cargando...</div>

      <div v-else-if="!eventosAdmin || eventosAdmin.length === 0" class="text-center py-8 text-gray-500">
        No hay eventos registrados.
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="evento in eventosAdmin"
          :key="evento.id"
          class="border border-gray-200 rounded-lg overflow-hidden"
        >
          <button
            class="w-full flex justify-between items-center px-4 py-3 bg-gray-50 hover:bg-gray-100 text-left"
            @click="togglePanel(evento.id)"
          >
            <div>
              <span class="font-bold text-blue-900">{{ evento.titulo }}</span>
              <span class="ml-3 text-sm text-gray-500">{{ formatFecha(evento.fecha) }}</span>
            </div>
            <span class="text-sm font-medium text-blue-700">
              {{ evento.inscripciones.length }} inscritos
              <span class="ml-2">{{ panelVisible[evento.id] ? '▲' : '▼' }}</span>
            </span>
          </button>

          <div v-if="panelVisible[evento.id]" class="p-4">
            <div v-if="evento.inscripciones.length === 0" class="text-gray-500 text-sm italic">
              Sin inscripciones aún.
            </div>
            <table v-else class="w-full text-sm">
              <thead>
                <tr class="text-left border-b border-gray-200">
                  <th class="pb-2 pr-4 font-semibold text-gray-700">Nombre</th>
                  <th class="pb-2 pr-4 font-semibold text-gray-700">Email</th>
                  <th class="pb-2 pr-4 font-semibold text-gray-700">RUT</th>
                  <th class="pb-2 font-semibold text-gray-700">Acción</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="ins in evento.inscripciones"
                  :key="ins.id"
                  class="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td class="py-2 pr-4">{{ ins.nombre }}</td>
                  <td class="py-2 pr-4">{{ ins.email }}</td>
                  <td class="py-2 pr-4">{{ ins.rut }}</td>
                  <td class="py-2">
                    <button
                      class="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 font-semibold"
                      @click="borrarInscripcion(ins.id)"
                    >
                      Borrar
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { data: eventosAdmin, pending: pendingAdmin, refresh: refreshAdmin } = await useFetch('/api/admin/eventos')

const nuevoEvento = ref({
  titulo: '',
  descripcion: '',
  fecha: '',
  ubicacion: '',
  cupos: 1,
  valor: '',
  imagen: ''
})

const guardando = ref(false)
const exitoEvento = ref(false)
const errorEvento = ref('')
const panelVisible = ref({})

function togglePanel(eventoId) {
  panelVisible.value[eventoId] = !panelVisible.value[eventoId]
}

async function agregarEvento() {
  guardando.value = true
  exitoEvento.value = false
  errorEvento.value = ''
  try {
    await $fetch('/api/eventos', {
      method: 'POST',
      body: nuevoEvento.value
    })
    exitoEvento.value = true
    nuevoEvento.value = { titulo: '', descripcion: '', fecha: '', ubicacion: '', cupos: 1, valor: '', imagen: '' }
    await refreshAdmin()
    setTimeout(() => { exitoEvento.value = false }, 3000)
  }
  catch {
    errorEvento.value = 'Error al guardar el evento. Verifica los datos.'
  }
  finally {
    guardando.value = false
  }
}

async function borrarInscripcion(id) {
  if (!confirm('¿Seguro que deseas borrar esta inscripción?')) return
  await $fetch(`/api/inscripciones/${id}`, { method: 'DELETE' })
  await refreshAdmin()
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
