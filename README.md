# Luxe Threads 👗✨

**Tu destino para la moda de lujo personalizada**

Una aplicación web moderna de e-commerce de moda de lujo con funcionalidades avanzadas de personalización, agenda, y gestión de preferencias.

## 🚀 Características Principales

### 🛍️ **E-commerce Completo**
- Catálogo de productos con filtros avanzados
- Sistema de búsqueda en tiempo real
- Carrito de compras funcional con cálculo de totales
- Sistema de favoritos y vista rápida

### 👤 **Gestión de Usuario**
- Sistema de autenticación completo (login/registro)
- Perfil de usuario personalizable
- Sesiones con expiración de 24 horas
- Gestión de preferencias personales

### 📅 **Agenda Personal**
- Calendario interactivo para eventos de moda
- Sistema de recordatorios personalizados
- Gestión de citas y eventos especiales
- Modal forms para agregar/editar eventos

### 🎨 **Personalización Avanzada**
- Sistema de preferencias de estilo
- Recomendaciones personalizadas
- Tallas y medidas personales
- Algoritmo de recomendación inteligente

## 🛠️ Tecnologías Utilizadas

### **Frontend**
- **HTML5** - Estructura semántica moderna
- **CSS3 Personalizado** - Framework CSS propio (luxe-styles.css)
- **JavaScript Vanilla** - Funcionalidades interactivas
- **LocalStorage** - Persistencia de datos del lado del cliente

### **Backend**
- **Node.js** - Servidor backend
- **Express.js** - Framework web
- **Supabase** - Base de datos PostgreSQL
- **CORS** - Configuración de acceso cruzado

### **Base de Datos**
- **PostgreSQL** (via Supabase)
- **Supabase REST API** - Interfaz de base de datos
- **Autenticación** - Sistema de usuarios integrado

## 📁 Estructura del Proyecto

```
Luxe Threads/
├── Frontend/
│   ├── index.html          # Página principal con carousel
│   ├── index2.html         # Catálogo de productos
│   ├── index3.html         # Preferencias de usuario
│   ├── index4.html         # Agenda/calendario
│   ├── index5.html         # Carrito de compras
│   ├── login.html          # Página de login
│   ├── register.html       # Página de registro
│   ├── luxe-styles.css     # Framework CSS personalizado
│   └── img/               # Recursos de imágenes
└── Backend/
    ├── server.js          # Servidor Express principal
    ├── database.js        # Configuración de Supabase
    ├── package.json       # Dependencias del backend
    └── .env              # Variables de entorno
```

## 🚀 Instalación y Configuración

### **Prerrequisitos**
- Node.js (v14 o superior)
- npm o yarn
- Cuenta de Supabase

### **1. Clonar el Repositorio**
```bash
git clone https://github.com/tu-usuario/luxe-threads.git
cd luxe-threads
```

### **2. Configurar Backend**
```bash
cd Backend
npm install
```

### **3. Configurar Variables de Entorno**
Crear archivo `.env` en la carpeta Backend:
```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
PORT=3000
```

### **4. Configurar Base de Datos**
Ejecutar en Supabase SQL Editor:
```sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  nombre VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **5. Iniciar el Servidor**
```bash
# Backend
cd Backend
npm start

# Frontend (servir archivos estáticos)
# Usar Live Server o similar para servir la carpeta Frontend
```

## 🌟 Funcionalidades Detalladas

### **Sistema de Autenticación**
- Registro con validación de email
- Login con persistencia de sesión
- Logout automático después de 24 horas
- Redirección automática según estado de autenticación

### **Catálogo de Productos**
- 20+ productos con imágenes reales
- Filtros por categoría y precio
- Ordenamiento múltiple
- Vista de cuadrícula y lista
- Sistema de paginación

### **Carrito de Compras**
- Gestión de cantidad de productos
- Cálculo automático de totales
- Sistema de códigos promocionales
- Cálculo de impuestos y envío
- Proceso de checkout completo

### **Sistema de Preferencias**
- Selección de estilos favoritos
- Gestión de tallas y medidas
- Recomendaciones basadas en preferencias
- Historial de compras y favoritos

### **Agenda Personal**
- Calendario mensual interactivo
- Gestión de eventos de moda
- Recordatorios personalizados
- Modal forms con validación

## 🎨 Diseño y UI/UX

- **Design System** completo con framework CSS personalizado
- **Responsive Design** que se adapta a todos los dispositivos
- **Dark/Light themes** para diferentes secciones
- **Animaciones suaves** y transiciones elegantes
- **Tipografía moderna** con Google Fonts
- **Paleta de colores** elegante y sofisticada

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (< 768px)

## 🔒 Seguridad

- Validación de datos en frontend y backend
- Sanitización de inputs
- Gestión segura de sesiones
- Variables de entorno para datos sensibles
- CORS configurado correctamente

## 🚀 Deploy

### **Frontend**
- Netlify, Vercel, GitHub Pages
- Servir archivos estáticos

### **Backend**
- Heroku, Railway, Render
- Variables de entorno configuradas

### **Base de Datos**
- Supabase (PostgreSQL managed)
- Backup automático incluido

## 🤝 Contribuir

1. Fork el proyecto
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para detalles.

## 📧 Contacto

**Luxe Threads Team**
- Email: info@luxethreads.com
- Teléfono: +1 234 567 8900

## 🙏 Agradecimientos

- Unsplash por las imágenes de productos
- Google Fonts por la tipografía
- Supabase por la infraestructura de base de datos
- La comunidad de desarrolladores por la inspiración

---

**Hecho con ❤️ para la comunidad de moda de lujo**
