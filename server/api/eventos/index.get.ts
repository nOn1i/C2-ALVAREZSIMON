import { prisma } from '../../utils/prisma'

export default defineEventHandler(async () => {
  return await prisma.evento.findMany({
    include: {
      _count: { select: { inscripciones: true } }
    },
    orderBy: { fecha: 'asc' }
  })
})