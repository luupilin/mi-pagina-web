// 1. Funcionalidad: Modo Oscuro / Claro
const btnTema = document.getElementById('btn-tema');
btnTema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        btnTema.textContent = '☀️ Modo Claro';
    } else {
        btnTema.textContent = '🌙 Modo Oscuro';
    }
});

// 2. Funcionalidad: Contador de "Me gusta" en las tarjetas
function sumarVoto(boton) {
    const spanContador = boton.querySelector('span');
    let votosActuales = parseInt(spanContador.textContent);
    votosActuales++;
    spanContador.textContent = votosActuales;
}

// 3. Funcionalidad: Botón para Mostrar / Ocultar información
const btnInfo = document.getElementById('btn-info');
const infoExtra = document.getElementById('info-extra');

btnInfo.addEventListener('click', () => {
    if (infoExtra.classList.contains('oculto')) {
        infoExtra.classList.remove('oculto');
        btnInfo.textContent = 'Ocultar información';
    } else {
        infoExtra.classList.add('oculto');
        btnInfo.textContent = 'Leer más sobre su historia';
    }
});

// 4. Funcionalidad: Validación de Formulario
const formulario = document.getElementById('formulario-contacto');
const mensajeForm = document.getElementById('mensaje-formulario');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const juego = document.getElementById('juego').value.trim();

    if (nombre === '' || juego === '') {
        mensajeForm.textContent = '⚠️ Por favor, completá todos los campos.';
        mensajeForm.style.color = '#d63031';
    } else {
        mensajeForm.textContent = `✅ ¡Gracias nombre!Agregamos"{juego}" a nuestra lista.`;
        mensajeForm.style.color = '#00b894';
        formulario.reset();
    }
});

// 5. Funcionalidad: Asistente IA de Ayuda y Sugerencias
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMensajes = document.getElementById('chat-mensajes');

// Función para agregar mensajes a la ventana del chat
function agregarMensaje(texto, remitente) {
    const div = document.createElement('div');
    if (remitente === 'usuario') {
        div.className = 'mensaje-usuario';
        div.textContent = texto;
    } else {
        div.className = 'mensaje-ia';
        div.innerHTML = `<strong>IndieBot IA:</strong> ${texto}`;
    }
    chatMensajes.appendChild(div);
    chatMensajes.scrollTop = chatMensajes.scrollHeight; // Baja el scroll automáticamente
}

// Lógica de respuestas inteligentes según palabras clave
function generarRespuestaIA(pregunta) {
    const texto = pregunta.toLowerCase();

    if (texto.includes('hola') || texto.includes('buenas')) {
        return '¡Hola! ¿En qué puedo ayudarte hoy? Podés pedirme recomendaciones de juegos o ayuda sobre cómo funciona esta web.';
    } 
    if (texto.includes('aventura') || texto.includes('accion') || texto.includes('acción')) {
        return 'Si buscás aventura y acción, te sugiero <strong>Pixel Quest</strong> (plataformas retro) o <strong>Hollow Knight</strong>, un clásico indie inolvidable.';
    } 
    if (texto.includes('tranquilo') || texto.includes('relajante') || texto.includes('calma')) {
        return 'Para jugar tranquilo te recomiendo <strong>Stardew Valley</strong> (gestión de granja) o <strong>Unpacking</strong>, ideales para relajarte sin estrés.';
    } 
    if (texto.includes('estrategia') || texto.includes('pensar')) {
        return '¡Probá <strong>Cyber Tactics</strong> en nuestra sección de destacados! Otra gran opción indie de estrategia es <strong>Into the Breach</strong>.';
    } 
    if (texto.includes('ayuda') || texto.includes('funciona') || texto.includes('como')) {
        return 'En esta página podés votar tus juegos favoritos con el botón ❤️, activar el Modo Oscuro arriba a la derecha o recomendar un título nuevo en la sección Comunidad.';
    } 
    if (texto.includes('gracias')) {
        return '¡De nada! Estoy acá si necesitás otra sugerencia. 🎮';
    }

    return '¡Interesante consulta! Te sugiero explorar nuestra sección <strong>Destacados</strong> o probar pidiéndome: <em>"juego tranquilo"</em>, <em>"aventura"</em>, <em>"estrategia"</em> o <em>"ayuda"</em>.';
}

// Procesar el envío de mensajes
function procesarConsulta(textoUsuario) {
    if (textoUsuario === '') return;

    agregarMensaje(textoUsuario, 'usuario');
    chatInput.value = '';

    // Simula un breve tiempo de pensamiento de la IA (500ms)
    setTimeout(() => {
        const respuesta = generarRespuestaIA(textoUsuario);
        agregarMensaje(respuesta, 'ia');
    }, 500);
}

// Evento al enviar el formulario del chat
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    procesarConsulta(chatInput.value.trim());
});

// Función para los botones rápidos (chips)
function enviarSugerencia(texto) {
    procesarConsulta(texto);
}