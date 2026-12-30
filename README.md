# mobile-store

Miniaplicación para comprar dispositivos móviles. Es una SPA con dos vistas:

- **Listado de productos**, con búsqueda en tiempo real por marca y modelo.
- **Detalle de producto**, con selección de almacenamiento y color para añadirlo a la cesta.

## Funcionalidades

- Listado adaptativo, con un máximo de cuatro productos por fila y paginación opcional.
- Búsqueda en tiempo real por marca y modelo.
- Detalle del producto con selección de almacenamiento y color.
- Contador de la cesta persistido y panel lateral para ver, cambiar cantidades y eliminar.
- Caché en el navegador de las respuestas del API durante 1 hora.

## Puesta en marcha

Requisitos: Node 22.18 o superior (o 24+).

```bash
npm install
npm start
```

La aplicación queda en http://localhost:5173.

| Comando                 | Qué hace                               |
| ----------------------- | -------------------------------------- |
| `npm start`             | Modo desarrollo                        |
| `npm run build`         | Compilación para producción en `dist/` |
| `npm run preview`       | Sirve la versión compilada             |
| `npm test`              | Ejecuta los tests                      |
| `npm run test:coverage` | Tests con informe de cobertura         |
| `npm run lint`          | Comprobación del código                |
| `npm run format`        | Da formato al código                   |

## Configuración

Opcional. Copia `.env.example` como `.env`.

| Variable                 | Valor por defecto                                          |
| ------------------------ | ---------------------------------------------------------- |
| `VITE_API_BASE_URL`      | `https://itx-frontend-test.onrender.com`                   |
| `VITE_CACHE_TTL_MS`      | `3600000` (1 hora)                                         |
| `VITE_PAGE_SIZE`         | `all`, todos los productos                                 |
| `VITE_PAGE_SIZE_OPTIONS` | `12,24,48,all`, las cantidades que puede elegir el usuario |

## Tecnologías

React, JavaScript (ES6+), Vite, React Router, Tailwind CSS, Vitest, Testing Library, MSW, ESLint y
Prettier. El porqué de cada elección está en [DECISIONS.md](DECISIONS.md).

## Notas

- El contenido de `dist/` necesita un servidor que devuelva `index.html` para cualquier ruta, de
  modo que funcione abrir directamente `/product/:id`. `npm run preview` ya lo hace.
- El API está en un alojamiento que puede tardar en responder a la primera petición.
