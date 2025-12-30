// Importamos la base de datos y las funciones necesarias
import { db } from "./firebase-config.js";
import { collection, getDocs, doc, deleteDoc, orderBy, query } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const tableBody = document.getElementById('tableBody');

// FUNCIÓN 1: Cargar y mostrar los turnos
async function loadBookings() {
    tableBody.innerHTML = ''; // Limpiar tabla antes de cargar

    try {
        // Obtenemos los turnos ORDENADOS por fecha (lo más viejo primero)
        // Nota: Si orderBy falla por índices, quita esa parte y deja solo collection(db, "turnos")
        const q = query(collection(db, "turnos"), orderBy("fecha"), orderBy("hora"));
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((docSnap) => {
            const data = docSnap.data();
            const id = docSnap.id; // El ID del documento es vital para poder borrarlo después

            // Creamos la fila HTML
            const row = `
                <tr>
                    <td>${data.fecha}</td>
                    <td>${data.hora}</td>
                    <td><strong>${data.cliente}</strong></td>
                    <td>${data.telefono}</td>
                    <td>${data.servicio}</td>
                    <td>
                        <button class="btn-delete" data-id="${id}">Cancelar</button>
                    </td>
                </tr>
            `;
            
            // Inyectamos la fila en la tabla
            tableBody.innerHTML += row;
        });

        // Agregamos los eventos a los botones de eliminar
        addDeleteEvents();

    } catch (error) {
        console.error("Error al cargar turnos:", error);
        // Si falla el ordenamiento (requiere índice en Firebase), cargamos sin orden
        if (error.message.includes("The query requires an index")) {
            alert("Nota para el Dev: Firebase pide crear un índice para ordenar. Revisa la consola.");
        }
    }
}

// FUNCIÓN 2: Borrar turno
function addDeleteEvents() {
    const deleteButtons = document.querySelectorAll('.btn-delete');

    deleteButtons.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.target.getAttribute('data-id');
            
            // Confirmación simple
            if(confirm("¿Estás seguro de que quieres cancelar este turno?")) {
                try {
                    // Borramos el documento en Firebase usando su ID
                    await deleteDoc(doc(db, "turnos", id));
                    
                    // Recargamos la tabla para que desaparezca
                    alert("Turno cancelado correctamente");
                    loadBookings();
                } catch (error) {
                    console.error("Error al eliminar:", error);
                    alert("No se pudo eliminar el turno");
                }
            }
        });
    });
}

// Iniciamos la carga al abrir la página
document.addEventListener('DOMContentLoaded', loadBookings);