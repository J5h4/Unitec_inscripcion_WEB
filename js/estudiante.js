// =====================================================
// ESTUDIANTE.JS - FUNCIONALIDAD COMPLETA CON BASE DE DATOS
// =====================================================

// Obtener ID de usuario de la URL
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id_usuario') || '1';

// =====================================================
// BASE DE DATOS DE ESTUDIANTES
// =====================================================
const estudiantesDB = [
    { id: 1, username: 'carlos.mendoza', pass: 'sistemas123', codigo: 'SIS2025001', nombre: 'Carlos Mendoza López', carrera: 'Ingeniería en Sistemas', cuatrimestre: 5, promedio: 82.5, email: 'carlos.mendoza@unitec.edu.ni', telefono: '8888-1001', direccion: 'Residencial Las Colinas, Managua', avatar: 'https://ui-avatars.com/api/?name=Carlos+Mendoza&size=60&background=0F2854&color=fff', estado_preinscripcion: 'pendiente', estado_pago: 'pendiente' },
    { id: 2, username: 'ana.flores', pass: 'sistemas123', codigo: 'SIS2025002', nombre: 'Ana Flores García', carrera: 'Ingeniería en Sistemas', cuatrimestre: 5, promedio: 88.2, email: 'ana.flores@unitec.edu.ni', telefono: '8888-1002', direccion: 'Barrio Bolonia, Managua', avatar: 'https://ui-avatars.com/api/?name=Ana+Flores&size=60&background=1C4D8D&color=fff', estado_preinscripcion: 'completado', estado_pago: 'confirmado' },
    { id: 3, username: 'luis.ramirez', pass: 'sistemas123', codigo: 'SIS2025003', nombre: 'Luis Ramírez Vega', carrera: 'Ingeniería en Sistemas', cuatrimestre: 6, promedio: 79.8, email: 'luis.ramirez@unitec.edu.ni', telefono: '8888-1003', direccion: 'Ciudad Sandino, Managua', avatar: 'https://ui-avatars.com/api/?name=Luis+Ramirez&size=60&background=4988C4&color=fff', estado_preinscripcion: 'validado', estado_pago: 'pendiente' },
    { id: 4, username: 'sofia.herrera', pass: 'sistemas123', codigo: 'SIS2025004', nombre: 'Sofía Herrera Díaz', carrera: 'Ingeniería en Sistemas', cuatrimestre: 4, promedio: 91.5, email: 'sofia.herrera@unitec.edu.ni', telefono: '8888-1004', direccion: 'Colonial Los Robles, Managua', avatar: 'https://ui-avatars.com/api/?name=Sofia+Herrera&size=60&background=0F2854&color=fff', estado_preinscripcion: 'pendiente', estado_pago: 'pendiente' },
    { id: 5, username: 'diego.castillo', pass: 'sistemas123', codigo: 'SIS2025005', nombre: 'Diego Castillo Mora', carrera: 'Ingeniería en Sistemas', cuatrimestre: 6, promedio: 76.3, email: 'diego.castillo@unitec.edu.ni', telefono: '8888-1005', direccion: 'Masaya', avatar: 'https://ui-avatars.com/api/?name=Diego+Castillo&size=60&background=1C4D8D&color=fff', estado_preinscripcion: 'validado', estado_pago: 'pendiente' },
    { id: 6, username: 'maria.lopez', pass: 'industrial123', codigo: 'IND2025001', nombre: 'María López Centeno', carrera: 'Ingeniería Industrial', cuatrimestre: 4, promedio: 84.7, email: 'maria.lopez@unitec.edu.ni', telefono: '8888-1006', direccion: 'León', avatar: 'https://ui-avatars.com/api/?name=Maria+Lopez&size=60&background=4988C4&color=fff', estado_preinscripcion: 'validado', estado_pago: 'pendiente' },
    { id: 7, username: 'jose.martinez', pass: 'industrial123', codigo: 'IND2025002', nombre: 'José Martínez Rivas', carrera: 'Ingeniería Industrial', cuatrimestre: 5, promedio: 81.2, email: 'jose.martinez@unitec.edu.ni', telefono: '8888-1007', direccion: 'Granada', avatar: 'https://ui-avatars.com/api/?name=Jose+Martinez&size=60&background=0F2854&color=fff', estado_preinscripcion: 'pendiente', estado_pago: 'pendiente' },
    { id: 8, username: 'laura.sanchez', pass: 'industrial123', codigo: 'IND2025003', nombre: 'Laura Sánchez Tórrez', carrera: 'Ingeniería Industrial', cuatrimestre: 3, promedio: 89.4, email: 'laura.sanchez@unitec.edu.ni', telefono: '8888-1008', direccion: 'Estelí', avatar: 'https://ui-avatars.com/api/?name=Laura+Sanchez&size=60&background=1C4D8D&color=fff', estado_preinscripcion: 'pendiente', estado_pago: 'pendiente' },
    { id: 9, username: 'carmen.ruiz', pass: 'derecho123', codigo: 'DER2025001', nombre: 'Carmen Ruiz Pérez', carrera: 'Derecho', cuatrimestre: 4, promedio: 86.5, email: 'carmen.ruiz@unitec.edu.ni', telefono: '8888-1009', direccion: 'Matagalpa', avatar: 'https://ui-avatars.com/api/?name=Carmen+Ruiz&size=60&background=4988C4&color=fff', estado_preinscripcion: 'pendiente', estado_pago: 'pendiente' },
    { id: 10, username: 'pedro.jimenez', pass: 'derecho123', codigo: 'DER2025002', nombre: 'Pedro Jiménez López', carrera: 'Derecho', cuatrimestre: 5, promedio: 78.9, email: 'pedro.jimenez@unitec.edu.ni', telefono: '8888-1010', direccion: 'Chinandega', avatar: 'https://ui-avatars.com/api/?name=Pedro+Jimenez&size=60&background=0F2854&color=fff', estado_preinscripcion: 'completado', estado_pago: 'confirmado' },
    { id: 11, username: 'andrea.castro', pass: 'derecho123', codigo: 'DER2025003', nombre: 'Andrea Castro Silva', carrera: 'Derecho', cuatrimestre: 3, promedio: 92.1, email: 'andrea.castro@unitec.edu.ni', telefono: '8888-1011', direccion: 'Managua', avatar: 'https://ui-avatars.com/api/?name=Andrea+Castro&size=60&background=1C4D8D&color=fff', estado_preinscripcion: 'validado', estado_pago: 'pendiente' },
    { id: 12, username: 'roberto.diaz', pass: 'teleco123', codigo: 'TEL2025001', nombre: 'Roberto Díaz Cruz', carrera: 'Ingeniería en Telecomunicaciones', cuatrimestre: 4, promedio: 83.6, email: 'roberto.diaz@unitec.edu.ni', telefono: '8888-1012', direccion: 'Tipitapa', avatar: 'https://ui-avatars.com/api/?name=Roberto+Diaz&size=60&background=4988C4&color=fff', estado_preinscripcion: 'completado', estado_pago: 'confirmado' },
    { id: 13, username: 'patricia.mora', pass: 'teleco123', codigo: 'TEL2025002', nombre: 'Patricia Mora Vega', carrera: 'Ingeniería en Telecomunicaciones', cuatrimestre: 5, promedio: 87.3, email: 'patricia.mora@unitec.edu.ni', telefono: '8888-1013', direccion: 'Masaya', avatar: 'https://ui-avatars.com/api/?name=Patricia+Mora&size=60&background=0F2854&color=fff', estado_preinscripcion: 'pendiente', estado_pago: 'pendiente' }
];

// =====================================================
// CLASES POR CARRERA Y CUATRIMESTRE
// =====================================================
const clasesPorCarrera = {
    'Ingeniería en Sistemas': {
        5: [
            { id: 1, codigo: 'IC-0325', nombre: 'Arquitectura de Computadoras', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0224', requisito_nombre: 'Sistemas Operativos I', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 2, codigo: 'IC-0326', nombre: 'Redes I', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0224', requisito_nombre: 'Sistemas Operativos I', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 3, codigo: 'IC-0327', nombre: 'Ingeniería de Software I', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0218', requisito_nombre: 'Algoritmos y Estructuras de Datos I', estado_validacion: 'Pendiente', seleccionada: false },
            { id: 4, codigo: 'IC-0328', nombre: 'Programación de Bases de Datos', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0222', requisito_nombre: 'Fundamentos de Bases de Datos', estado_validacion: 'Aprobado', seleccionada: true }
        ],
        6: [
            { id: 5, codigo: 'IC-0329', nombre: 'Ingeniería de Software II', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0327', requisito_nombre: 'Ingeniería de Software I', estado_validacion: 'Pendiente', seleccionada: false },
            { id: 6, codigo: 'IC-0330', nombre: 'Programación de Servicios WEB', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0328', requisito_nombre: 'Programación de Bases de Datos', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 7, codigo: 'IC-0331', nombre: 'Taller de Hardware', creditos: 3, modalidad: 'Presencial', requisito: 'IC-0325', requisito_nombre: 'Arquitectura de Computadoras', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 8, codigo: 'IC-0332', nombre: 'Redes II', creditos: 4, modalidad: 'Presencial', requisito: 'IC-0326', requisito_nombre: 'Redes I', estado_validacion: 'Aprobado', seleccionada: true }
        ]
    },
    'Ingeniería Industrial': {
        4: [
            { id: 9, codigo: 'II-0217', nombre: 'Programación Avanzada', creditos: 4, modalidad: 'Presencial', requisito: 'II-0214', requisito_nombre: 'Programación de Computadoras', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 10, codigo: 'II-0218', nombre: 'Análisis Vectorial y Ecuaciones Diferenciales', creditos: 5, modalidad: 'Presencial', requisito: 'II-0215', requisito_nombre: 'Cálculo III', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 11, codigo: 'II-0219', nombre: 'Metodología de la Investigación', creditos: 3, modalidad: 'Presencial', requisito: '-', requisito_nombre: 'Ninguno', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 12, codigo: 'II-0220', nombre: 'Estadística I', creditos: 4, modalidad: 'Presencial', requisito: '-', requisito_nombre: 'Ninguno', estado_validacion: 'Aprobado', seleccionada: true }
        ]
    },
    'Derecho': {
        4: [
            { id: 13, codigo: 'DE-0213', nombre: 'Teoría General del Proceso', creditos: 4, modalidad: 'Presencial', requisito: 'DE-0111', requisito_nombre: 'Teoría General del Estado', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 14, codigo: 'DE-0214', nombre: 'Derecho de Familia', creditos: 4, modalidad: 'Presencial', requisito: 'DE-0110', requisito_nombre: 'Derecho de Personas', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 15, codigo: 'DE-0215', nombre: 'Derecho de Bienes', creditos: 4, modalidad: 'Presencial', requisito: 'DE-0110', requisito_nombre: 'Derecho de Personas', estado_validacion: 'Pendiente', seleccionada: false },
            { id: 16, codigo: 'DE-0216', nombre: 'Derecho Penal Parte Especial', creditos: 5, modalidad: 'Presencial', requisito: 'DE-0112', requisito_nombre: 'Derecho Penal Parte General', estado_validacion: 'Aprobado', seleccionada: true }
        ]
    },
    'Ingeniería en Telecomunicaciones': {
        4: [
            { id: 17, codigo: 'IT-0217', nombre: 'Circuitos Eléctricos y Electrónicos', creditos: 4, modalidad: 'Presencial', requisito: 'IT-0216', requisito_nombre: 'Física II', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 18, codigo: 'IT-0218', nombre: 'Análisis Vectorial y Ecuaciones Diferenciales', creditos: 5, modalidad: 'Presencial', requisito: 'IT-0215', requisito_nombre: 'Cálculo III', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 19, codigo: 'IT-0219', nombre: 'Metodología de la Investigación', creditos: 3, modalidad: 'Presencial', requisito: '-', requisito_nombre: 'Ninguno', estado_validacion: 'Aprobado', seleccionada: true },
            { id: 20, codigo: 'IT-0220', nombre: 'Estadística I', creditos: 4, modalidad: 'Presencial', requisito: '-', requisito_nombre: 'Ninguno', estado_validacion: 'Pendiente', seleccionada: false }
        ]
    }
};

// =====================================================
// PAGOS POR ESTUDIANTE
// =====================================================
const pagosEstudiantes = {
    'SIS2025001': { estado: 'pendiente', monto_matricula: 2500, monto_inscripcion: 6000, total: 9350 },
    'SIS2025002': { estado: 'confirmado', monto_matricula: 2500, monto_inscripcion: 6000, total: 9350 },
    'SIS2025003': { estado: 'pendiente', monto_matricula: 2500, monto_inscripcion: 6000, total: 9350 },
    'IND2025001': { estado: 'pendiente', monto_matricula: 2500, monto_inscripcion: 6000, total: 9350 },
    'DER2025002': { estado: 'confirmado', monto_matricula: 2500, monto_inscripcion: 6000, total: 9350 },
    'TEL2025001': { estado: 'confirmado', monto_matricula: 2500, monto_inscripcion: 6000, total: 9350 }
};

// =====================================================
// HORARIOS POR ESTUDIANTE
// =====================================================
const horariosEstudiantes = {
    'SIS2025002': [
        { dia: 'Lunes', hora_inicio: '08:00', hora_fin: '10:00', clase: 'Arquitectura de Computadoras', codigo: 'IC-0325', profesor: 'Prof. María González', aula: 'Aula 304' },
        { dia: 'Miércoles', hora_inicio: '08:00', hora_fin: '10:00', clase: 'Arquitectura de Computadoras', codigo: 'IC-0325', profesor: 'Prof. María González', aula: 'Aula 304' },
        { dia: 'Martes', hora_inicio: '10:00', hora_fin: '12:00', clase: 'Redes I', codigo: 'IC-0326', profesor: 'Prof. Carlos Ruiz', aula: 'Lab. Redes' },
        { dia: 'Jueves', hora_inicio: '10:00', hora_fin: '12:00', clase: 'Redes I', codigo: 'IC-0326', profesor: 'Prof. Carlos Ruiz', aula: 'Lab. Redes' }
    ],
    'DER2025002': [
        { dia: 'Lunes', hora_inicio: '14:00', hora_fin: '16:00', clase: 'Derecho Procesal Civil I', codigo: 'DE-0221', profesor: 'Prof. Roberto Silva', aula: 'Aula 201' },
        { dia: 'Miércoles', hora_inicio: '14:00', hora_fin: '16:00', clase: 'Derecho Procesal Civil I', codigo: 'DE-0221', profesor: 'Prof. Roberto Silva', aula: 'Aula 201' }
    ],
    'TEL2025001': [
        { dia: 'Lunes', hora_inicio: '14:00', hora_fin: '16:00', clase: 'Circuitos Eléctricos', codigo: 'IT-0217', profesor: 'Prof. Ana Mendoza', aula: 'Lab. Electrónica' },
        { dia: 'Miércoles', hora_inicio: '14:00', hora_fin: '16:00', clase: 'Circuitos Eléctricos', codigo: 'IT-0217', profesor: 'Prof. Ana Mendoza', aula: 'Lab. Electrónica' }
    ]
};

// =====================================================
// INICIALIZACIÓN
// =====================================================
document.addEventListener('DOMContentLoaded', function() {
    cargarDatosEstudiante();
    inicializarNavegacion();
    cargarClasesSugeridas();
    cargarEstadoPago();
    verificarHorarioAsignado();
});

function cargarDatosEstudiante() {
    const estudiante = estudiantesDB.find(e => e.id == userId) || estudiantesDB[0];
    
    document.getElementById('userName').textContent = estudiante.nombre;
    document.getElementById('userInfo').textContent = `ID: ${estudiante.codigo} | ${estudiante.carrera}`;
    document.getElementById('userExtra').textContent = `Cuatrimestre ${estudiante.cuatrimestre} | Promedio: ${estudiante.promedio}`;
    document.getElementById('userContact').innerHTML = `<i class="fas fa-phone"></i> ${estudiante.telefono} | <i class="fas fa-envelope"></i> ${estudiante.email}`;
    document.getElementById('profileAvatar').src = estudiante.avatar;
    document.getElementById('modalAvatar').src = estudiante.avatar;
    
    // Guardar datos en localStorage para uso posterior
    localStorage.setItem('estudianteActual', JSON.stringify(estudiante));
    
    // Actualizar info de pensum
    document.getElementById('pensumInfo').textContent = `${estudiante.carrera} - Cuatrimestre ${estudiante.cuatrimestre}`;
    document.getElementById('promedioInfo').innerHTML = `Tu promedio: ${estudiante.promedio} ${estudiante.promedio >= 70 ? '✓' : '✗'}`;
}

function inicializarNavegacion() {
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
            
            // Actualizar datos según la sección
            if (targetId === '#preinscripcion') {
                cargarClasesSugeridas();
            } else if (targetId === '#pago') {
                cargarEstadoPago();
            } else if (targetId === '#clases') {
                verificarHorarioAsignado();
            }
        });
    });
}

// =====================================================
// FUNCIONES DE PREINSCRIPCIÓN
// =====================================================
function cargarClasesSugeridas() {
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual')) || estudiantesDB[0];
    const container = document.getElementById('coursesGrid');
    const clasesInfo = document.getElementById('clasesInfo');
    const estadoPreinscripcion = document.getElementById('estadoPreinscripcion');
    
    // Obtener clases según carrera y cuatrimestre
    const clases = clasesPorCarrera[estudiante.carrera]?.[estudiante.cuatrimestre] || 
                  clasesPorCarrera[estudiante.carrera]?.[5] || 
                  [];
    
    clasesInfo.textContent = `${clases.length} materias (${clases.reduce((sum, c) => sum + c.creditos, 0)} créditos)`;
    
    // Actualizar estado según validación
    const todasSeleccionadas = clases.every(c => c.seleccionada);
    const estadoTexto = todasSeleccionadas ? 'Validado - Listo para pago' : 'Pendiente de validación';
    const estadoIcon = todasSeleccionadas ? 'fa-check-circle' : 'fa-clock';
    const estadoClass = todasSeleccionadas ? 'validated' : 'pending';
    
    estadoPreinscripcion.className = `status-indicator ${estadoClass}`;
    estadoPreinscripcion.innerHTML = `<i class="fas ${estadoIcon}"></i><span>${estadoTexto}</span>`;
    
    // Habilitar/deshabilitar botón de continuar
    const btnContinuar = document.getElementById('btnContinuarPago');
    btnContinuar.disabled = !todasSeleccionadas;
    if (todasSeleccionadas) {
        btnContinuar.classList.remove('btn-next');
        btnContinuar.classList.add('btn-validate');
        btnContinuar.innerHTML = '<i class="fas fa-arrow-right"></i> Continuar al Pago';
    }
    
    // Generar tarjetas de clases
    container.innerHTML = '';
    clases.forEach(clase => {
        const requisitoTexto = clase.requisito !== '-' ? `${clase.requisito} - ${clase.requisito_nombre}` : 'Ninguno';
        const estadoClase = clase.estado_validacion === 'Aprobado' ? 'approved' : 'pending';
        const estadoIconClase = clase.estado_validacion === 'Aprobado' ? 'fa-check-circle' : 'fa-exclamation-circle';
        const estadoTextoClase = clase.estado_validacion === 'Aprobado' ? 'Apto para continuar' : 'Pendiente de aprobación';
        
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
                    <i class="fas ${estadoIconClase} ${estadoClase}"></i>
                    <span>Requisito: ${requisitoTexto}</span>
                </div>
                <div class="status-badge ${estadoClase}">
                    <i class="fas ${clase.seleccionada ? 'fa-check' : 'fa-clock'}"></i>
                    ${clase.seleccionada ? 'Seleccionada para preinscripción' : estadoTextoClase}
                </div>
                ${clase.seleccionada ? '' : `
                <button class="btn btn-primary" style="margin-top: 10px; width: 100%;" onclick="seleccionarClase('${clase.codigo}')">
                    <i class="fas fa-plus-circle"></i> Seleccionar esta clase
                </button>
                `}
            </div>
        `;
        container.appendChild(card);
    });
}

function seleccionarClase(codigoClase) {
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual')) || estudiantesDB[0];
    const clases = clasesPorCarrera[estudiante.carrera]?.[estudiante.cuatrimestre];
    
    if (clases) {
        const clase = clases.find(c => c.codigo === codigoClase);
        if (clase && clase.estado_validacion === 'Aprobado') {
            clase.seleccionada = true;
            cargarClasesSugeridas();
            showSuccessMessage(`Clase ${clase.nombre} seleccionada para preinscripción`);
            
            // Registrar en "base de datos"
            console.log(`Clase seleccionada: ${codigoClase} por estudiante ${estudiante.codigo}`);
        } else if (clase) {
            showErrorMessage(`No puedes seleccionar ${clase.nombre} porque no cumples con los requisitos`);
        }
    }
}

function validarNotasEstudiante() {
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual')) || estudiantesDB[0];
    
    showLoading();
    
    setTimeout(() => {
        // Simular validación de notas
        const clases = clasesPorCarrera[estudiante.carrera]?.[estudiante.cuatrimestre];
        
        if (clases) {
            clases.forEach(clase => {
                // Lógica simple de validación
                if (clase.requisito === '-' || clase.codigo.includes('01') || clase.codigo.includes('02')) {
                    clase.estado_validacion = 'Aprobado';
                    clase.seleccionada = true;
                } else {
                    // Mantener algunas como pendientes para demostración
                    if (!clase.codigo.includes('03')) {
                        clase.estado_validacion = 'Aprobado';
                        clase.seleccionada = true;
                    }
                }
            });
            
            cargarClasesSugeridas();
            hideLoading();
            showSuccessMessage('Validación completada');
        }
    }, 1500);
}

// =====================================================
// FUNCIONES DE PAGO
// =====================================================
function cargarEstadoPago() {
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual')) || estudiantesDB[0];
    const pago = pagosEstudiantes[estudiante.codigo] || { estado: 'pendiente', monto_matricula: 2500, monto_inscripcion: 6000, total: 9350 };
    
    // Actualizar montos
    const clasesCount = document.querySelectorAll('#coursesGrid .course-card').length;
    document.getElementById('clasesPago').textContent = `${clasesCount} Clases (${clasesCount * 4} créditos)`;
    document.getElementById('totalPago').innerHTML = `<strong>C$ ${pago.total.toFixed(2)}</strong>`;
    document.getElementById('montoPagar').textContent = `C$ ${pago.total.toFixed(2)}`;
    
    // Mostrar estado según pago
    const paymentStatus = document.querySelector('.payment-status');
    if (pago.estado === 'confirmado') {
        paymentStatus.innerHTML = `
            <div class="status-waiting" style="background-color: rgba(40, 167, 69, 0.1); border-color: #28a745;">
                <i class="fas fa-check-circle" style="color: #28a745;"></i>
                <h4 style="color: #155724;">Pago Confirmado</h4>
                <p>Tu pago ha sido confirmado. El administrador te asignará un horario pronto.</p>
            </div>
        `;
    } else {
        paymentStatus.innerHTML = `
            <div class="status-waiting">
                <i class="fas fa-hourglass-half"></i>
                <h4>Esperando Confirmación</h4>
                <p>Una vez procesado el pago, la inscripción se enviará a la parte administrativa.</p>
                <p><strong>Esperar confirmación de la universidad.</strong></p>
            </div>
        `;
    }
}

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

function procesarPago() {
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual')) || estudiantesDB[0];
    const metodoSeleccionado = document.querySelector('.method-card.selected .method-info h5')?.textContent || 'Pago en Línea';
    
    // Validar campos si es pago en línea
    if (metodoSeleccionado.includes('Línea')) {
        const cardNumber = document.getElementById('card-number').value;
        const cardName = document.getElementById('card-name').value;
        
        if (!cardNumber || !cardName) {
            alert('Por favor complete los datos de la tarjeta');
            return;
        }
        
        if (cardNumber.replace(/\s/g, '').length < 16) {
            alert('Número de tarjeta inválido');
            return;
        }
    }
    
    // Crear pago en "base de datos"
    const nuevoPago = {
        id: 'PAG' + Date.now(),
        codigo_estudiante: estudiante.codigo,
        estudiante: estudiante.nombre,
        metodo: metodoSeleccionado,
        monto: 9350,
        fecha: new Date().toLocaleString(),
        estado: 'Pendiente'
    };
    
    console.log('Pago creado:', nuevoPago);
    
    showSuccessMessage('Pago procesado exitosamente. Enviado a confirmación.');
    
    setTimeout(() => {
        document.querySelector('a[href="#clases"]').click();
    }, 2000);
}

function descargarVoucher() {
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual')) || estudiantesDB[0];
    alert(`Voucher generado para ${estudiante.nombre}\nMonto: C$ 9,350.00\nFecha: ${new Date().toLocaleString()}`);
}

function irAPago() {
    document.querySelector('a[href="#pago"]').click();
}

// =====================================================
// FUNCIONES DE HORARIO
// =====================================================
function verificarHorarioAsignado() {
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual')) || estudiantesDB[0];
    const clasesContent = document.getElementById('clasesContent');
    
    const horario = horariosEstudiantes[estudiante.codigo];
    
    if (!horario || horario.length === 0) {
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
        cargarHorarioEstudiante(horario);
    }
}

function cargarHorarioEstudiante(horario) {
    const clasesContent = document.getElementById('clasesContent');
    
    let horarioHTML = `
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
    `;
    
    // Agrupar por hora
    const horas = ['08:00 - 10:00', '10:00 - 12:00', '14:00 - 16:00', '16:00 - 18:00'];
    
    horas.forEach(hora => {
        horarioHTML += '<div class="schedule-row">';
        horarioHTML += `<div class="time-col">${hora}</div>`;
        
        ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'].forEach(dia => {
            const clase = horario.find(h => 
                h.dia === dia && 
                `${h.hora_inicio} - ${h.hora_fin}` === hora
            );
            
            if (clase) {
                horarioHTML += `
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
                horarioHTML += '<div class="day-col empty"></div>';
            }
        });
        
        horarioHTML += '</div>';
    });
    
    horarioHTML += `
            </div>
        </div>
    `;
    
    clasesContent.innerHTML = horarioHTML;
}

// =====================================================
// FUNCIONES DE PERFIL
// =====================================================
function openModal() {
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual')) || estudiantesDB[0];
    
    document.getElementById('editNombre').value = estudiante.nombre;
    document.getElementById('editEmail').value = estudiante.email;
    document.getElementById('editTelefono').value = estudiante.telefono;
    document.getElementById('editDireccion').value = estudiante.direccion;
    
    document.getElementById('editProfileModal').classList.add('active');
}

function closeModal() {
    document.getElementById('editProfileModal').classList.remove('active');
}

function saveProfile() {
    const email = document.getElementById('editEmail').value;
    const telefono = document.getElementById('editTelefono').value;
    const direccion = document.getElementById('editDireccion').value;
    
    // Actualizar en "base de datos"
    const estudiante = JSON.parse(localStorage.getItem('estudianteActual'));
    if (estudiante) {
        estudiante.email = email;
        estudiante.telefono = telefono;
        estudiante.direccion = direccion;
        localStorage.setItem('estudianteActual', JSON.stringify(estudiante));
    }
    
    // Actualizar UI
    document.getElementById('userContact').innerHTML = `<i class="fas fa-phone"></i> ${telefono} | <i class="fas fa-envelope"></i> ${email}`;
    
    showSuccessMessage('Perfil actualizado exitosamente');
    closeModal();
}

// =====================================================
// FUNCIONES DE AVATAR
// =====================================================
document.getElementById('avatarInput')?.addEventListener('change', function(e) {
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

// =====================================================
// FUNCIONES DE UTILIDAD
// =====================================================
function showSuccessMessage(mensaje) {
    const msg = document.getElementById('successMessage');
    const msgText = document.getElementById('successMessageText');
    
    if (msg && msgText) {
        msgText.textContent = mensaje;
        msg.style.display = 'block';
        
        setTimeout(() => {
            msg.style.display = 'none';
        }, 3000);
    } else {
        alert(mensaje);
    }
}

function showErrorMessage(mensaje) {
    alert('Error: ' + mensaje);
}

function showLoading() {
    // Implementación simple
    console.log('Cargando...');
}

function hideLoading() {
    console.log('Carga completa');
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('editProfileModal');
    if (event.target === modal) {
        closeModal();
    }
}

// =====================================================
// EXPORTAR FUNCIONES GLOBALES
// =====================================================
window.openModal = openModal;
window.closeModal = closeModal;
window.saveProfile = saveProfile;
window.selectMethod = selectMethod;
window.procesarPago = procesarPago;
window.descargarVoucher = descargarVoucher;
window.validarNotasEstudiante = validarNotasEstudiante;
window.irAPago = irAPago;
window.seleccionarClase = seleccionarClase;