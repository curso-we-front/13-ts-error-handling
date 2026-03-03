/**
 * Tarea 1: Jerarquía de errores tipada.
 *
 * Extender Error en TypeScript requiere llamar a super() y
 * opcionalmente ajustar el prototype para que instanceof funcione.
 */
export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly statusCode: number = 500
  ) {
    super(message)
    this.name = this.constructor.name
    // Necesario en algunos entornos para que instanceof funcione correctamente
    Object.setPrototypeOf(this, new.target.prototype)
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id: number | string) {
    // TODO: super('NOT_FOUND', `${resource} with id ${id} not found`, 404)
    super('NOT_FOUND', 'Not found', 404)
  }
}

export class ValidationError extends AppError {
  constructor(public readonly fields: Record<string, string>) {
    // TODO
    super('VALIDATION_ERROR', 'Validation failed', 422)
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    // TODO
    super('UNAUTHORIZED', message, 401)
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    // TODO
    super('FORBIDDEN', message, 403)
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super('CONFLICT', message, 409)
  }
}
