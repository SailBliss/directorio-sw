# Directorio SW

Aplicación web construida con **Next.js 16 + React 19 + TypeScript + Tailwind CSS** para mostrar un directorio de negocios, con home, listado y detalle por `slug`.

## 1. Requisitos

- Node.js 20+ (recomendado LTS)
- npm 10+
- Git

Verifica:

```bash
node -v
npm -v
git --version
```

## 2. Instalación

```bash
npm install
```

## 3. Variables de entorno

Crea o edita el archivo `.env.local` en la raíz:

```env
NEXT_PUBLIC_SUPABASE_URL=TU_URL_SUPABASE
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=TU_SUPABASE_PUBLISHABLE_KEY

ADMIN_EMAIL=tu-correo@dominio.com
EMAIL_PROVIDER=disabled
```

Notas:
- `NEXT_PUBLIC_*` se expone al cliente (no pongas secretos privados ahí).
- `EMAIL_PROVIDER=disabled` mantiene desactivado el envío de email.

## 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abre: `http://localhost:3000`

## 5. Scripts disponibles

- `npm run dev`: entorno local
- `npm run build`: build de producción
- `npm run start`: correr build de producción
- `npm run lint`: lint con Next
- `npm run typecheck`: chequeo de TypeScript

## 6. Build de producción

```bash
npm run build
npm run start
```

## 7. Estructura actual

```txt
app/
  layout.tsx
  page.tsx
  globals.css
  directorio/
    page.tsx
    directory-page.tsx
    data.ts
    _components/
    [slug]/
components/
  navbar.tsx
  footer.tsx
  logo-placeholder.tsx
  ui/
lib/
  utils.ts
  types.ts
```

## 8. Flujo Git recomendado

Inicializar y publicar por primera vez:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USUARIO/REPO.git
git push -u origin main
```

Si ya existe `origin`:

```bash
git remote set-url origin https://github.com/USUARIO/REPO.git
```

## 9. Problemas comunes

### 9.1 `src refspec main does not match any`
Causa: no existe commit en local.

Solución:

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

### 9.2 `index.lock` bloqueando Git
Causa: lock residual de un proceso anterior.

Solución:

```bash
del .git\index.lock
```

### 9.3 `Permission denied ... 403` al hacer push
Causa: la cuenta autenticada no tiene permisos sobre el repo remoto.

Solución:
- usar una cuenta con acceso de escritura,
- o agregar tu usuario como colaborador en GitHub,
- o cambiar el remoto a un repo donde sí tengas permisos.

### 9.4 `next` / `tsc` no reconocido
Causa: no hay `node_modules` instalado.

Solución:

```bash
npm install
```

## 10. Limpieza segura del proyecto

Archivos/carpetas que sí se pueden borrar y regenerar:

- `.next/`
- `node_modules/`

Comando útil:

```bash
rd /s /q .next
rd /s /q node_modules
npm install
```

## 11. Deploy recomendado

La opción más simple es **Vercel** (nativo para Next.js):

1. Conectar repositorio de GitHub.
2. Configurar variables de entorno.
3. Deploy automático por cada push a `main`.

## 12. Checklist rápido

- `npm install` ejecutado
- `.env.local` configurado
- `npm run dev` abre en `localhost:3000`
- `npm run build` compila sin errores
- remoto Git correcto y con permisos

---

Si quieres, puedo dejar también un `README-DEPLOY.md` separado con guía paso a paso para Vercel + dominio personalizado + variables por ambiente.

## 13. MVP del MVP (entrega academica)

Flujo implementado:

1. Ir a `http://localhost:3000/directorio-mvp`
2. Buscar por texto y/o categoria
3. Ver resultados desde `GET /api/directory`
4. Entrar al detalle por `slug`
5. Hacer click en `Me interesa`
6. Guardar evento con `POST /api/events`
7. Ver confirmacion visible: `Evento guardado`

PoC (Hello World API):

- `GET http://localhost:3000/api/hello`

Persistencia local MVP:

- Dataset: `data/directory.json`
- Eventos: `data/events.json`

## 14. Nota de simplificacion

La version anterior fue retirada para la entrega academica.

Ruta unica oficial del MVP:

- `http://localhost:3000/directorio`

La ruta `directorio-mvp` ya no se usa.
