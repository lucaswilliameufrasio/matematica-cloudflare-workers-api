import type { Context } from 'hono'
import { randexp } from 'randexp'

export const generateArithmeticOperationHandler = (
  context: Context,
) => {
  const arithmeticOperation = randexp(/^\d([+*]\d){1,3}$/)

  return context.json({
    arithmeticOperation,
  })
}
