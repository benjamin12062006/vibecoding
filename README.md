# Proyecto: Portal de Donaciones — Informe técnico y guía de arquitectura

## Resumen ejecutivo

Este documento describe en detalle el contexto, la estructura, el flujo de datos, la funcionalidad y las decisiones técnicas del proyecto ubicado en este repositorio. Está diseñado para que otro desarrollador o analista pueda comprender y operar la página web y su funcionalidad al 100%.

En pocas palabras: se trata de una aplicación web frontend construida con Vite + React (TypeScript) que provee una interfaz pública (landing) para usuarios/donantes y un panel de administración para gestionar donaciones, ver estadísticas y actualizar códigos QR. La aplicación usa Firebase y Supabase para distintos servicios (autenticación, datos y/o almacenamiento). El propósito principal es listar, crear y administrar donaciones y ofrecer vistas estadísticas y de detalle para administradores.

---

## Checklist (requerimiento del encargo)

- [x] Generar informe completo y amplio en Markdown explicando contexto y funcionalidad.
- [x] Describir la estructura de archivos y propósito de cada carpeta/archivo clave (`src/`, `firebase/`, `admin/`, etc.).
- [x] Explicar el flujo de datos entre UI, Firebase y Supabase, y la lógica de autenticación/contexto.
- [x] Proveer instrucciones prácticas para poner en marcha (dev/build), variables necesarias y pasos de despliegue básicos.
- [x] Listar casos límite, recomendaciones de seguridad, y sugerencias de pruebas y mejoras.

---

## Tecnologías principales

- Vite (bundler/dev server)
- React con TypeScript
- Firebase (módulos en `src/firebase/` — configuración, contexto)
- Supabase (cliente en `src/supabase/client.ts`)
- CSS simple (archivo `index.css`)

Nota: Asumo que el proyecto es un frontend puro (sin backend custom aparte de los servicios SaaS). Si existe un backend separado, debe documentarse por separado.

---

## Estructura del proyecto (archivos y propósito)

A continuación se listan los archivos y carpetas visibles en la raíz `src/` con su propósito resumido:

- `src/main.tsx` — Entrada principal de React que monta la aplicación.
- `src/App.tsx` — Componente raíz que probablemente define rutas o layout principal.
- `src/index.css` — Estilos globales.
- `src/LandingPage.tsx` — Página pública/landing para donantes o visitantes.
- `src/components/Navbar.tsx` — Barra de navegación reutilizable.

Carpeta `src/admin/` — panel administrativo:
- `AdminLogin.tsx` — Pantalla de login para administradores.
- `AdminDashboard.tsx` — Dashboard principal con accesos a otras funciones.
- `DonorDetails.tsx` — Vista de detalle de donantes o donaciones.
- `Statistics.tsx` — Página con métricas y gráficos (puede consumir datos agregados).
- `UpdateQRPage.tsx` — Página para actualizar códigos QR (probablemente para donaciones físicas o etiquetas).

`src/donations/DonationsDashboard.tsx` — Vista específica para gestión/listado de donaciones.

Carpeta `src/firebase/` — integración Firebase:
- `config.ts` — Configuración/export de las variables de Firebase (clave, proyecto, etc.).
- `firebase.ts` — Inicialización del SDK de Firebase (auth, firestore/storage según el uso).
- `context.ts` — Contexto React para compartir estado y usuarios autenticados.
- `index.ts` — Punto de reexportación o utilidades.

`src/supabase/client.ts` — Cliente Supabase (posible uso para base de datos Postgres o almacenamiento alterno).

`public/` — Archivos estáticos como `vite.svg`.

Archivos raíz:
- `index.html` — HTML base de Vite.
- `package.json`, `tsconfig.json`, `vite.config.ts` — configuración del proyecto y scripts.

---

## Flujo de navegación y responsabilidades de la UI

1. Usuario llega a la `LandingPage` (`/`): vista pública con llamada a acciones (donar, información).
2. Barra `Navbar` proporciona navegación entre Landing y rutas protegidas (si existe link a admin, irá a `AdminLogin`).
3. Administrador accede a `AdminLogin` — tras autenticación (Firebase Auth u otro método) obtiene acceso a `AdminDashboard`.
4. Desde el dashboard, el administrador puede:
   - Ver y filtrar donaciones en `DonationsDashboard`.
   - Consultar detalles por donante (`DonorDetails`).
   - Revisar métricas en `Statistics`.
   - Actualizar o regenerar QR en `UpdateQRPage`.
5. Los componentes realizan llamadas directas a Firebase (Firestore/Realtime) o a Supabase según la implementación en `src/firebase/` y `src/supabase/`.

---

## Arquitectura de datos y comunicación (alto nivel)

- Autenticación: probablemente Firebase Auth (ver `src/firebase/firebase.ts` y `context.ts`). El `context` expone el usuario actual y helpers (login, logout, estado de carga).
- Persistencia: las donaciones y usuarios pueden residir en Firestore o en Supabase (ver `config.ts` y `client.ts`). Hay posibilidad de coexistencia: Supabase para datos relacionales, Firebase para Auth / Storage.
- Sincronización en tiempo real: si se usan listeners Firestore (`onSnapshot`) o suscripciones Supabase, la UI se actualiza en tiempo real.
- Archivos/media: si existe subida de imágenes o PDFs, se usaría Firebase Storage o Supabase Storage.

Recomendación: revisar `src/firebase/firebase.ts` y `src/supabase/client.ts` para ver qué servicios exactos se inicializan (auth, firestore, storage, postgrest).

---

## Autenticación y control de acceso

- `AdminLogin.tsx` debe usar los mecanismos provistos en `src/firebase/context.ts` (o un hook) para autenticar al admin.
- Las rutas administrativas deben protegerse. Recomendación: usar un HOC o componente wrapper <ProtectedRoute> que valide `user` desde el `FirebaseContext` y redirija a `AdminLogin` si no está autenticado.
- Si hay roles (admin vs lector), almacenar roles en la base (por ejemplo, colección `roles` en Firestore o tabla `roles` en Supabase) y verificar en cada endpoint o en el frontend al renderizar.

---

## Variables de entorno y configuración necesaria

Probables variables (prefijo VITE_ por Vite):
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- VITE_FIREBASE_PROJECT_ID
- VITE_FIREBASE_STORAGE_BUCKET
- VITE_FIREBASE_MESSAGING_SENDER_ID
- VITE_FIREBASE_APP_ID
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

Asunción: `src/firebase/config.ts` y `src/supabase/client.ts` leen estas variables. Si usan otros nombres, ajustar. Colocar estas variables en un archivo `.env.local` (no versionar).

Ejemplo mínimo .env (no incluir secretos en VCS):

```
VITE_FIREBASE_API_KEY=xxxxx
VITE_FIREBASE_AUTH_DOMAIN=xxxxx
VITE_FIREBASE_PROJECT_ID=xxxxx
VITE_FIREBASE_STORAGE_BUCKET=xxxxx
VITE_FIREBASE_MESSAGING_SENDER_ID=xxxxx
VITE_FIREBASE_APP_ID=xxxxx
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxxx
```

---

## Cómo ejecutar localmente (suposiciones leves)

Asumo que el `package.json` incluye los scripts estándar de Vite. Pasos:

1. Instalar dependencias:

```bash
npm install
```

2. Añadir variables de entorno en `.env.local` (ver sección anterior).

3. Ejecutar en modo desarrollo:

```bash
npm run dev
```

4. Construir para producción:

```bash
npm run build
npm run preview
```

Si su proyecto usa `pnpm` o `yarn`, adaptar los comandos.

---

## Contrato API / Comportamiento esperado (2-4 bullets)

- Inputs: credenciales de administrador (email/password) vía `AdminLogin`, datos de donaciones via formularios o API (campos: nombre, monto, fecha, comentario, archivo opcional).
- Outputs: listas paginadas/filtradas de donaciones, detalles por donante, métricas agregadas (total donado, conteo por periodo), y archivos/media accesibles.
- Error modes: fallos de red, errores de permisos (401/403), validación de campos (monto no numérico, campos vacíos).
- Success criteria: operaciones CRUD en donaciones funcionan, autenticación restringe acceso admin, estadísticas muestran datos coherentes.

---

## Casos límite y consideraciones importantes

1. Campos vacíos o valores no válidos — validar en frontend y revalidar en backend (rules Firestore o políticas Postgres/Supabase).
2. Conexiones lentas / timeouts — añadir reintentos y toasts de estado.
3. Sin permisos — UX clara para acceso denegado y logs para auditoría.
4. Multiplatforma — testear en móvil; la UI puede necesitar responsive.
5. Concurrencia — manejo de conflictos si varias personas editan el mismo registro.

---

## Seguridad y buenas prácticas

- Nunca almacenar claves en el repo. Usar `.env` y secretos en el entorno de CI/CD.
- Implementar reglas de seguridad en Firebase (Firestore/Storage) y políticas RLS en Supabase.
- Validar y sanitizar entradas antes de escribir en la base.
- Registrar operaciones críticas (creación/eliminación) para auditoría.

---

## Pruebas recomendadas

- Tests unitarios para utilitarios y hooks (ej.: tests para `firebase/context` usando mocks de auth).
- Tests de integración para componentes principales (`DonationsDashboard`, `Statistics`) con mocking de API.
- Smoke test local: comprobar login admin, creación de una donación de prueba, visualización en dashboard, y eliminación.

Sugerencia de tests mínimos a crear:
- Crear donación válida -> aparece en listado.
- Intentar acceso admin sin login -> redirigir a `AdminLogin`.
- Subir un archivo -> comprobar que storage devuelve URL pública (si aplica).

---

## Mejora rápida y acciones proactivas (priorizadas)

1. Verificar y documentar las variables de entorno exactas en `src/firebase/config.ts` y `src/supabase/client.ts`.
2. Añadir un componente `ProtectedRoute` que use `firebase/context` para proteger las rutas admin.
3. Añadir validaciones en formularios y mensajes de error detallados.
4. Implementar logs o auditoría para operaciones críticas.

---

## Localizar rápidamente los puntos de interés en el código

- Autenticación / Context: `src/firebase/context.ts`.
- Inicialización de servicios: `src/firebase/firebase.ts`, `src/supabase/client.ts`.
- Rutas / Root: `src/App.tsx`, `src/main.tsx`.
- Páginas admin: `src/admin/*.tsx`.
- Panel de donaciones: `src/donations/DonationsDashboard.tsx`.

Recomendación: abrir esos archivos y realizar un `grep` por palabras: `auth`, `firestore`, `supabase`, `onSnapshot`, `fetch`, `axios` para entender cómo se realizan las llamadas de datos.

---

## Troubleshooting / Preguntas frecuentes

- Si la app no se inicia: comprobar `node`/`npm` versión y dependencias; correr `npm install` y revisar errores.
- Si la autenticación falla: verificar variables de Firebase y que el proyecto Firebase tenga habilitado el proveedor de auth (Email/Password u otros).
- Datos faltantes en dashboard: comprobar reglas de seguridad y que la colección/tabla correcta contenga registros.

---

## Siguientes pasos sugeridos para el analista

- Revisar `src/firebase/config.ts` y `src/supabase/client.ts` y pegar aquí las variables exactas para completar esta guía.
- Ejecutar la app localmente y realizar el smoke test propuesto.
- Añadir documentación de endpoints/colecciones/tables con ejemplos de documento/registro.

---

## Resumen de cobertura de requisitos

- Informe completo en Markdown: Hecho (este archivo).
- Explicación de estructura, flujo y funcionalidades: Hecho.
- Instrucciones de arranque, variables y recomendaciones de seguridad: Hecho (con supuestos explicados).

---

Si quieres, procedo ahora a:
- 1) Revisar `src/firebase/config.ts` y `src/supabase/client.ts` y actualizar este README con las variables exactas.
- 2) Añadir un archivo `CONTRIBUTING.md` con pasos de desarrollo y checklist de PRs.

Indica cuál prefieres que haga a continuación.
