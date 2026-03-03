# 13 — Manejo de Errores Tipado

## Objetivo

Modelar errores como tipos en lugar de excepciones, usando discriminated unions y el patrón `Result<T, E>` para hacer el manejo de errores explícito y exhaustivo.

## Contexto

En JS el manejo de errores es implícito: cualquier función puede lanzar, y no sabes qué sin leer el código. Con TypeScript puedes hacer que los errores sean parte del tipo de retorno — el caller no puede ignorarlos.

## Tareas

### Tarea 1 — Jerarquía de errores (`src/errors/`)
```ts
// Base
export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly statusCode: number = 500
  ) { ... }
}

// Especializaciones
export class NotFoundError extends AppError {
  constructor(resource: string, id: number | string) {
    super('NOT_FOUND', `${resource} with id ${id} not found`, 404)
  }
}

export class ValidationError extends AppError {
  constructor(public readonly fields: Record<string, string>) {
    super('VALIDATION_ERROR', 'Validation failed', 422)
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super('UNAUTHORIZED', message, 401)
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super('FORBIDDEN', message, 403)
  }
}
```

### Tarea 2 — Discriminated union de errores de dominio
```ts
export type ArticleError =
  | { kind: 'not_found'; id: number }
  | { kind: 'too_short'; minLength: number; actual: number }
  | { kind: 'duplicate_slug'; slug: string }
  | { kind: 'unauthorized' }

// Función que retorna el error como valor, no como excepción:
function publishArticle(id: number): Result<Article, ArticleError>
```

### Tarea 3 — Never para exhaustiveness
```ts
function handleArticleError(error: ArticleError): ApiError {
  switch (error.kind) {
    case 'not_found':      return { error: `Artículo ${error.id} no encontrado` }
    case 'too_short':      return { error: `Contenido muy corto: ${error.actual}/${error.minLength}` }
    case 'duplicate_slug': return { error: `Slug duplicado: ${error.slug}` }
    case 'unauthorized':   return { error: 'Sin permisos' }
    default:
      // Si añades un nuevo ArticleError sin manejarlo aquí:
      // el compilador te avisará con error de tipo
      const _never: never = error
      return { error: 'Unknown error' }
  }
}
```

### Tarea 4 — Error handler de Express con tipos
Integra la jerarquía de errores con el error handler de Express del ejercicio 04.

## Estructura esperada

```
13-ts-error-handling/
├── src/
│   ├── errors/
│   │   ├── AppError.ts
│   │   └── index.ts
│   ├── types/
│   │   └── result.ts
│   └── utils/
│       └── errorHandler.ts
├── tests/
│   └── errors.test.ts
└── package.json
```

## Criterios de evaluación

- [ ] `instanceof AppError` funciona correctamente en el error handler
- [ ] El switch de `handleArticleError` tiene exhaustiveness checking con `never`
- [ ] `Result<T, E>` obliga al caller a manejar el caso de error antes de acceder al valor
- [ ] Los tests pasan
