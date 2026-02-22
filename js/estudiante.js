// Obtener ID de usuario de la URL
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id_usuario') || '1';

// Datos de estudiantes (basados en la base de datos)
const users = {
    '1': {
        nombre: 'Carlos Mendoza López',
        codigo: 'SIS2025001',
        carrera: 'Ingeniería en Sistemas',
        cuatrimestre: 5,
        promedio: 82.5,
        email: 'carlos.mendoza@unitec.edu.ni',
        telefono: '8888-1001',
        direccion: 'Residencial Las Colinas, Managua',
        avatar: 'https://ui-avatars.com/api/?name=Carlos+Mendoza&size=60&background=0F2854&color=fff'
    },
    '2': {
        nombre: 'Ana Flores García',
        codigo: 'SIS2025002',
        carrera: 'Ingeniería en Sistemas',
        cuatrimestre: 5,
        promedio: 88.2,
        email: 'ana.flores@unitec.edu.ni',
        telefono: '8888-1002',
        direccion: 'Barrio Bolonia, Managua',
        avatar: 'https://ui-avatars.com/api/?name=Ana+Flores&size=60&background=1C4D8D&color=fff'
    },
    '3': {
        nombre: 'Luis Ramírez Vega',
        codigo: 'SIS2025003',
        carrera: 'Ingeniería en Sistemas',
        cuatrimestre: 6,
        promedio: 79.8,
        email: 'luis.ramirez@unitec.edu.ni',
        telefono: '8888-1003',
        direccion: 'Ciudad Sandino, Managua',
        avatar: 'https://ui-avatars.com/api/?name=Luis+Ramirez&size=60&background=4988C4&color=fff'
    },
    '6': {
        nombre: 'María López Centeno',
        codigo: 'IND2025001',
        carrera: 'Ingeniería Industrial',
        cuatrimestre: 4,
        promedio: 84.7,
        email: 'maria.lopez@unitec.edu.ni',
        telefono: '8888-1006',
        direccion: 'León',
        avatar: 'https://ui-avatars.com/api/?name=Maria+Lopez&size=60&background=0F2854&color=fff'
    },
    '9': {
        nombre: 'Carmen Ruiz Pérez',
        codigo: 'DER2025001',
        carrera: 'Derecho',
        cuatrimestre: 4,
        promedio: 86.5,
        email: 'carmen.ruiz@unitec.edu.ni',
        telefono: '8888-1009',
        direccion: 'Matagalpa',
        avatar: 'https://ui-avatars.com/api/?name=Carmen+Ruiz&size=60&background=1C4D8D&color=fff'
    },
    '12': {
        nombre: 'Roberto Díaz Cruz',
        codigo: 'TEL2025001',
        carrera: 'Ingeniería en Telecomunicaciones',
        cuatrimestre: 4,
        promedio: 83.6,
        email: 'roberto.diaz@unitec.edu.ni',
        telefono: '8888-1012',
        direccion: 'Tipitapa',
        avatar: 'https://ui-avatars.com/api/?name=Roberto+Diaz&size=60&background=4988C4&color=fff'
    }
};

// Clases sugeridas por carrera y cuatrimestre
const clasesPorCarrera = {
    'Ingeniería en Sistemas': {
        '5': [
            { codigo: 'IC-0325', nombre: 'Arquitectura de Computadoras', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0224', estado: 'Aprobado' },
            { codigo: 'IC-0326', nombre: 'Redes I', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0224', estado: 'Aprobado' },
            { codigo: 'IC-0327', nombre: 'Ingeniería de Software I', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0218', estado: 'Pendiente' },
            { codigo: 'IC-0328', nombre: 'Programación de Bases de Datos', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0222', estado: 'Aprobado' }
        ],
        '6': [
            { codigo: 'IC-0329', nombre: 'Ingeniería de Software II', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0327', estado: 'Pendiente' },
            { codigo: 'IC-0330', nombre: 'Programación de Servicios WEB', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0328', estado: 'Aprobado' },
            { codigo: 'IC-0331', nombre: 'Taller de Hardware', creditos: 3, modalidad: 'Presencial', requisito: 'IC-0325', estado: 'Aprobado' },
            { codigo: 'IC-0332', nombre: 'Redes II', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0326', estado: 'Aprobado' }
        ]
    },
    'Ingeniería Industrial': {
        '4': [
            { codigo: 'II-0217', nombre: 'Programación Avanzada', creditos: 4, modalidad: 'Presencial', requisito: 'II-0214', estado: 'Aprobado' },
            { codigo: 'II-0218', nombre: 'Análisis Vectorial', creditos: 5, modalidad: 'Presencial', requisito: 'II-0215', estado: 'Aprobado' },
            { codigo: 'II-0219', nombre: 'Metodología de la Investigación', creditos: 3, modalidad: 'Presencial', requisito: '-', estado: 'Aprobado' },
            { codigo: 'II-0220', nombre: 'Estadística I', creditos: 4, modalidad: 'Presencial', requisito: '-', estado: 'Aprobado' }
        ]
    },
    'Derecho': {
        '4': [
            { codigo: 'DE-0213', nombre: 'Teoría General del Proceso', creditos: 4, modalidad: 'Presencial', requisito: 'DE-0111', estado: 'Aprobado' },
            { codigo: 'DE-0214', nombre: 'Derecho de Familia', creditos: 4, modalidad: 'Presencial', requisito: 'DE-0110', estado: 'Aprobado' },
            { codigo: 'DE-0215', nombre: 'Derecho de Bienes', creditos: 4, modalidad: 'Presencial', requisito: 'DE-0110', estado: 'Pendiente' },
            { codigo: 'DE-0216', nombre: 'Derecho Penal Parte Especial', creditos: 5, modalidad: 'Presencial', requisito: 'DE-0112', estado: 'Aprobado' }
        ]
    },
    'Ingeniería en Telecomunicaciones': {
        '4': [
            { codigo: 'IT-0217', nombre: 'Circuitos Eléctricos', creditos: 4, modalidad: 'Presencial', requisito: 'IT-0216', estado: 'Aprobado' },
            { codigo: 'IT-0218', nombre: 'Análisis Vectorial', creditos: 5, modalidad: 'Presencial', requisito: 'IT-0215', estado: 'Aprobado' },
            { codigo: 'IT-0219', nombre: 'Metodología de la Investigación', creditos: 3, modalidad: 'Presencial', requisito: '-', estado: 'Aprobado' },
            { codigo: 'IT-0220', nombre: 'Estadística I', creditos: 4, modalidad: 'Presencial', requisito: '-', estado: 'Pendiente' }
        ]
    }
};

// Cargar datos del usuario
function loadUserData() {
    return users[userId] || users['1'];
}

// Inicializar página
document.addEventListener('DOMContentLoaded', function() {
    const userData = loadUserData();
    
    // Actualizar UI con datos del usuario
    document.getElementById('userName').textContent = userData.nombre;
    document.getElementById('userInfo').textContent = `ID: ${userData.codigo} | ${userData.carrera}`;
    document.getElementById('userExtra').textContent = `Cuatrimestre ${userData.cuatrimestre} | Promedio: ${userData.promedio}`;
    document.getElementById('userContact').innerHTML = `<i class="fas fa-phone"></i> ${userData.telefono} | <i class="fas fa-envelope"></i> ${userData.email}`;
    document.getElementById('profileAvatar').src = userData.avatar;
    document.getElementById('modalAvatar').src = userData.avatar;
    
    // Actualizar info de pensum
    document.getElementById('pensumInfo').textContent = `${userData.carrera} - Cuatrimestre ${userData.cuatrimestre}`;
    document.getElementById('promedioInfo').innerHTML = `Tu promedio: ${userData.promedio} ${userData.promedio >= 70 ? '✓' : '✗'}`;
    
    // Cargar clases sugeridas
    cargarClasesSugeridas(userData.carrera, userData.cuatrimestre);
    
    // Navegación entre secciones
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('.content-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(item => item.parentElement.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            this.parentElement.classList.add('active');
            
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).classList.add('active');
        });
    });
    
    // Verificar estado de inscripción
    verificarEstadoInscripcion();
});

// Cargar clases sugeridas
function cargarClasesSugeridas(carrera, cuatrimestre) {
    const container = document.getElementById('coursesGrid');
    const clasesInfo = document.getElementById('clasesInfo');
    
    const clases = clasesPorCarrera[carrera]?.[cuatrimestre.toString()] || 
                  clasesPorCarrera[carrera]?.['5'] || 
                  [
                      { codigo: 'Ejemplo-01', nombre: 'Clase de Ejemplo', creditos: 4, modalidad: 'Presencial', estado: 'Aprobado' },
                      { codigo: 'Ejemplo-02', nombre: 'Clase Pendiente', creditos: 4, modalidad: 'Virtual', estado: 'Pendiente' }
                  ];
    
    clasesInfo.textContent = `${clases.length} materias (${clases.reduce((sum, c) => sum + c.creditos, 0)} créditos)`;
    
    container.innerHTML = '';
    clases.forEach(clase => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-header">
                <h4>${clase.nombre}</h4>
                <span class="course-code">${clase.codigo}</span>
            </div>
            <div class="course-info">
                <p><i class="fas fa-credit-card"></i> Créditos: ${clase.creditos}</p>
                <p><i class="fas fa-book"></i> Modalidad: ${clase.modalidad}</p>
                <p><i class="fas fa-clock"></i> Horas semanales: ${clase.creditos * 1.5}</p>
            </div>
            <div class="course-status">
                <div class="requisite-check">
                    <i class="fas ${clase.estado === 'Aprobado' ? 'fa-check-circle approved' : 'fa-exclamation-circle pending'}"></i>
                    <span>Requisito: ${clase.requisito || 'Ninguno'} (${clase.estado === 'Aprobado' ? 'Aprobado' : 'En progreso'})</span>
                </div>
                <div class="status-badge ${clase.estado === 'Aprobado' ? 'approved' : 'pending'}">
                    <i class="fas ${clase.estado === 'Aprobado' ? 'fa-check' : 'fa-clock'}"></i>
                    ${clase.estado === 'Aprobado' ? 'Apto para continuar' : 'Pendiente de aprobación'}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
    
    // Verificar si todas están aprobadas
    const todasAprobadas = clases.every(c => c.estado === 'Aprobado');
    document.getElementById('btnContinuarPago').disabled = !todasAprobadas;
    
    if (todasAprobadas) {
        document.getElementById('estadoPreinscripcion').className = 'status-indicator validated';
        document.getElementById('estadoPreinscripcion').innerHTML = '<i class="fas fa-check-circle"></i><span>Validado - Listo para pago</span>';
    }
}

// Función para abrir el modal
function openModal() {
    const userData = loadUserData();
    
    document.getElementById('editNombre').value = userData.nombre;
    document.getElementById('editEmail').value = userData.email;
    document.getElementById('editTelefono').value = userData.telefono;
    document.getElementById('editDireccion').value = userData.direccion;
    
    document.getElementById('editProfileModal').classList.add('active');
}

// Función para cerrar el modal
function closeModal() {
    document.getElementById('editProfileModal').classList.remove('active');
}

// Función para guardar los cambios del perfil
function saveProfile() {
    const email = document.getElementById('editEmail').value;
    const telefono = document.getElementById('editTelefono').value;
    const direccion = document.getElementById('editDireccion').value;
    
    // Actualizar datos en la UI
    document.getElementById('userContact').innerHTML = `<i class="fas fa-phone"></i> ${telefono} | <i class="fas fa-envelope"></i> ${email}`;
    
    showSuccessMessage('Perfil actualizado exitosamente');
    closeModal();
}

// Función para mostrar mensaje de éxito
function showSuccessMessage(mensaje) {
    const msg = document.getElementById('successMessage');
    document.getElementById('successMessageText').textContent = mensaje;
    msg.style.display = 'block';
    
    setTimeout(() => {
        msg.style.display = 'none';
    }, 3000);
}

// Manejar subida de avatar
document.getElementById('avatarInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('profileAvatar').src = e.target.result;
            document.getElementById('modalAvatar').src = e.target.result;
            showSuccessMessage('Foto de perfil actualizada');
        }
        reader.readAsDataURL(file);
    }
});

// Cerrar modal si se hace clic fuera de él
window.onclick = function(event) {
    const modal = document.getElementById('editProfileModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Seleccionar método de pago
function selectMethod(element, method) {
    document.querySelectorAll('.method-card').forEach(card => {
        card.classList.remove('selected');
    });
    element.classList.add('selected');
    
    const onlineForm = document.getElementById('onlinePaymentForm');
    const voucherMsg = document.getElementById('voucherMessage');
    const paymentTitle = document.getElementById('paymentTitle');
    
    if (method === 'online') {
        onlineForm.style.display = 'block';
        voucherMsg.style.display = 'none';
        paymentTitle.textContent = 'Proceso de Pago en Línea';
    } else {
        onlineForm.style.display = 'none';
        voucherMsg.style.display = 'block';
        paymentTitle.textContent = 'Voucher de Pago';
    }
}

// Procesar pago
function procesarPago() {
    const cardNumber = document.getElementById('card-number').value;
    const cardName = document.getElementById('card-name').value;
    
    if (!cardNumber || !cardName) {
        alert('Por favor complete los datos de la tarjeta');
        return;
    }
    
    if (cardNumber.length < 16) {
        alert('Número de tarjeta inválido');
        return;
    }
    
    showSuccessMessage('Pago procesado exitosamente. Enviado a confirmación.');
    
    setTimeout(() => {
        document.querySelector('a[href="#clases"]').click();
    }, 2000);
}

// Descargar voucher
function descargarVoucher() {
    alert('Descargando voucher de pago...');
}

// Ir a pago
function irAPago() {
    document.querySelector('a[href="#pago"]').click();
}

// Validar notas
function validarNotasEstudiante() {
    showSuccessMessage('Validando notas y requisitos...');
    
    setTimeout(() => {
        const userData = loadUserData();
        cargarClasesSugeridas(userData.carrera, userData.cuatrimestre);
        showSuccessMessage('Validación completada');
    }, 1500);
}

// Verificar estado de inscripción
function verificarEstadoInscripcion() {
    const clasesContent = document.getElementById('clasesContent');
    
    // Simular verificación de pago confirmado
    const pagoConfirmado = false; // Cambiar según estado real
    
    if (!pagoConfirmado) {
        clasesContent.innerHTML = `
            <div class="classes-notice">
                <div class="notice-icon">
                    <i class="fas fa-clock"></i>
                </div>
                <div class="notice-content">
                    <h3>Inscripción en Proceso</h3>
                    <p>Tu inscripción está siendo procesada por el departamento administrativo. Una vez finalizado el proceso, podrás visualizar tus clases aquí.</p>
                </div>
                <button class="btn btn-view" disabled>
                    <i class="fas fa-eye"></i> Ver Mis Clases (Habilitar después de aprobación)
                </button>
            </div>
        `;
    } else {
        cargarHorarioEstudiante();
    }
}

// Cargar horario
function cargarHorarioEstudiante() {
    const userData = loadUserData();
    const clasesContent = document.getElementById('clasesContent');
    
    const horarios = [
        { dia: 'Lunes', hora: '08:00 - 10:00', clase: 'Arquitectura de Computadoras', codigo: 'IC-0325', profesor: 'Prof. María González', aula: 'Aula 304' },
        { dia: 'Miércoles', hora: '08:00 - 10:00', clase: 'Arquitectura de Computadoras', codigo: 'IC-0325', profesor: 'Prof. María González', aula: 'Aula 304' },
        { dia: 'Martes', hora: '10:00 - 12:00', clase: 'Redes I', codigo: 'IC-0326', profesor: 'Prof. Carlos Ruiz', aula: 'Lab. Redes' },
        { dia: 'Jueves', hora: '10:00 - 12:00', clase: 'Redes I', codigo: 'IC-0326', profesor: 'Prof. Carlos Ruiz', aula: 'Lab. Redes' }
    ];
    
    clasesContent.innerHTML = `
        <div class="schedule-preview">
            <h3>Mi Horario de Clases</h3>
            <div class="schedule-table">
                <div class="schedule-header">
                    <div class="time-col">Hora</div>
                    <div class="day-col">Lunes</div>
                    <div class="day-col">Martes</div>
                    <div class="day-col">Miércoles</div>
                    <div class="day-col">Jueves</div>
                    <div class="day-col">Viernes</div>
                </div>
                ${generarFilasHorario(horarios)}
            </div>
        </div>
    `;
}

// Generar filas de horario
function generarFilasHorario(horarios) {
    const horas = ['08:00 - 10:00', '10:00 - 12:00', '14:00 - 16:00'];
    let html = '';
    
    horas.forEach(hora => {
        html += '<div class="schedule-row">';
        html += `<div class="time-col">${hora}</div>`;
        
        ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'].forEach(dia => {
            const clase = horarios.find(h => h.dia === dia && h.hora === hora);
            if (clase) {
                html += `
                    <div class="day-col">
                        <div class="class-slot">
                            <h5>${clase.clase}</h5>
                            <p><i class="fas fa-user-graduate"></i> ${clase.profesor}</p>
                            <p><i class="fas fa-door-open"></i> ${clase.aula}</p>
                            <p><i class="fas fa-hashtag"></i> ${clase.codigo}</p>
                        </div>
                    </div>
                `;
            } else {
                html += '<div class="day-col empty"></div>';
            }
        });
        
        html += '</div>';
    });
    
    return html;
}