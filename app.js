// 1. Obtener los elementos del DOM que vamos a manipular
const botonModo = document.getElementById('toggle-mode');
const body = document.body;

// Nombre de la clase que usamos en CSS para el modo oscuro
const CLASE_DARK_MODE = 'dark-mode'; 
// Clave para guardar la preferencia en el navegador
const STORAGE_KEY = 'themePreference'; 

// --- A. Función para aplicar o quitar la clase y guardar la preferencia ---
function toggleDarkMode() {
    // 1. Alterna la clase 'dark-mode' en el body
    body.classList.toggle(CLASE_DARK_MODE);

    // 2. Verifica si el modo oscuro está activo DESPUÉS del toggle
    if (body.classList.contains(CLASE_DARK_MODE)) {
        // Guarda la preferencia en el localStorage como 'dark'
        localStorage.setItem(STORAGE_KEY, 'dark');
        botonModo.textContent = 'Modo Claro'; // Cambia el texto del botón
    } else {
        // Si no está activo, guarda la preferencia como 'light'
        localStorage.setItem(STORAGE_KEY, 'light');
        botonModo.textContent = 'Modo Oscuro'; // Cambia el texto del botón
    }
}

// --- B. Función para cargar la preferencia al cargar la página ---
function loadPreference() {
    // 1. Obtener la preferencia guardada en el navegador
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    // 2. Si la preferencia existe y es 'dark', aplicar la clase
    if (savedTheme === 'dark') {
        body.classList.add(CLASE_DARK_MODE);
        botonModo.textContent = 'Modo Claro'; // Asegurar que el botón muestre el texto correcto
    } else {
        // Si no hay nada guardado o es 'light', dejar en modo claro (default)
        botonModo.textContent = 'Modo Oscuro';
    }
}


// --- C. Asignación de Eventos ---

// 1. Ejecutar la función para cargar la preferencia cuando la página esté lista
window.addEventListener('load', loadPreference);

// 2. Asignar la función toggleDarkMode al evento click del botón
botonModo.addEventListener('click', toggleDarkMode);