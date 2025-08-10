# Luxe Threads Backend - Supabase Integration

Este backend ha sido migrado para usar Supabase en lugar de MySQL local.

## Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar Supabase

1. Crea una cuenta en [Supabase](https://supabase.com)
2. Crea un nuevo proyecto
3. Ve a Settings > API y copia:
   - Project URL
   - Anon public key

### 3. Configurar variables de entorno

Edita el archivo `.env` con tus credenciales de Supabase:

```env
SUPABASE_URL=https://tu-proyecto-ref.supabase.co
SUPABASE_ANON_KEY=tu-anon-key-aqui
```

### 4. Crear la tabla en Supabase

1. Ve a tu dashboard de Supabase
2. Abre el SQL Editor
3. Ejecuta el contenido del archivo `supabase-schema.sql`

### 5. Ejecutar el servidor

```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## Endpoints disponibles

- `POST /usuarios` - Crear un nuevo usuario
- `GET /usuarios` - Obtener todos los usuarios
- `GET /usuarios/:id` - Obtener un usuario específico

## Migración completada

✅ Eliminadas conexiones MySQL locales
✅ Integrado Supabase
✅ Mantiene la misma API
✅ Frontend no requiere cambios
✅ Añadidos endpoints adicionales (GET)

## Estructura de datos

La tabla `usuarios` mantiene la misma estructura que antes, pero ahora en PostgreSQL (Supabase):

- `id` (BIGSERIAL PRIMARY KEY)
- `full_name` (VARCHAR)
- `email` (VARCHAR UNIQUE)
- `numero` (VARCHAR)
- `direccion` (TEXT)
- `preferencia_estilo` (VARCHAR)
- `preferencia_color` (VARCHAR)
- `preferencia_marca` (VARCHAR)
- `medida_1`, `medida_2`, `medida_3`, `medida_4` (DECIMAL)
- `created_at`, `updated_at` (TIMESTAMPTZ)

## Notas importantes

- El frontend no necesita cambios ya que la API mantiene los mismos endpoints
- Supabase usa PostgreSQL, no MySQL
- Row Level Security está habilitado para mayor seguridad
- Se añadieron timestamps automáticos
