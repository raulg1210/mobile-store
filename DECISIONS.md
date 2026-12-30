# Decisiones

Cada apartado recoge qué se decidió, por qué y qué se descartó.

Criterio general: cumplir el enunciado sin sobreingeniería, dejando puntos claros por donde crecer.

## 1. Base: React, Vite y JavaScript

React es la opción más conocida y con más ecosistema. Preact pesa menos, pero con dos vistas la
diferencia apenas se nota y algunas librerías necesitan `preact/compat`. Se usa JavaScript porque
el enunciado habla de JS ES6.

## 2. Rutas: React Router 7

Dos rutas (`/` y `/product/:id`) con direcciones normales, sin `#`. Se descarta la versión 8 porque
exige una versión de Node más reciente, y wouter porque ofrece menos margen para crecer.

Al publicar, el servidor debe devolver `index.html` para cualquier ruta.

## 3. Datos: caché propia sobre `localStorage`

Cada respuesta del API se guarda con su hora y caduca a la hora (configurable). Las pantallas piden
datos sin saber si vienen de la caché o de la red. Un dato caducado no se muestra, y un fallo de
`localStorage` no impide usar la aplicación.

Detalles de la implementación:

- Se guarda la respuesta tal como llega y se limpia al leerla, así un cambio en la limpieza no
  depende de lo ya almacenado.
- Las llamadas simultáneas al mismo dato comparten una sola petición.
- No se guardan errores ni respuestas con una forma inesperada.

TanStack Query habría sido válido. Se descarta porque son dos consultas y la caché es justo uno de
los puntos que se piden.

### Limpieza de los datos

Revisados los 100 productos del API:

- `displaySize` contiene siempre los píxeles y `displayResolution` las pulgadas: están cruzados.
- Varios campos llegan unas veces como texto y otras como lista; se muestran como texto.
- Hay productos sin precio. Se marcan como desconocido, no como 0.
- `dimentions` y `secondaryCmera` se renombran dentro de la aplicación.

### Búsqueda

El API no tiene búsqueda, así que se filtra en el navegador a cada letra. Coincide un producto si
todas las palabras escritas aparecen en «marca modelo», en cualquier orden y sin distinguir
mayúsculas ni acentos. El texto queda en la dirección (`?q=`) y se conserva al volver del detalle.

El router se usa sin transiciones (`useTransitions={false}`): con ellas el cursor saltaba al final
al escribir en medio del texto.

### Paginación

El enunciado pide mostrar todos los productos del API, así que por defecto se muestran todos. El
usuario puede paginar de 12, 24 o 48, y el desarrollador configura esas cantidades y la inicial; con
una sola, el selector desaparece. Página y cantidad van en la dirección, así que se conservan al
volver del detalle. Las imágenes se cargan según se ven (`loading="lazy"`).

## 4. Cesta: el contador se suma en el cliente

El API cuenta por cookie de sesión. Desde otro dominio el navegador no puede enviarla (el API
responde `Access-Control-Allow-Origin: *`), así que cada petición devuelve `count: 1`. Se suma cada
`count` recibido y se guarda en `localStorage`, sin caducidad.

Si el API pasara a devolver el total acumulado, habría que mostrar su valor en lugar de sumarlo.

El contador se lee de un pequeño almacén propio con `useSyncExternalStore`, sin librería de estado:
es un solo número. También se actualiza si se añade desde otra pestaña.

En el detalle queda marcada la primera opción de cada selector, también cuando hay varias.

### Panel de la cesta

No lo pide el enunciado. Se añade porque el contador por sí solo no dejaba claro que el producto se
hubiera añadido ni permitía ver el contenido. Se abre al añadir y desde la cabecera, sin ser una
tercera vista. Usa `<dialog>` nativo, sin librerías.

Como el API solo devuelve un número, los productos se guardan en el navegador: el panel muestra lo
añadido desde él, y permite cambiar cantidades y eliminar, con el subtotal recalculado.

Sumar una unidad llama al API igual que «Añadir». Restar y eliminar solo cambian la cesta del
navegador, porque el API no ofrece esas operaciones; con un API que las admitiera habría que
llamarlo también ahí.

## 5. Estilos: Tailwind CSS

Estética minimalista de tienda de moda: blanco y negro, mucho espacio y la foto como protagonista.
Máximo cuatro productos por fila.

## 6. Organización por funcionalidad

`app/` (arranque y configuración), `products/`, `cart/` y `shared/`. Las pantallas no llaman al API
ni a `localStorage` directamente. Los tests van junto al archivo que prueban. Una arquitectura
hexagonal sería excesiva para este tamaño.

## 7. Pruebas: Vitest, Testing Library y MSW

MSW simula el API a nivel de red: las respuestas se definen una sola vez y los tests siguen siendo
válidos aunque cambie la forma de hacer las peticiones. Ningún test sale a internet. La cobertura
obligatoria se limita a lo crítico: caché, búsqueda, selectores, contador y datos irregulares.

## 8. Calidad: ESLint, Prettier y Conventional Commits

## Mejoras futuras

- Integración continua que ejecute `lint`, `test` y `build` en cada push.
- Cobertura mínima para el resto del código.
- TypeScript.
- TanStack Query si crecen las consultas al API.
- Pruebas de extremo a extremo con Playwright.
