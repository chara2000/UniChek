# UniCheck - Sistema de Control de Asistencia

Sistema moderno de control de asistencia para **UNICOMFACAUCA** con animaciones 3D, códigos QR y firmas digitales.

## 🎨 Características

### ✨ Diseño UX/UI
- **Animaciones 3D** con Framer Motion
- **Gradientes vibrantes** con colores institucionales
- **Glassmorphism** y efectos visuales modernos
- **Responsive design** para todos los dispositivos
- **Transiciones suaves** y efectos de hover

### 👥 Roles

#### 👨‍🎓 Estudiante
- Toma de asistencia con código QR
- Firma digital en canvas HTML5
- Registro de nuevos estudiantes
- Acceso mediante código QR

#### 👨‍💼 Administrador
- Dashboard con estadísticas en tiempo real
- Gestión de listas de asistencia
- Generación y descarga de códigos QR
- Base de estudiantes con filtros avanzados
- Exportación de reportes a PDF con firmas
- Sistema de notificaciones en tiempo real

### 🔧 Funcionalidades Técnicas
- Generación de códigos QR únicos
- Canvas de firma digital (soporte táctil)
- Exportación PDF con firmas embebidas
- Notificaciones toast con auto-eliminación
- Simulación de envío de correos

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Preview de producción
npm run preview
```

## 🔐 Credenciales

### Administrador
- **Usuario:** `admin`
- **Contraseña:** `admin123`

### Estudiantes de Prueba
- **CC:** `1234567890` - Juan Carlos Rodríguez Pérez
- **CC:** `9876543210` - María Fernanda González Torres
- **TI:** `1122334455` - Carlos Alberto Muñoz Silva
- **CC:** `5544332211` - Ana María López Reyes

## 🎨 Colores Institucionales

### UNICOMFACAUCA
- **Azul Principal:** `#004991`
- **Azul Claro:** `#009FE3`
- **Verde Lima:** `#BCCF00`
- **Naranja:** `#F08300`
- **Amarillo:** `#FCBF00`

### Interfaz
- **Naranja Principal:** `#FF6B35`
- **Naranja Degradado:** `#F7931E`
- **Naranja Claro:** `#FFA64D`

## 📁 Estructura del Proyecto

```
UniCheck/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Header.jsx
│   │   ├── NotificationPanel.jsx
│   │   ├── StatCard.jsx
│   │   ├── SignatureCanvas.jsx
│   │   ├── AttendanceForm.jsx
│   │   ├── RegisterForm.jsx
│   │   ├── SuccessModal.jsx
│   │   ├── ListManagement.jsx
│   │   ├── ReportsSection.jsx
│   │   └── StudentsSection.jsx
│   ├── pages/               # Páginas principales
│   │   ├── LoginPage.jsx
│   │   ├── StudentDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── context/             # Context API
│   │   └── AppContext.jsx
│   ├── router/              # Enrutamiento
│   │   └── Router.jsx
│   ├── utils/               # Utilidades
│   │   ├── qr.js
│   │   └── pdf.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🛠️ Tecnologías

- **React 18** - Framework UI
- **Vite** - Build tool
- **Tailwind CSS** - Estilos
- **Framer Motion** - Animaciones 3D
- **Lucide React** - Iconos
- **QRCode** - Generación de QR
- **jsPDF** - Exportación PDF
- **html2canvas** - Captura de canvas

## 📱 Uso

### Para Estudiantes

1. **Acceso Presencial:**
   - Click en "Ingresar Presencial"
   - Seleccionar tipo de documento
   - Ingresar número de documento
   - Buscar estudiante
   - Firmar en el canvas
   - Confirmar asistencia

2. **Acceso por QR:**
   - Escanear código QR del profesor
   - Ingresar PIN de la lista
   - Seguir el mismo proceso

### Para Administradores

1. **Login:**
   - Usuario: `admin`
   - Contraseña: `admin123`

2. **Crear Lista:**
   - Ir a "Gestionar Listas"
   - Click en "Crear Nueva Lista"
   - Completar formulario
   - Generar y descargar QR

3. **Ver Reportes:**
   - Ir a "Reportes"
   - Seleccionar lista
   - Exportar PDF con firmas

4. **Gestionar Estudiantes:**
   - Ir a "Estudiantes"
   - Usar filtros de búsqueda
   - Ver información completa

## 🔮 Próximas Mejoras

- [ ] Integración con Supabase
- [ ] Autenticación real con JWT
- [ ] Base de datos PostgreSQL
- [ ] Notificaciones push en tiempo real
- [ ] Gráficos estadísticos avanzados
- [ ] Exportación a Excel
- [ ] API REST completa
- [ ] Modo offline con PWA

## 📄 Licencia

Este proyecto es propiedad de UNICOMFACAUCA.

## 👨‍💻 Desarrollo

Sistema desarrollado con enfoque en:
- **UX/UI moderna** con animaciones 3D
- **Performance** optimizado
- **Accesibilidad** y usabilidad
- **Código limpio** y mantenible

---

**UniCheck** - Sistema de Control de Asistencia para UNICOMFACAUCA 🎓

# UniChek
# UniChek
