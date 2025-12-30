// js/app.js

// 1. IMPORTACIONES
// OJO: Importamos herramientas de búsqueda (query, where, getDocs)
import { db } from "./firebase-config.js";
import { collection, addDoc, query, where, getDocs } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

document.addEventListener('DOMContentLoaded', function() {
    
    // VARIABLES DEL DOM
    const calendarEl = document.getElementById('calendar');
    const modal = document.getElementById('bookingModal');
    const modalTitle = document.getElementById('modalTitle');
    const selectedDateInput = document.getElementById('selectedDate');
    const closeModal = document.querySelector('.close');
    const bookingForm = document.getElementById('bookingForm');

    // CONFIGURACIÓN DEL CALENDARIO
    const calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        locale: 'es',
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek'
        },
        dateClick: function(info) {
            const clickedDate = new Date(info.dateStr);
            const today = new Date();
            today.setHours(0,0,0,0);

            if (clickedDate < today) {
                alert("No puedes reservar en el pasado ⏳");
                return;
            }
            openModal(info.dateStr);
        }
    });

    calendar.render();

    // FUNCIONES DEL MODAL
    function openModal(dateStr) {
        modal.style.display = 'block';
        modalTitle.textContent = `Reservar para el: ${dateStr}`;
        selectedDateInput.value = dateStr;
    }

    closeModal.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };

    // --- LÓGICA DE GUARDADO (AQUÍ ESTÁ LA MAGIA) ---
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById('name').value;
        const telefono = document.getElementById('phone').value;
        const hora = document.getElementById('time').value;
        const servicio = document.getElementById('service').value;
        const fecha = document.getElementById('selectedDate').value;
        
        const btn = document.querySelector('.btn-confirm');
        const originalText = btn.textContent;
        btn.textContent = "Verificando disponibilidad...";
        btn.disabled = true;

        try {
            // PASO 1: PREGUNTAR A FIREBASE
            // "Busca en la colección 'turnos' donde la fecha sea X y la hora sea Y"
            const q = query(collection(db, "turnos"), 
                where("fecha", "==", fecha),
                where("hora", "==", hora)
            );

            // Ejecutamos la búsqueda
            const querySnapshot = await getDocs(q);

            // PASO 2: VERIFICAR RESULTADO
            if (!querySnapshot.empty) {
                // Si la búsqueda trajo algo, es que YA ESTÁ OCUPADO
                alert(`⚠️ Lo sentimos, el horario de las ${hora} ya está reservado por otro cliente. Por favor elige otro.`);
                return; // Cortamos aquí. No sigue el código.
            }

            // PASO 3: SI LLEGAMOS AQUÍ, ESTÁ LIBRE -> GUARDAMOS
            await addDoc(collection(db, "turnos"), {
                cliente: nombre,
                telefono: telefono,
                fecha: fecha,
                hora: hora,
                servicio: servicio,
                estado: "pendiente"
            });

            alert(`✅ ¡Turno confirmado! Te esperamos el ${fecha} a las ${hora}`);
            modal.style.display = 'none';
            bookingForm.reset();

        } catch (error) {
            console.error("Error:", error);
            alert("❌ Ocurrió un error técnico.");
        } finally {
            btn.textContent = "Confirmar Turno";
            btn.disabled = false;
        }
    });
});