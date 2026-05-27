import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return await prisma.evento.create({
    data: {
      titulo: body.titulo,
      descripcion: body.descripcion,
      fecha: new Date(body.fecha),
      ubicacion: body.ubicacion,
      cupos: Number(body.cupos),
      imagen: body.imagen || null,
      valor: body.valor || null
    }
  })
})
