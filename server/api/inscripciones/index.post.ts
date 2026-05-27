import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return await prisma.inscripcion.create({
    data: {
      nombre: body.nombre,
      email: body.email,
      rut: body.rut,
      eventoId: Number(body.eventoId)
    }
  })
})
