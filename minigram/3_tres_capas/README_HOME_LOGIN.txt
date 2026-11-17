MINIGRAM — SOLO HOME + LOGIN (REGISTRO INTACTO)

Se han corregido errores existentes de Home, Login, sesión JWT, API y comentarios.
NO se ha modificado ningún archivo de register, sus vistas ni sus rutas del backend.
No se han añadido altas de usuarios, creación de posts ni likes.

INICIO CON DOCKER (desde 3_tres_capas):
    docker compose up --build
    Abrir http://localhost:4200/login
    Usuario: yuli
    Contraseña: 1234

INICIO SIN DOCKER (requiere PostgreSQL ya configurado):
    Terminal 1: cd backend && npm install && npm run dev
    Terminal 2: cd frontend && npm install && npm start

AVISOS:
- La versión de Node necesaria para Angular 22 está indicada por el CLI (22.22.3 o superior, 24.15 o superior).
- El paquete jsonwebtoken se incorpora en backend/package.json. Ejecuta npm install
  para descargarlo; Docker también lo instala al construir la imagen.
- Los tres usuarios del seed.sql usan la contraseña de prueba "1234".
- El login devuelve token JWT; las peticiones de posts y comentarios incluyen Bearer.
- El enlace Register se ha ocultado del menú, porque esa ruta no se ha dado aún.
  El código existente de register NO SE HA TOCADO.
- register.ts queda excluido temporalmente de tsconfig.app.json para que sus
  métodos de registro todavía no implementados no impidan la compilación.
