import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

// A. LÓGICA DE LOGIN (Solo funciona si existe el formulario de login)
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const btn = document.querySelector('button');

        try {
            btn.textContent = "Verificando...";
            // Intentamos loguear con Firebase
            await signInWithEmailAndPassword(auth, email, password);
            
            // Si funciona, redirigimos al panel
            window.location.href = "admin.html";
            
        } catch (error) {
            console.error(error);
            alert("❌ Acceso denegado: Usuario o contraseña incorrectos.");
            btn.textContent = "Ingresar";
        }
    });
}

// B. LÓGICA DE PROTECCIÓN (El Guardián)
// Esto se ejecuta en TODAS las páginas que tengan este script
onAuthStateChanged(auth, (user) => {
    // Obtenemos el nombre del archivo actual
    const path = window.location.pathname;
    const isLogin = path.includes('login.html');
    const isAdmin = path.includes('admin.html');

    if (user) {
        // SI ESTÁ LOGUEADO:
        console.log("Usuario conectado:", user.email);
        
        if (isLogin) {
            // Si ya está logueado y quiere entrar al login, lo mandamos directo al admin
            window.location.href = "admin.html";
        }
    } else {
        // SI NO ESTÁ LOGUEADO (Visitante):
        if (isAdmin) {
            // ¡ALERTA! Intruso en el admin. Lo sacamos.
            alert("🔒 Debes iniciar sesión para ver esta página.");
            window.location.href = "login.html";
        }
    }
});

// C. CERRAR SESIÓN
// Buscamos si hay un botón de logout (lo pondremos en el admin.html)
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        await signOut(auth);
        alert("Sesión cerrada 👋");
        window.location.href = "login.html";
    });
}