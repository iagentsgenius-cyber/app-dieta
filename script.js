// Esperar a que todo el HTML esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // --- EL CONTENIDO DE NUESTRA APP ---
    // (Solo rellenamos el Día 1. El resto es para mostrar cómo crecerá)
    const planData = {
        dia1: {
            comidas: {
                desayuno: "Tostada de pan integral con aguacate y un huevo cocido.",
                almuerzo: "Ensalada grande de pollo a la plancha con espinacas, tomate y pepino.",
                cena: "Salmón al horno con espárragos y quinoa."
            },
            ejercicios: [
                "30 segundos de Plancha abdominal",
                "20 Crunches (abdominales)",
                "15 Elevaciones de piernas",
                "Repetir 3 veces"
            ]
        },
        dia2: { // Contenido de ejemplo para el futuro
            comidas: { desayuno: "...", almuerzo: "...", cena: "..." },
            ejercicios: ["...", "..."]
        },
        dia3: {
            comidas: { desayuno: "...", almuerzo: "...", cena: "..." },
            ejercicios: ["...", "..."]
        },
        dia4: {
            comidas: { desayuno: "...", almuerzo: "...", cena: "..." },
            ejercicios: ["...", "..."]
        },
        dia5: {
            comidas: { desayuno: "...", almuerzo: "...", cena: "..." },
            ejercicios: ["...", "..."]
        },
        dia6: {
            comidas: { desayuno: "...", almuerzo: "...", cena: "..." },
            ejercicios: ["...", "..."]
        },
        dia7: {
            comidas: { desayuno: "...", almuerzo: "...", cena: "..." },
            ejercicios: ["...", "..."]
        }
    };

    // --- LA LÓGICA DE LA APP ---
    const daySelector = document.getElementById('day-selector');
    const contentArea = document.getElementById('content-area');

    // Función para mostrar el contenido de un día
    function displayDay(dayKey) {
        const dayData = planData[dayKey];
        
        contentArea.innerHTML = `
            <div class="card">
                <h2>Plan de Comidas</h2>
                <ul>
                    <li><strong>Desayuno:</strong> ${dayData.comidas.desayuno}</li>
                    <li><strong>Almuerzo:</strong> ${dayData.comidas.almuerzo}</li>
                    <li><strong>Cena:</strong> ${dayData.comidas.cena}</li>
                </ul>
            </div>
            <div class="card">
                <h2>Ejercicios del Día</h2>
                <ul>
                    ${dayData.ejercicios.map(ejercicio => `<li>${ejercicio}</li>`).join('')}
                </ul>
            </div>
        `;
        
        // Actualizar el botón activo
        document.querySelectorAll('.day-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.day === dayKey) {
                btn.classList.add('active');
            }
        });
    }

    // Crear los botones para cada día
    for (let i = 1; i <= 7; i++) {
        const dayKey = `dia${i}`;
        const button = document.createElement('button');
        button.className = 'day-btn';
        button.textContent = `Día ${i}`;
        button.dataset.day = dayKey;
        button.addEventListener('click', () => displayDay(dayKey));
        daySelector.appendChild(button);
    }

    // --- INICIO DE LA APP ---
    // Mostrar el Día 1 por defecto al cargar la página
    displayDay('dia1');
});