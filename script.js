// Obtener elementos del DOM
const contactForm = document.getElementById('contactForm');
const qrContainer = document.getElementById('qrContainer');
const qrCode = document.getElementById('qrCode');
const descargarBtn = document.getElementById('descargarQR');
const nuevoBtn = document.getElementById('nuevoContacto');

let qrInstance = null;

// Evento para enviar el formulario
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    generarQR();
});

// Función para generar el código QR
function generarQR() {
    // Obtener datos del formulario
    const datos = {
        nombre: document.getElementById('nombre').value,
        apellido: document.getElementById('apellido').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value,
        empresa: document.getElementById('empresa').value,
        cargo: document.getElementById('cargo').value,
        direccion: document.getElementById('direccion').value
    };

    // Crear vCard (formato estándar para contactos)
    const vCard = crearVCard(datos);

    // Limpiar QR anterior
    qrCode.innerHTML = '';

    // Generar nuevo QR
    qrInstance = new QRCode(qrCode, {
        text: vCard,
        width: 256,
        height: 256,
        correctLevel: QRCode.CorrectLevel.H,
        colorDark: '#000000',
        colorLight: '#ffffff'
    });

    // Mostrar contenedor QR
    qrContainer.classList.remove('hidden');
    contactForm.style.display = 'none';

    // Scroll hacia el QR
    setTimeout(() => {
        qrContainer.scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// Función para crear vCard
function crearVCard(datos) {
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${datos.nombre} ${datos.apellido}
N:${datos.apellido};${datos.nombre};;;
TEL:${datos.telefono}
EMAIL:${datos.email}
ORG:${datos.empresa}
TITLE:${datos.cargo}
ADR:;;${datos.direccion};;;
END:VCARD`;

    return vCard;
}

// Función para descargar QR
descargarBtn.addEventListener('click', function() {
    const canvas = qrCode.querySelector('canvas');
    if (canvas) {
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = 'contacto-qr.png';
        link.click();
    }
});

// Función para volver al formulario
nuevoBtn.addEventListener('click', function() {
    // Resetear formulario
    contactForm.reset();
    
    // Mostrar formulario y ocultar QR
    contactForm.style.display = 'flex';
    qrContainer.classList.add('hidden');
    
    // Scroll hacia el formulario
    contactForm.scrollIntoView({ behavior: 'smooth' });
});