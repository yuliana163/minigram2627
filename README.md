# Minigram
Este proyecto consiste en crear una aplicación parecida a Instagram, dividida en 4 fases.

## Fases

- **0_monolito-sqlite:** Primera versión de Minigram usando Node.js, Express y SQLite.
- **1_monolito-postgres:** La misma aplicación, pero utilizando PostgreSQL como base de datos.
- **2_dos_capas:** Se separa el backend de la base de datos.
- **3_tres_capas:** Se añade el frontend con Angular, manteniendo el backend y la base de datos por separado.

## Cómo ejecutarlo

Cada fase tiene su propio `docker-compose.yml`.

Para probar una fase, hay que entrar en su carpeta y ejecutar:

```bash
docker compose build
docker compose up -d
```

Para parar los contenedores:

```bash
docker compose down
```

Es mejor ejecutar las fases de una en una para evitar conflictos con los puertos.

## Usuarios de prueba

Para iniciar sesión se pueden utilizar estos usuarios:

| Usuario | Contraseña |
|---|---|
| yuli | 1234 |
| oscar | 1234 |
| pececito | 1234 |