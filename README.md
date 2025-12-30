# 📅 AgendaMaster - Sistema de Gestión de Turnos y Reservas

Plataforma web completa para la gestión de citas en tiempo real. Diseñada para **barberías, consultorios médicos, canchas deportivas** y cualquier negocio que necesite organizar su agenda de forma automatizada.

El sistema permite a los clientes reservar turnos visualmente y ofrece a los dueños un panel de administración seguro para gestionar el negocio.

## 🚀 Demo en vivo
[Ver Sistema Funcionando](https://ivan0410-coder.github.io/agenda-master/)

---

## 🔐 Credenciales de Acceso (Admin Demo)
Para probar el **Panel de Administración**, usa estas credenciales en el Login:
* **Email:** `admin@test.com`
* **Contraseña:** `123456` *(O las que hayas configurado en tu Firebase)*

---

## 🛠 Stack Tecnológico

Este proyecto fue construido con una arquitectura **Serverless** utilizando Firebase como Backend-as-a-Service (BaaS).

* **Frontend:** HTML5 Semántico, CSS3 (Diseño Responsivo), JavaScript (ES6+ Modules).
* **Backend & Base de Datos:** **Firebase Firestore** (NoSQL en tiempo real).
* **Seguridad / Auth:** **Firebase Authentication** (Sistema de login persistente).
* **Librerías:** [FullCalendar.js](https://fullcalendar.io/) para la interfaz visual del calendario.

---

## ✨ Funcionalidades Clave

### 👤 Para el Cliente (Público)
* **Calendario Interactivo:** Visualización de días disponibles.
* **Validación de Turnos:** El sistema verifica en tiempo real contra la base de datos si el horario elegido ya está ocupado antes de confirmar (evita "doble reserva").
* **Interfaz Modal:** Formulario de reserva emergente limpio y rápido.

### 🛡️ Para el Administrador (Privado)
* **Login Seguro:** Sistema de autenticación que protege las rutas críticas (`auth.js`). Si intentas entrar a `/admin.html` sin loguearte, te expulsa.
* **Dashboard de Gestión:** Tabla completa con todos los turnos reservados.
* **Control Total:** Posibilidad de **cancelar/eliminar** turnos directamente desde el panel, actualizando la disponibilidad al instante.

---

## 📂 Estructura del Proyecto

```text
AgendaMaster/
├── css/
│   └── style.css       # Estilos globales y variables CSS
├── js/
│   ├── app.js          # Lógica del cliente (Calendario + Reserva)
│   ├── admin.js        # Lógica del panel (Cargar tabla + Borrar)
│   ├── auth.js         # Guardián de seguridad (Login/Logout/Protección)
│   └── firebase-config.js # Conexión a Firebase
├── index.html          # Vista del Cliente
├── login.html          # Acceso Admin
└── admin.html          # Panel de Control (Protegido)
