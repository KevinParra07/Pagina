// Variables para almacenamiento en Firebase
let currentUser = null;
let messages = [];
let recuerdos = [];
let plans = [];
let peliculas = [];

// Configuración de Firebase (debes reemplazar con tu propia configuración después de crear un proyecto en Firebase)
const firebaseConfig = {
    // DEBES REMPLAZAR ESTOS VALORES CON LOS DE TU PROPIO PROYECTO FIREBASE
  apiKey: "AIzaSyDy2fZEqzhMz7uddCf72kq4n194Gp9aO8U",
  authDomain: "mi-espacio-compartido-8b249.firebaseapp.com",
  databaseURL: "https://mi-espacio-compartido-8b249-default-rtdb.firebaseio.com",
  projectId: "mi-espacio-compartido-8b249",
  storageBucket: "mi-espacio-compartido-8b249.firebasestorage.app",
  messagingSenderId: "325504885350",
  appId: "1:325504885350:web:a54a5a607a4b69b44443a7"
};

// Inicializar Firebase
let database;

// Función para inicializar Firebase
async function initializeFirebase() {
    try {
        // Cargar el SDK de Firebase dinámicamente
        await loadFirebaseSDKs();

        // Inicializar la app
        const app = firebase.initializeApp(firebaseConfig);

        // Obtener referencia a la base de datos
        database = firebase.database();

        console.log("Firebase inicializado correctamente");

        // Cargar datos iniciales desde Firebase
        await loadDataFromFirebase();

        // Configurar listeners para actualizaciones en tiempo real
        setupRealTimeListeners();
    } catch (error) {
        console.error("Error al inicializar Firebase:", error);
        alert("Error al conectar con la base de datos. Asegúrate de configurar correctamente Firebase.");
    }
}

// Función para cargar los SDKs de Firebase dinámicamente
function loadFirebaseSDKs() {
    return new Promise((resolve, reject) => {
        // Verificar si ya están cargados
        if (typeof firebase !== 'undefined' && firebase.app) {
            resolve();
            return;
        }

        // Crear elementos script
        const firebaseAppScript = document.createElement('script');
        firebaseAppScript.src = 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js';

        const firebaseDatabaseScript = document.createElement('script');
        firebaseDatabaseScript.src = 'https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js';

        firebaseAppScript.onload = () => {
            firebaseDatabaseScript.onload = () => {
                setTimeout(resolve, 500); // Pequeño delay para asegurar la carga completa
            };
            document.head.appendChild(firebaseDatabaseScript);
        };

        firebaseAppScript.onerror = reject;
        firebaseDatabaseScript.onerror = reject;

        document.head.appendChild(firebaseAppScript);
    });
}

// Función para cargar datos desde Firebase
async function loadDataFromFirebase() {
    if (!database) {
        console.error("Firebase no está inicializado");
        return;
    }

    try {
        // Cargar mensajes
        const messagesSnapshot = await database.ref('messages').once('value');
        messages = messagesSnapshot.val() || [];
        // Convertir objeto a array si es necesario
        if (messages && typeof messages === 'object' && !Array.isArray(messages)) {
            messages = Object.values(messages);
        }

        // Cargar recuerdos
        const recuerdosSnapshot = await database.ref('recuerdos').once('value');
        recuerdos = recuerdosSnapshot.val() || [];
        // Convertir objeto a array si es necesario
        if (recuerdos && typeof recuerdos === 'object' && !Array.isArray(recuerdos)) {
            recuerdos = Object.values(recuerdos);
        }

        // Cargar planes
        const plansSnapshot = await database.ref('plans').once('value');
        plans = plansSnapshot.val() || [];
        // Convertir objeto a array si es necesario
        if (plans && typeof plans === 'object' && !Array.isArray(plans)) {
            plans = Object.values(plans);
        }

        // Cargar películas
        const peliculasSnapshot = await database.ref('peliculas').once('value');
        peliculas = peliculasSnapshot.val() || [];
        // Convertir objeto a array si es necesario
        if (peliculas && typeof peliculas === 'object' && !Array.isArray(peliculas)) {
            peliculas = Object.values(peliculas);
        }

        console.log("Datos cargados desde Firebase");
    } catch (error) {
        console.error("Error al cargar datos desde Firebase:", error);
    }
}

// Función para configurar listeners en tiempo real
function setupRealTimeListeners() {
    if (!database) {
        console.error("Firebase no está inicializado");
        return;
    }

    // Listener para mensajes
    database.ref('messages').on('value', (snapshot) => {
        const data = snapshot.val() || [];
        if (typeof data === 'object' && !Array.isArray(data)) {
            messages = Object.values(data);
        } else {
            messages = data;
        }
        // Actualizar interfaz si estamos en la sección de mensajes
        if (document.getElementById('mensajes').classList.contains('active')) {
            loadMessages();
        }
        updateStats();
    });

    // Listener para recuerdos
    database.ref('recuerdos').on('value', (snapshot) => {
        const data = snapshot.val() || [];
        if (typeof data === 'object' && !Array.isArray(data)) {
            recuerdos = Object.values(data);
        } else {
            recuerdos = data;
        }
        // Actualizar interfaz si estamos en la sección de recuerdos
        if (document.getElementById('recuerdos').classList.contains('active')) {
            loadRecuerdos();
        }
        updateStats();
    });

    // Listener para planes
    database.ref('plans').on('value', (snapshot) => {
        const data = snapshot.val() || [];
        if (typeof data === 'object' && !Array.isArray(data)) {
            plans = Object.values(data);
        } else {
            plans = data;
        }
        // Actualizar interfaz si estamos en la sección de planes
        if (document.getElementById('planes').classList.contains('active')) {
            loadPlans();
        }
        updateStats();
    });

    // Listener para películas
    database.ref('peliculas').on('value', (snapshot) => {
        const data = snapshot.val() || [];
        if (typeof data === 'object' && !Array.isArray(data)) {
            peliculas = Object.values(data);
        } else {
            peliculas = data;
        }
        // Actualizar interfaz si estamos en la sección de películas
        if (document.getElementById('peliculas').classList.contains('active')) {
            loadPeliculas();
        }
        updateStats();
    });
}

// Mapeo de IDs de usuario a nombres reales
const userNames = {
    'usuario1': 'Natalia Bejarano',
    'usuario2': 'Kevin Parra'
};

// Mapeo de IDs de usuario a apodos
const userNicknames = {
    'usuario1': 'Mi esposa hermosa❤️‍🩹',
    'usuario2': 'Mi esposo hermoso❤️‍🩹'
};

// Función para obtener el nombre real del usuario
function getRealUserName(userId) {
    return userNames[userId] || userId;
}

// Función para obtener el apodo del usuario
function getUserNickname(userId) {
    return userNicknames[userId] || userId;
}

// Función para migrar datos antiguos y agregar nombres reales
function migrateData() {
    // Migrar mensajes
    messages = messages.map(message => {
        if (!message.senderName) {
            message.senderName = getRealUserName(message.sender);
        }
        if (!message.senderNickname) {
            message.senderNickname = getUserNickname(message.sender);
        }
        return message;
    });

    // Migrar recuerdos
    recuerdos = recuerdos.map(recuerdo => {
        if (!recuerdo.uploaderName) {
            recuerdo.uploaderName = getRealUserName(recuerdo.uploader);
        }
        if (!recuerdo.descripcion) {
            recuerdo.descripcion = '';
        }
        return recuerdo;
    });

    // Migrar planes
    plans = plans.map(plan => {
        if (!plan.createdByName) {
            plan.createdByName = getRealUserName(plan.createdBy);
        }
        return plan;
    });

    // Migrar películas
    peliculas = peliculas.map(pelicula => {
        if (!pelicula.createdByName) {
            pelicula.createdByName = getRealUserName(pelicula.createdBy);
        }
        return pelicula;
    });

    // Inicializar contadores de última visita si no existen
    if (!localStorage.getItem('lastSeenCounts')) {
        const initialCounts = {
            mensajes: messages.length,
            recuerdos: recuerdos.length,
            planes: plans.filter(plan => !plan.completed).length,
            peliculas: peliculas.filter(p => !p.vista).length
        };
        localStorage.setItem('lastSeenCounts', JSON.stringify(initialCounts));
    }

    // Guardar los datos actualizados
    localStorage.setItem('messages', JSON.stringify(messages));
    localStorage.setItem('recuerdos', JSON.stringify(recuerdos));
    localStorage.setItem('plans', JSON.stringify(plans));
    localStorage.setItem('peliculas', JSON.stringify(peliculas));
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    migrateData(); // Migrar datos existentes

    // Check if user is already logged in
    if (currentUser) {
        // Show main panel if user is logged in
        document.getElementById('login-screen').classList.remove('active');
        document.getElementById('main-panel').classList.add('active');
        document.getElementById('welcome-message').textContent = `Bienvenido, ${getRealUserName(currentUser)}`;

        // Show the inicio section by default
        showSection('inicio');
    }

    loadInitialData();
}

function setupEventListeners() {
    // Eventos de login
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Eventos de logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Eventos de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);

            // Actualizar clase activa
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Eventos de mensajes
    const sendMessageBtn = document.getElementById('send-message');
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendMessage);
    }

    // Eventos de recuerdos
    const addRecuerdoBtn = document.getElementById('add-recuerdo');
    if (addRecuerdoBtn) {
        addRecuerdoBtn.addEventListener('click', addRecuerdo);
    }

    // Eventos de planes
    const addPlanBtn = document.getElementById('add-plan');
    if (addPlanBtn) {
        addPlanBtn.addEventListener('click', addPlan);
    }

    // Eventos de películas y series
    const addPeliculaBtn = document.getElementById('add-pelicula');
    if (addPeliculaBtn) {
        addPeliculaBtn.addEventListener('click', addPelicula);
    }
}

function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Validación simple (en una aplicación real, esto sería más seguro)
    if (username && password === '010718') {
        currentUser = username;
        localStorage.setItem('currentUser', username); // Save user to localStorage
        document.getElementById('login-screen').classList.remove('active');
        document.getElementById('main-panel').classList.add('active');
        document.getElementById('welcome-message').textContent = `Bienvenido, ${getRealUserName(username)}`;

        // Mostrar la sección de inicio por defecto
        showSection('inicio');
    } else {
        alert('Por favor ingresa un usuario y contraseña válidos (contraseña: 010718)');
    }
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser'); // Remove user from localStorage
    document.getElementById('main-panel').classList.remove('active');
    document.getElementById('login-screen').classList.add('active');

    // Limpiar campos de login
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
}

function showSection(sectionId) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar la sección seleccionada
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');

        // Cargar datos específicos según la sección
        switch(sectionId) {
            case 'mensajes':
                loadMessages();
                break;
            case 'recuerdos':
                loadRecuerdos();
                break;
            case 'planes':
                loadPlans();
                break;
            case 'peliculas':
                loadPeliculas();
                break;
        }
    }
}

function loadInitialData() {
    updateStats();
}

function updateStats() {
    document.getElementById('mensaje-count').textContent = messages.length;
    document.getElementById('recuerdo-count').textContent = recuerdos.length;
    document.getElementById('plan-count').textContent = plans.filter(plan => !plan.completed).length;
    document.getElementById('pelicula-count').textContent = peliculas.filter(p => !p.vista).length;

    // Update notification indicators
    updateNotificationIndicators();
}

// Function to update notification indicators
function updateNotificationIndicators() {
    // Check for new items since last visit (using localStorage to track last seen counts)
    const lastSeenCounts = JSON.parse(localStorage.getItem('lastSeenCounts')) || {};

    // Get current counts
    const currentCounts = {
        mensajes: messages.length,
        recuerdos: recuerdos.length,
        planes: plans.filter(plan => !plan.completed).length,
        peliculas: peliculas.filter(p => !p.vista).length
    };

    // Update notification indicators
    updateNotificationIndicator('mensajes', lastSeenCounts.mensajes || 0, currentCounts.mensajes);
    updateNotificationIndicator('recuerdos', lastSeenCounts.recuerdos || 0, currentCounts.recuerdos);
    updateNotificationIndicator('planes', lastSeenCounts.planes || 0, currentCounts.planes);
    updateNotificationIndicator('peliculas', lastSeenCounts.peliculas || 0, currentCounts.peliculas);

    // Also update the home page notification indicators
    updateHomePageNotificationIndicators();

    // Save current counts as last seen
    localStorage.setItem('lastSeenCounts', JSON.stringify(currentCounts));
}

// Function to update individual notification indicator
function updateNotificationIndicator(section, lastCount, currentCount) {
    const navLink = document.querySelector(`.nav-link[data-section="${section}"]`);
    if (!navLink) return;

    // Remove existing notification indicator
    const existingBadge = navLink.querySelector('.notification-badge');
    if (existingBadge) {
        existingBadge.remove();
    }

    // Add notification indicator if there are new items
    if (currentCount > lastCount) {
        const badge = document.createElement('span');
        badge.className = 'notification-badge';
        badge.textContent = currentCount - lastCount > 99 ? '99+' : currentCount - lastCount;
        badge.title = `Hay ${currentCount - lastCount} nuevo(s) elemento(s)`;
        navLink.appendChild(badge);
    }
}

// Function to update notification indicators on the home page
function updateHomePageNotificationIndicators() {
    const lastSeenCounts = JSON.parse(localStorage.getItem('lastSeenCounts')) || {};

    // Get current counts
    const currentCounts = {
        mensajes: messages.length,
        recuerdos: recuerdos.length,
        planes: plans.filter(plan => !plan.completed).length,
        peliculas: peliculas.filter(p => !p.vista).length
    };

    // Update the stat cards on the home page with notification indicators
    updateStatCardNotification('mensaje-count', lastSeenCounts.mensajes || 0, currentCounts.mensajes);
    updateStatCardNotification('recuerdo-count', lastSeenCounts.recuerdos || 0, currentCounts.recuerdos);
    updateStatCardNotification('plan-count', lastSeenCounts.planes || 0, currentCounts.planes);
    updateStatCardNotification('pelicula-count', lastSeenCounts.peliculas || 0, currentCounts.peliculas);
}

// Function to update notification indicator on stat cards
function updateStatCardNotification(elementId, lastCount, currentCount) {
    const countElement = document.getElementById(elementId);
    if (!countElement) return;

    // Remove existing notification indicator
    const existingNotification = countElement.querySelector('.home-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Add notification indicator if there are new items
    if (currentCount > lastCount) {
        const newCount = currentCount - lastCount;
        if (newCount > 0) {
            const notification = document.createElement('sup');
            notification.className = 'home-notification';
            notification.textContent = ` (+${newCount})`;
            notification.style.color = '#ff4757';
            notification.style.fontWeight = 'bold';
            notification.title = `¡${newCount} nuevo(s) elemento(s)!`;
            countElement.appendChild(notification);
        }
    }
}

// Funcionalidad de mensajes
async function sendMessage() {
    const messageInput = document.getElementById('new-message');
    const content = messageInput.value.trim();

    if (content) {
        const newMessage = {
            id: Date.now(),
            sender: currentUser,
            senderName: getRealUserName(currentUser),
            senderNickname: getUserNickname(currentUser),
            content: content,
            timestamp: new Date().toLocaleString()
        };

        messages.push(newMessage);

        // Guardar en Firebase
        if (database) {
            try {
                await database.ref('messages').push(newMessage);
                console.log("Mensaje guardado en Firebase");
            } catch (error) {
                console.error("Error al guardar mensaje en Firebase:", error);
                // También guardar en localStorage como respaldo
                localStorage.setItem('messages', JSON.stringify(messages));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('messages', JSON.stringify(messages));
        }

        messageInput.value = '';
        loadMessages();
        updateStats();

        // Show notification for new message
        showNewActivityNotification('mensaje');
    }
}

// Function to show notification for new activity
function showNewActivityNotification(type) {
    // This could be expanded to show actual notifications
    // For now, we'll just make sure the notification indicator updates
}

function loadMessages() {
    const messagesContainer = document.getElementById('messages-list');
    if (!messagesContainer) return;

    messagesContainer.innerHTML = '';

    messages.forEach(message => {
        const messageElement = document.createElement('div');
        messageElement.className = 'message-item';
        messageElement.innerHTML = `
            <div class="message-header">
                <span>${message.senderNickname || message.senderName || message.sender}</span>
                <div>
                    <span>${message.timestamp}</span>
                    <button class="delete-btn" onclick="deleteMessage(${message.id})" title="Eliminar mensaje">🗑️</button>
                </div>
            </div>
            <div class="message-content">${message.content}</div>
        `;
        messagesContainer.appendChild(messageElement);
    });
}

// Funcionalidad de recuerdos
async function addRecuerdo() {
    const fileInput = document.getElementById('upload-recuerdo');
    const files = fileInput.files;

    if (files.length > 0) {
        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = async function(e) {
                // Pedir al usuario que ingrese una descripción
                const descripcion = prompt(`Ingresa una descripción para "${file.name}":`);

                const newRecuerdo = {
                    id: Date.now(), // Using just Date.now() to ensure consistent numeric ID
                    fileName: file.name,
                    fileType: file.type,
                    fileData: e.target.result,
                    uploader: currentUser,
                    uploaderName: getRealUserName(currentUser),
                    descripcion: descripcion || '', // Si no se ingresa descripción, dejar vacío
                    uploadDate: new Date().toLocaleString()
                };

                recuerdos.push(newRecuerdo);

                // Guardar en Firebase
                if (database) {
                    try {
                        await database.ref('recuerdos').push(newRecuerdo);
                        console.log("Recuerdo guardado en Firebase");
                    } catch (error) {
                        console.error("Error al guardar recuerdo en Firebase:", error);
                        // También guardar en localStorage como respaldo
                        localStorage.setItem('recuerdos', JSON.stringify(recuerdos));
                    }
                } else {
                    // Si Firebase no está disponible, usar localStorage como respaldo
                    localStorage.setItem('recuerdos', JSON.stringify(recuerdos));
                }

                // Update notification indicators after adding
                setTimeout(updateNotificationIndicators, 100);
            };
            reader.readAsDataURL(file);
        });

        fileInput.value = '';
        loadRecuerdos();
        updateStats();
    }
}

function loadRecuerdos() {
    const recuerdosContainer = document.getElementById('recuerdos-grid');
    if (!recuerdosContainer) return;

    recuerdosContainer.innerHTML = '';

    recuerdos.forEach(recuerdo => {
        const recuerdoElement = document.createElement('div');
        recuerdoElement.className = 'recuerdo-item';

        if (recuerdo.fileType.startsWith('image/')) {
            recuerdoElement.innerHTML = `
                <div class="recuerdo-header">
                    <button class="delete-btn" onclick="deleteRecuerdo('${recuerdo.id}')" title="Eliminar recuerdo">🗑️</button>
                </div>
                <img src="${recuerdo.fileData}" alt="${recuerdo.fileName}" class="recuerdo-media">
                <div class="recuerdo-info">
                    <p class="description-text">${recuerdo.descripcion ? `"${recuerdo.descripcion}"` : recuerdo.fileName}</p>
                    <small>Subido por: ${recuerdo.uploaderName || recuerdo.uploader} (${recuerdo.uploadDate})</small>
                </div>
            `;
        } else if (recuerdo.fileType.startsWith('video/')) {
            recuerdoElement.innerHTML = `
                <div class="recuerdo-header">
                    <button class="delete-btn" onclick="deleteRecuerdo('${recuerdo.id}')" title="Eliminar recuerdo">🗑️</button>
                </div>
                <video controls class="recuerdo-media">
                    <source src="${recuerdo.fileData}" type="${recuerdo.fileType}">
                    Tu navegador no soporta videos.
                </video>
                <div class="recuerdo-info">
                    <p class="description-text">${recuerdo.descripcion ? `"${recuerdo.descripcion}"` : recuerdo.fileName}</p>
                    <small>Subido por: ${recuerdo.uploaderName || recuerdo.uploader} (${recuerdo.uploadDate})</small>
                </div>
            `;
        } else {
            recuerdoElement.innerHTML = `
                <div class="recuerdo-header">
                    <button class="delete-btn" onclick="deleteRecuerdo('${recuerdo.id}')" title="Eliminar recuerdo">🗑️</button>
                </div>
                <div class="recuerdo-media" style="background: #f0f0f0; display: flex; align-items: center; justify-content: center; height: 200px;">
                    <span>Archivo: ${recuerdo.fileName}</span>
                </div>
                <div class="recuerdo-info">
                    <p class="description-text">${recuerdo.descripcion ? `"${recuerdo.descripcion}"` : recuerdo.fileName}</p>
                    <small>Subido por: ${recuerdo.uploaderName || recuerdo.uploader} (${recuerdo.uploadDate})</small>
                </div>
            `;
        }

        recuerdosContainer.appendChild(recuerdoElement);
    });
}

// Funcionalidad de planes
async function addPlan() {
    const planInput = document.getElementById('new-plan');
    const content = planInput.value.trim();

    if (content) {
        const newPlan = {
            id: Date.now(),
            content: content,
            completed: false,
            createdAt: new Date().toLocaleString(),
            createdBy: currentUser,
            createdByName: getRealUserName(currentUser)
        };

        plans.push(newPlan);

        // Guardar en Firebase
        if (database) {
            try {
                await database.ref('plans').push(newPlan);
                console.log("Plan guardado en Firebase");
            } catch (error) {
                console.error("Error al guardar plan en Firebase:", error);
                // También guardar en localStorage como respaldo
                localStorage.setItem('plans', JSON.stringify(plans));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('plans', JSON.stringify(plans));
        }

        planInput.value = '';
        loadPlans();
        updateStats();

        // Update notification indicators after adding
        updateNotificationIndicators();
    }
}

function loadPlans() {
    const plansContainer = document.getElementById('plans-list');
    if (!plansContainer) return;

    plansContainer.innerHTML = '';

    plans.forEach(plan => {
        const planElement = document.createElement('div');
        planElement.className = `plan-item ${plan.completed ? 'completed' : ''}`;
        planElement.innerHTML = `
            <div class="plan-text">${plan.content}</div>
            <div>
                <input type="checkbox" class="plan-checkbox" ${plan.completed ? 'checked' : ''}
                    onchange="togglePlanStatus(${plan.id})">
                <small>Hecho por: ${plan.createdByName || plan.createdBy}</small>
                <button class="delete-btn" onclick="deletePlan(${plan.id})" title="Eliminar plan">🗑️</button>
            </div>
        `;
        plansContainer.appendChild(planElement);
    });
}

function togglePlanStatus(planId) {
    const plan = plans.find(p => p.id === planId);
    if (plan) {
        plan.completed = !plan.completed;

        // Actualizar en Firebase
        if (database) {
            try {
                // Buscar la clave (key) del plan en Firebase
                const plansRef = database.ref('plans');
                plansRef.once('value', (snapshot) => {
                    snapshot.forEach((childSnapshot) => {
                        const childData = childSnapshot.val();
                        if (childData.id == planId) {
                            const planRef = childSnapshot.ref;
                            planRef.update({ completed: plan.completed });
                        }
                    });
                });
            } catch (error) {
                console.error("Error al actualizar estado del plan en Firebase:", error);
                // Actualizar en localStorage como respaldo
                localStorage.setItem('plans', JSON.stringify(plans));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('plans', JSON.stringify(plans));
        }

        loadPlans();
        updateStats();
    }
}

async function deletePlan(planId) {
    if (confirm('¿Estás seguro de que deseas eliminar este plan?')) {
        plans = plans.filter(p => p.id !== planId);

        // Eliminar de Firebase
        if (database) {
            try {
                // Buscar y eliminar el plan específico en Firebase
                const plansRef = database.ref('plans');
                plansRef.once('value', (snapshot) => {
                    snapshot.forEach((childSnapshot) => {
                        const childData = childSnapshot.val();
                        if (childData.id == planId) {
                            childSnapshot.ref.remove();
                        }
                    });
                });
                console.log("Plan eliminado de Firebase");
            } catch (error) {
                console.error("Error al eliminar plan de Firebase:", error);
                // Actualizar en localStorage como respaldo
                localStorage.setItem('plans', JSON.stringify(plans));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('plans', JSON.stringify(plans));
        }

        loadPlans();
        updateStats();
        updateNotificationIndicators();
    }
}

// Funcionalidad de películas y series
async function addPelicula() {
    const peliculaInput = document.getElementById('new-pelicula');
    const content = peliculaInput.value.trim();

    if (content) {
        const newPelicula = {
            id: Date.now(),
            content: content,
            vista: false,
            createdAt: new Date().toLocaleString(),
            createdBy: currentUser,
            createdByName: getRealUserName(currentUser)
        };

        peliculas.push(newPelicula);

        // Guardar en Firebase
        if (database) {
            try {
                await database.ref('peliculas').push(newPelicula);
                console.log("Película guardada en Firebase");
            } catch (error) {
                console.error("Error al guardar película en Firebase:", error);
                // También guardar en localStorage como respaldo
                localStorage.setItem('peliculas', JSON.stringify(peliculas));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('peliculas', JSON.stringify(peliculas));
        }

        peliculaInput.value = '';
        loadPeliculas();
        updateStats();

        // Update notification indicators after adding
        updateNotificationIndicators();
    }
}

function loadPeliculas() {
    const peliculasContainer = document.getElementById('peliculas-list');
    if (!peliculasContainer) return;

    peliculasContainer.innerHTML = '';

    peliculas.forEach(pelicula => {
        const peliculaElement = document.createElement('div');
        peliculaElement.className = `pelicula-item ${pelicula.vista ? 'completed' : ''}`;
        peliculaElement.innerHTML = `
            <div class="pelicula-text">${pelicula.content}</div>
            <div>
                <input type="checkbox" class="pelicula-checkbox" ${pelicula.vista ? 'checked' : ''}
                    onchange="togglePeliculaStatus(${pelicula.id})">
                <small>Por: ${pelicula.createdByName || pelicula.createdBy}</small>
                <button class="delete-btn" onclick="deletePelicula(${pelicula.id})" title="Eliminar película/serie">🗑️</button>
            </div>
        `;
        peliculasContainer.appendChild(peliculaElement);
    });
}

function togglePeliculaStatus(peliculaId) {
    const pelicula = peliculas.find(p => p.id === peliculaId);
    if (pelicula) {
        pelicula.vista = !pelicula.vista;

        // Actualizar en Firebase
        if (database) {
            try {
                // Buscar la clave (key) de la película en Firebase
                const peliculasRef = database.ref('peliculas');
                peliculasRef.once('value', (snapshot) => {
                    snapshot.forEach((childSnapshot) => {
                        const childData = childSnapshot.val();
                        if (childData.id == peliculaId) {
                            const peliculaRef = childSnapshot.ref;
                            peliculaRef.update({ vista: pelicula.vista });
                        }
                    });
                });
            } catch (error) {
                console.error("Error al actualizar estado de la película en Firebase:", error);
                // Actualizar en localStorage como respaldo
                localStorage.setItem('peliculas', JSON.stringify(peliculas));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('peliculas', JSON.stringify(peliculas));
        }

        loadPeliculas();
        updateStats();
    }
}

async function deletePelicula(peliculaId) {
    if (confirm('¿Estás seguro de que deseas eliminar esta película o serie?')) {
        peliculas = peliculas.filter(p => p.id !== peliculaId);

        // Eliminar de Firebase
        if (database) {
            try {
                // Buscar y eliminar la película específica en Firebase
                const peliculasRef = database.ref('peliculas');
                peliculasRef.once('value', (snapshot) => {
                    snapshot.forEach((childSnapshot) => {
                        const childData = childSnapshot.val();
                        if (childData.id == peliculaId) {
                            childSnapshot.ref.remove();
                        }
                    });
                });
                console.log("Película eliminada de Firebase");
            } catch (error) {
                console.error("Error al eliminar película de Firebase:", error);
                // Actualizar en localStorage como respaldo
                localStorage.setItem('peliculas', JSON.stringify(peliculas));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('peliculas', JSON.stringify(peliculas));
        }

        loadPeliculas();
        updateStats();
        updateNotificationIndicators();
    }
}

async function deleteRecuerdo(recuerdoId) {
    if (confirm('¿Estás seguro de que deseas eliminar este recuerdo?')) {
        // Handle both string and numeric ID comparisons
        recuerdos = recuerdos.filter(r => String(r.id) !== String(recuerdoId));

        // Eliminar de Firebase
        if (database) {
            try {
                // Buscar y eliminar el recuerdo específico en Firebase
                const recuerdosRef = database.ref('recuerdos');
                recuerdosRef.once('value', (snapshot) => {
                    snapshot.forEach((childSnapshot) => {
                        const childData = childSnapshot.val();
                        if (childData.id == recuerdoId) {
                            childSnapshot.ref.remove();
                        }
                    });
                });
                console.log("Recuerdo eliminado de Firebase");
            } catch (error) {
                console.error("Error al eliminar recuerdo de Firebase:", error);
                // Actualizar en localStorage como respaldo
                localStorage.setItem('recuerdos', JSON.stringify(recuerdos));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('recuerdos', JSON.stringify(recuerdos));
        }

        loadRecuerdos();
        updateStats();
        updateNotificationIndicators();
    }
}

// Function to delete a message
async function deleteMessage(messageId) {
    if (confirm('¿Estás seguro de que deseas eliminar este mensaje?')) {
        messages = messages.filter(m => m.id !== messageId);

        // Eliminar de Firebase
        if (database) {
            try {
                // Buscar y eliminar el mensaje específico en Firebase
                const messagesRef = database.ref('messages');
                messagesRef.once('value', (snapshot) => {
                    snapshot.forEach((childSnapshot) => {
                        const childData = childSnapshot.val();
                        if (childData.id == messageId) {
                            childSnapshot.ref.remove();
                        }
                    });
                });
                console.log("Mensaje eliminado de Firebase");
            } catch (error) {
                console.error("Error al eliminar mensaje de Firebase:", error);
                // Actualizar en localStorage como respaldo
                localStorage.setItem('messages', JSON.stringify(messages));
            }
        } else {
            // Si Firebase no está disponible, usar localStorage como respaldo
            localStorage.setItem('messages', JSON.stringify(messages));
        }

        loadMessages();
        updateStats();
        updateNotificationIndicators();
    }
}

// Exponer funciones al scope global para que puedan ser llamadas desde HTML
window.togglePlanStatus = togglePlanStatus;
window.togglePeliculaStatus = togglePeliculaStatus;
window.deletePlan = deletePlan;
window.deletePelicula = deletePelicula;
window.deleteRecuerdo = deleteRecuerdo;
window.deleteMessage = deleteMessage;