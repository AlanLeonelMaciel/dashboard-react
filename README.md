# dashboard-react

Dashboard reactivo construido con React, Vite y Tailwind CSS. Incluye un entorno de desarrollo Dockerizado con hot-reload.

> No hace falta instalar Node.js ni npm en el host: todo corre dentro del contenedor.

## Correr el proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/AlanLeonelMaciel/dashboard-react.git
cd dashboard-react
```

### 2. Levantar el entorno

```bash
docker compose up -d --build
```

- La primera vez, Docker construye la imagen, instala las dependencias (`npm install`) y arranca el servidor de Vite. Puede tardar unos minutos.
- La salida de Vite está mapeada al puerto **5173** del host.

### 3. Abrir en el navegador

[http://localhost:5173](http://localhost:5173)

El hot-reload ya está activo: cualquier cambio en `src/` se refleja automáticamente sin reiniciar el contenedor.

## Comandos útiles

| Comando | Descripción |
| --- | --- |
| `docker compose up -d --build` | Construir (si hace falta) y levantar el contenedor en segundo plano |
| `docker compose logs -f frontend` | Ver los logs del servidor dev en vivo |
| `docker compose down` | Detener y eliminar el contenedor |
| `docker compose build --no-cache` | Reconstruir la imagen desde cero (sin caché) |
| `docker compose exec frontend sh` | Abrir una shell interactiva dentro del contenedor |

## Notas

- **Sin backend requerido:** el dashboard funciona con datos mock, no depende de ninguna API externa.
- **Módulos en el contenedor:** `node_modules` vive dentro del contenedor (volumen anónimo), por lo que tu carpeta local queda limpia y evita conflictos entre el host y el contenedor.
- **Hot-reload:** se habilita `CHOKIDAR_USEPOLLING=true` en `docker-compose.yml` para que los cambios de archivos se detecten correctamente con bind mounts.
- Si cambiás `package.json` (agregás/quitás dependencias), reconstruí la imagen con `docker compose up -d --build` para que se vuelvan a instalar.

## Scripts disponibles (dentro del contenedor)

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo de Vite (arranca solo al iniciar el contenedor) |
| `npm run build` | Compilar TypeScript + build de producción a `dist/` |
| `npm run lint` | Lint del código con oxlint |
| `npm run preview` | Servir localmente el build de producción |
