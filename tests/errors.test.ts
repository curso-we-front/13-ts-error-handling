import { AppError, NotFoundError, ValidationError, UnauthorizedError } from '../src/errors/AppError'

describe('AppError', () => {
  test('es instancia de Error y AppError', () => {
    const err = new AppError('TEST', 'test message', 400)
    expect(err instanceof Error).toBe(true)
    expect(err instanceof AppError).toBe(true)
    expect(err.statusCode).toBe(400)
    expect(err.code).toBe('TEST')
  })
})

describe('NotFoundError', () => {
  test('tiene statusCode 404', () => {
    const err = new NotFoundError('Article', 42)
    expect(err.statusCode).toBe(404)
    expect(err instanceof AppError).toBe(true)
    expect(err.message).toContain('42')
  })
})

describe('ValidationError', () => {
  test('tiene statusCode 422 y los campos de error', () => {
    const err = new ValidationError({ title: 'Required', content: 'Too short' })
    expect(err.statusCode).toBe(422)
    expect(err.fields.title).toBe('Required')
  })
})

describe('instanceof checks', () => {
  test('el error handler puede distinguir subclases', () => {
    const errors: AppError[] = [
      new NotFoundError('Article', 1),
      new ValidationError({ field: 'error' }),
      new UnauthorizedError(),
    ]

    errors.forEach(err => {
      expect(err instanceof AppError).toBe(true)
    })

    expect(errors[0] instanceof NotFoundError).toBe(true)
    expect(errors[1] instanceof ValidationError).toBe(true)
    expect(errors[2] instanceof UnauthorizedError).toBe(true)
  })
})
