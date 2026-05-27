import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const eventoId = Number(getRouterParam(event, 'eventoId'))
  return await prisma.inscripcion.findMany({
    where: { eventoId }
  })
})
