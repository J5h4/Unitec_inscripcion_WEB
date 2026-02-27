// =====================================================
// ADMIN.JS - FUNCIONALIDAD COMPLETA CON BASE DE DATOS
// =====================================================

// Variables globales
let claseActual = null;
let estudianteSeleccionadoExcepcion = null;
let razonSeleccionada = null;
let datosCargados = false;

// Obtener ID de usuario de la URL
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id_usuario') || '14';

// Datos de administradores
const admins = {
    '14': {
        id: 14,
        nombre: 'Lic. Carlos Jiménez',
        codigo: 'ADMIN2025001',
        departamento: 'Tecnología',
        cargo: 'Administrador del Sistema',
        nivel: 3,
        email: 'carlos.jimenez@unitec.edu.ni',
        telefono: '2278-1001',
        avatar: 'https://ui-avatars.com/api/?name=Carlos+Jimenez&size=60&background=0F2854&color=fff'
    },
    '15': {
        id: 15,
        nombre: 'Lic. Martha Mercado',
        codigo: 'ADMIN2025002',
        departamento: 'Registro',
        cargo: 'Coordinador de Inscripciones',
        nivel: 2,
        email: 'martha.mercado@unitec.edu.ni',
        telefono: '2278-1002',
        avatar: 'https://ui-avatars.com/api/?name=Martha+Mercado&size=60&background=1C4D8D&color=fff'
    }
};

// =====================================================
// DATOS DE EJEMPLO CONECTADOS A "BASE DE DATOS"
// =====================================================

// Estudiantes reales (13 estudiantes como en BD)
const estudiantesDB = [
    { id: 1, codigo: 'SIS2025001', nombre: 'Carlos Mendoza López', carrera: 'Ingeniería en Sistemas', cuatrimestre: 5, promedio: 82.5, email: 'carlos.mendoza@unitec.edu.ni', telefono: '8888-1001', estado: 'pendiente', clases: 4, creditos: 16 },
    { id: 2, codigo: 'SIS2025002', nombre: 'Ana Flores García', carrera: 'Ingeniería en Sistemas', cuatrimestre: 5, promedio: 88.2, email: 'ana.flores@unitec.edu.ni', telefono: '8888-1002', estado: 'completado', clases: 4, creditos: 16 },
    { id: 3, codigo: 'SIS2025003', nombre: 'Luis Ramírez Vega', carrera: 'Ingeniería en Sistemas', cuatrimestre: 6, promedio: 79.8, email: 'luis.ramirez@unitec.edu.ni', telefono: '8888-1003', estado: 'pago-pendiente', clases: 4, creditos: 16 },
    { id: 4, codigo: 'SIS2025004', nombre: 'Sofía Herrera Díaz', carrera: 'Ingeniería en Sistemas', cuatrimestre: 4, promedio: 91.5, email: 'sofia.herrera@unitec.edu.ni', telefono: '8888-1004', estado: 'pendiente', clases: 4, creditos: 16 },
    { id: 5, codigo: 'SIS2025005', nombre: 'Diego Castillo Mora', carrera: 'Ingeniería en Sistemas', cuatrimestre: 6, promedio: 76.3, email: 'diego.castillo@unitec.edu.ni', telefono: '8888-1005', estado: 'validado', clases: 4, creditos: 16 },
    { id: 6, codigo: 'IND2025001', nombre: 'María López Centeno', carrera: 'Ingeniería Industrial', cuatrimestre: 4, promedio: 84.7, email: 'maria.lopez@unitec.edu.ni', telefono: '8888-1006', estado: 'validado', clases: 5, creditos: 18 },
    { id: 7, codigo: 'IND2025002', nombre: 'José Martínez Rivas', carrera: 'Ingeniería Industrial', cuatrimestre: 5, promedio: 81.2, email: 'jose.martinez@unitec.edu.ni', telefono: '8888-1007', estado: 'pendiente', clases: 5, creditos: 18 },
    { id: 8, codigo: 'IND2025003', nombre: 'Laura Sánchez Tórrez', carrera: 'Ingeniería Industrial', cuatrimestre: 3, promedio: 89.4, email: 'laura.sanchez@unitec.edu.ni', telefono: '8888-1008', estado: 'pago-pendiente', clases: 4, creditos: 15 },
    { id: 9, codigo: 'DER2025001', nombre: 'Carmen Ruiz Pérez', carrera: 'Derecho', cuatrimestre: 4, promedio: 86.5, email: 'carmen.ruiz@unitec.edu.ni', telefono: '8888-1009', estado: 'pendiente', clases: 4, creditos: 16 },
    { id: 10, codigo: 'DER2025002', nombre: 'Pedro Jiménez López', carrera: 'Derecho', cuatrimestre: 5, promedio: 78.9, email: 'pedro.jimenez@unitec.edu.ni', telefono: '8888-1010', estado: 'pago-confirmado', clases: 5, creditos: 20 },
    { id: 11, codigo: 'DER2025003', nombre: 'Andrea Castro Silva', carrera: 'Derecho', cuatrimestre: 3, promedio: 92.1, email: 'andrea.castro@unitec.edu.ni', telefono: '8888-1011', estado: 'validado', clases: 4, creditos: 15 },
    { id: 12, codigo: 'TEL2025001', nombre: 'Roberto Díaz Cruz', carrera: 'Ingeniería en Telecomunicaciones', cuatrimestre: 4, promedio: 83.6, email: 'roberto.diaz@unitec.edu.ni', telefono: '8888-1012', estado: 'pago-confirmado', clases: 5, creditos: 20 },
    { id: 13, codigo: 'TEL2025002', nombre: 'Patricia Mora Vega', carrera: 'Ingeniería en Telecomunicaciones', cuatrimestre: 5, promedio: 87.3, email: 'patricia.mora@unitec.edu.ni', telefono: '8888-1013', estado: 'pendiente', clases: 4, creditos: 16 }
];

// Pagos en la base de datos
let pagosDB = [
    { id: 'PAG2023080045', id_estudiante: 1, codigo_estudiante: 'SIS2025001', estudiante: 'Carlos Mendoza López', carrera: 'Ingeniería en Sistemas', metodo: 'En Linea', monto: 9350.00, fecha: '2026-02-25 10:30 AM', estado: 'Pendiente', comprobante: 'comprobante1.pdf' },
    { id: 'PAG2023080122', id_estudiante: 6, codigo_estudiante: 'IND2025001', estudiante: 'María López Centeno', carrera: 'Ingeniería Industrial', metodo: 'Voucher', monto: 10250.00, fecha: '2026-02-24 02:15 PM', estado: 'Pendiente', comprobante: 'voucher1.pdf' },
    { id: 'PAG2023080098', id_estudiante: 12, codigo_estudiante: 'TEL2025001', estudiante: 'Roberto Díaz Cruz', carrera: 'Ingeniería en Telecomunicaciones', metodo: 'En Linea', monto: 9350.00, fecha: '2026-02-23 09:45 AM', estado: 'Pendiente', comprobante: 'comprobante2.pdf' },
    { id: 'PAG2023080101', id_estudiante: 3, codigo_estudiante: 'SIS2025003', estudiante: 'Luis Ramírez Vega', carrera: 'Ingeniería en Sistemas', metodo: 'Voucher', monto: 9350.00, fecha: '2026-02-22 11:20 AM', estado: 'Pendiente', comprobante: 'voucher2.pdf' },
    { id: 'PAG2023080105', id_estudiante: 10, codigo_estudiante: 'DER2025002', estudiante: 'Pedro Jiménez López', carrera: 'Derecho', metodo: 'En Linea', monto: 10250.00, fecha: '2026-02-21 03:30 PM', estado: 'Confirmado', comprobante: 'comprobante3.pdf' }
];

// Horarios por estudiante (simulación)
const horariosEstudiantes = {
    'SIS2025002': [ // Ana Flores - Inscripción completada
        { dia: 'Lunes', hora: '08:00 - 10:00', clase: 'Arquitectura de Computadoras', codigo: 'IC-0325', profesor: 'Prof. María González', aula: 'Aula 304' },
        { dia: 'Miércoles', hora: '08:00 - 10:00', clase: 'Arquitectura de Computadoras', codigo: 'IC-0325', profesor: 'Prof. María González', aula: 'Aula 304' },
        { dia: 'Martes', hora: '10:00 - 12:00', clase: 'Redes I', codigo: 'IC-0326', profesor: 'Prof. Carlos Ruiz', aula: 'Lab. Redes' },
        { dia: 'Jueves', hora: '10:00 - 12:00', clase: 'Redes I', codigo: 'IC-0326', profesor: 'Prof. Carlos Ruiz', aula: 'Lab. Redes' }
    ],
    'TEL2025001': [ // Roberto Díaz - Pago confirmado
        { dia: 'Lunes', hora: '14:00 - 16:00', clase: 'Circuitos Eléctricos', codigo: 'IT-0217', profesor: 'Prof. Ana Mendoza', aula: 'Lab. Electrónica' },
        { dia: 'Miércoles', hora: '14:00 - 16:00', clase: 'Circuitos Eléctricos', codigo: 'IT-0217', profesor: 'Prof. Ana Mendoza', aula: 'Lab. Electrónica' },
        { dia: 'Martes', hora: '08:00 - 10:00', clase: 'Análisis Vectorial', codigo: 'IT-0218', profesor: 'Prof. Roberto Silva', aula: 'Aula 405' },
        { dia: 'Jueves', hora: '08:00 - 10:00', clase: 'Análisis Vectorial', codigo: 'IT-0218', profesor: 'Prof. Roberto Silva', aula: 'Aula 405' }
    ]
};

// =====================================================
// INICIALIZACIÓN
// =====================================================
document.addEventListener('DOMContentLoaded', function() {
    cargarDatosAdministrador();
    cargarTablaEstudiantes();
    cargarPagosPendientes();
    inicializarNavegacion();
    actualizarEstadisticas();
});

function cargarDatosAdministrador() {
    const userData = admins[userId] || admins['14'];
    
    document.getElementById('userName').textContent = userData.nombre;
    document.getElementById('userInfo').textContent = `ID: ${userData.codigo} | ${userData.departamento}`;
    document.getElementById('userExtra').textContent = `${userData.cargo} | Nivel ${userData.nivel}`;
    document.getElementById('userContact').innerHTML = `<i class="fas fa-phone"></i> ${userData.telefono} | <i class="fas fa-envelope"></i> ${userData.email}`;
    document.getElementById('profileAvatar').src = userData.avatar;
    document.getElementById('modalAvatar').src = userData.avatar;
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
            if (targetId === '#estudiantes') {
                cargarTablaEstudiantes();
            } else if (targetId === '#pagos') {
                cargarPagosPendientes();
            }
        });
    });
}

function actualizarEstadisticas() {
    const totalEstudiantes = estudiantesDB.length;
    const pagosPendientes = pagosDB.filter(p => p.estado === 'Pendiente').length;
    const pagosConfirmados = pagosDB.filter(p => p.estado === 'Confirmado').length;
    
    // Actualizar contadores en footer si existen
    const footerStats = document.querySelector('.footer-stats');
    if (footerStats) {
        footerStats.textContent = `${totalEstudiantes} estudiantes | ${pagosConfirmados} pagos confirmados | 45 clases asignadas`;
    }
}

// =====================================================
// FUNCIONES DE PERFIL
// =====================================================
function openModal() {
    const userData = admins[userId] || admins['14'];
    
    document.getElementById('editNombre').value = userData.nombre;
    document.getElementById('editEmail').value = userData.email;
    document.getElementById('editTelefono').value = userData.telefono;
    document.getElementById('editDepartamento').value = userData.departamento;
    
    document.getElementById('editProfileModal').classList.add('active');
}

function closeModal() {
    document.getElementById('editProfileModal').classList.remove('active');
}

function saveProfile() {
    const email = document.getElementById('editEmail').value;
    const telefono = document.getElementById('editTelefono').value;
    
    document.getElementById('userContact').innerHTML = `<i class="fas fa-phone"></i> ${telefono} | <i class="fas fa-envelope"></i> ${email}`;
    
    showSuccessMessage('Perfil actualizado exitosamente');
    closeModal();
}

// =====================================================
// FUNCIONES DE CONFIGURACIÓN
// =====================================================
function guardarConfiguracion() {
    const fechaInicio = document.getElementById('fecha-inicio').value;
    const fechaFin = document.getElementById('fecha-fin').value;
    const horario = document.getElementById('horario').value;
    
    console.log('Configuración guardada:', { fechaInicio, fechaFin, horario });
    
    document.getElementById('configConfirmacion').style.display = 'block';
    setTimeout(() => {
        document.getElementById('configConfirmacion').style.display = 'none';
    }, 3000);
    
    showSuccessMessage('Configuración guardada');
}

function cambiarEstadoProceso(proceso, estado) {
    showSuccessMessage(`Proceso ${estado ? 'habilitado' : 'deshabilitado'}`);
}

function habilitarTodos() {
    document.getElementById('toggle-preinscripcion').checked = true;
    document.getElementById('toggle-pago').checked = true;
    document.getElementById('toggle-inscripcion').checked = true;
    document.getElementById('toggle-horarios').checked = true;
    
    showSuccessMessage('Todos los procesos habilitados');
}

function detenerTodos() {
    document.getElementById('toggle-preinscripcion').checked = false;
    document.getElementById('toggle-pago').checked = false;
    document.getElementById('toggle-inscripcion').checked = false;
    document.getElementById('toggle-horarios').checked = false;
    
    showSuccessMessage('Todos los procesos detenidos');
}

// =====================================================
// FUNCIONES DE ANUNCIOS
// =====================================================
function publicarAnuncio() {
    const titulo = document.getElementById('anuncio-titulo').value;
    const contenido = document.getElementById('anuncio-contenido').value;
    const tipo = document.getElementById('anuncio-tipo').value;
    
    if (!titulo || !contenido) {
        alert('Por favor complete título y contenido del anuncio');
        return;
    }
    
    document.getElementById('anuncio-preview-titulo').textContent = titulo;
    document.getElementById('anuncio-preview-contenido').textContent = contenido;
    document.getElementById('anuncio-preview-tipo').textContent = `Tipo: ${tipo}`;
    document.getElementById('anuncios-preview').style.display = 'block';
    
    showSuccessMessage('Comunicado publicado exitosamente');
    
    document.getElementById('anuncio-titulo').value = '';
    document.getElementById('anuncio-contenido').value = '';
}

// =====================================================
// FUNCIONES DE ESTUDIANTES - TABLA PRINCIPAL
// =====================================================
function cargarTablaEstudiantes() {
    const tbody = document.querySelector('#tabla-estudiantes tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    estudiantesDB.forEach(est => {
        const estadoClass = getEstadoClass(est.estado);
        const estadoTexto = getEstadoTexto(est.estado);
        const acciones = generarAcciones(est);
        
        const row = document.createElement('tr');
        row.setAttribute('data-estado', est.estado);
        row.setAttribute('data-carrera', est.carrera.toLowerCase().replace(/\s+/g, ''));
        row.innerHTML = `
            <td>${est.codigo}</td>
            <td>${est.nombre}</td>
            <td>${est.carrera}</td>
            <td>${est.clases} clases (${est.creditos} créditos)</td>
            <td><span class="status-badge ${estadoClass}">${estadoTexto}</span></td>
            <td>${acciones}</td>
        `;
        tbody.appendChild(row);
    });
    
    actualizarContadorTabla();
}

function getEstadoClass(estado) {
    const clases = {
        'pendiente': 'pending',
        'validado': 'validated',
        'pago-pendiente': 'payment-pending',
        'pago-confirmado': 'payment-confirmed',
        'completado': 'completed'
    };
    return clases[estado] || 'pending';
}

function getEstadoTexto(estado) {
    const textos = {
        'pendiente': 'Preinscripción pendiente',
        'validado': 'Preinscripción validada',
        'pago-pendiente': 'Pago pendiente',
        'pago-confirmado': 'Pago confirmado',
        'completado': 'Inscripción completada'
    };
    return textos[estado] || estado;
}

function generarAcciones(estudiante) {
    let acciones = `
        <button class="btn-action view-btn" onclick="verDetalles('${estudiante.codigo}')" title="Ver detalles">
            <i class="fas fa-eye"></i>
        </button>
    `;
    
    if (estudiante.estado === 'pendiente') {
        acciones += `
            <button class="btn-action validate-btn" onclick="validarPreinscripcion('${estudiante.codigo}')" title="Validar preinscripción">
                <i class="fas fa-check"></i>
            </button>
            <button class="btn-action remind-btn" onclick="enviarRecordatorio('${estudiante.codigo}')" title="Enviar recordatorio">
                <i class="fas fa-bell"></i>
            </button>
        `;
    } else if (estudiante.estado === 'validado') {
        acciones += `
            <button class="btn-action edit-btn" onclick="editarEstudiante('${estudiante.codigo}')" title="Editar">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn-action remind-btn" onclick="enviarRecordatorio('${estudiante.codigo}')" title="Enviar recordatorio">
                <i class="fas fa-bell"></i>
            </button>
        `;
    } else if (estudiante.estado === 'pago-confirmado') {
        acciones += `
            <button class="btn-action schedule-btn" onclick="asignarHorario('${estudiante.codigo}')" title="Asignar horario">
                <i class="fas fa-calendar-plus"></i>
            </button>
        `;
    } else if (estudiante.estado === 'completado') {
        acciones += `
            <button class="btn-action schedule-btn" onclick="verHorarioEstudiante('${estudiante.codigo}')" title="Ver horario">
                <i class="fas fa-calendar-alt"></i>
            </button>
        `;
    } else if (estudiante.estado === 'pago-pendiente') {
        acciones += `
            <button class="btn-action remind-btn" onclick="enviarRecordatorio('${estudiante.codigo}')" title="Enviar recordatorio">
                <i class="fas fa-bell"></i>
            </button>
        `;
    }
    
    return acciones;
}

function actualizarContadorTabla() {
    const total = estudiantesDB.length;
    const info = document.querySelector('.table-info p');
    if (info) {
        info.textContent = `Mostrando ${total} de ${total} estudiantes`;
    }
}

// =====================================================
// ACCIONES DE ESTUDIANTES
// =====================================================
function verDetalles(codigo) {
    const estudiante = estudiantesDB.find(e => e.codigo === codigo);
    if (!estudiante) return;
    
    const detalles = `
        Estudiante: ${estudiante.nombre}
        Código: ${estudiante.codigo}
        Carrera: ${estudiante.carrera}
        Cuatrimestre: ${estudiante.cuatrimestre}
        Promedio: ${estudiante.promedio}
        Email: ${estudiante.email}
        Teléfono: ${estudiante.telefono}
        Estado: ${getEstadoTexto(estudiante.estado)}
    `;
    
    alert(detalles);
}

function validarPreinscripcion(codigo) {
    const estudiante = estudiantesDB.find(e => e.codigo === codigo);
    if (!estudiante) return;
    
    // Cambiar estado en "base de datos"
    estudiante.estado = 'validado';
    
    // Actualizar UI
    cargarTablaEstudiantes();
    
    showSuccessMessage(`Preinscripción de ${estudiante.nombre} validada`);
    
    // Registrar en logs
    console.log(`Preinscripción validada: ${codigo} por admin ${userId}`);
}

function enviarRecordatorio(codigo) {
    const estudiante = estudiantesDB.find(e => e.codigo === codigo);
    if (!estudiante) return;
    
    showSuccessMessage(`Recordatorio enviado a ${estudiante.nombre}`);
}

function editarEstudiante(codigo) {
    const estudiante = estudiantesDB.find(e => e.codigo === codigo);
    if (!estudiante) return;
    
    // Simulación de edición - en realidad abriría un modal
    const nuevoTelefono = prompt('Ingrese nuevo teléfono:', estudiante.telefono);
    if (nuevoTelefono) {
        estudiante.telefono = nuevoTelefono;
        showSuccessMessage(`Información de ${estudiante.nombre} actualizada`);
    }
}

function asignarHorario(codigo) {
    const estudiante = estudiantesDB.find(e => e.codigo === codigo);
    if (!estudiante) return;
    
    // Cambiar estado a completado
    estudiante.estado = 'completado';
    
    // Crear horario de ejemplo si no existe
    if (!horariosEstudiantes[codigo]) {
        horariosEstudiantes[codigo] = [
            { dia: 'Lunes', hora: '08:00 - 10:00', clase: 'Clase Asignada', codigo: 'XXX-000', profesor: 'Prof. Ejemplo', aula: 'Aula 100' }
        ];
    }
    
    cargarTablaEstudiantes();
    showSuccessMessage(`Horario asignado a ${estudiante.nombre}`);
    
    // Redirigir a horarios
    document.querySelector('a[href="#horarios"]').click();
}

function verHorarioEstudiante(codigo) {
    const horario = horariosEstudiantes[codigo];
    const estudiante = estudiantesDB.find(e => e.codigo === codigo);
    
    if (!horario || horario.length === 0) {
        alert(`No hay horario asignado para ${estudiante?.nombre || codigo}`);
        return;
    }
    
    // Construir mensaje de horario
    let mensaje = `Horario de ${estudiante?.nombre || codigo}:\n\n`;
    horario.forEach(h => {
        mensaje += `${h.dia} ${h.hora}: ${h.clase} (${h.codigo})\n`;
        mensaje += `   Prof. ${h.profesor} - ${h.aula}\n\n`;
    });
    
    alert(mensaje);
    
    // Opcional: redirigir a sección de horarios
    document.querySelector('a[href="#horarios"]').click();
}

// =====================================================
// FILTROS DE TABLA
// =====================================================
function filtrarTabla() {
    const filtroEstado = document.getElementById('filtro-estado').value;
    const filtroCarrera = document.getElementById('filtro-carrera').value;
    const filas = document.querySelectorAll('#tabla-estudiantes tbody tr');
    
    filas.forEach(fila => {
        const estado = fila.getAttribute('data-estado');
        const carrera = fila.getAttribute('data-carrera');
        
        let mostrar = true;
        
        if (filtroEstado !== 'todos' && estado !== filtroEstado) mostrar = false;
        if (filtroCarrera !== 'todos' && !carrera?.includes(filtroCarrera)) mostrar = false;
        
        fila.style.display = mostrar ? '' : 'none';
    });
}

function buscarEnTabla() {
    const texto = document.getElementById('buscar-estudiante-tabla').value.toLowerCase();
    const filas = document.querySelectorAll('#tabla-estudiantes tbody tr');
    
    filas.forEach(fila => {
        const nombre = fila.cells[1]?.textContent.toLowerCase() || '';
        const id = fila.cells[0]?.textContent.toLowerCase() || '';
        
        fila.style.display = (nombre.includes(texto) || id.includes(texto)) ? '' : 'none';
    });
}

// =====================================================
// FUNCIONES DE PAGOS
// =====================================================
function cargarPagosPendientes() {
    const container = document.querySelector('.payments-list');
    if (!container) return;
    
    const pagosPendientes = pagosDB.filter(p => p.estado === 'Pendiente');
    
    if (pagosPendientes.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay pagos pendientes</p>';
        return;
    }
    
    let html = '<h3>Pagos Pendientes de Confirmación</h3>';
    
    pagosPendientes.forEach(pago => {
        html += `
            <div class="payment-item" id="pago-${pago.id}">
                <div class="payment-details">
                    <div class="payment-id">
                        <h4>Pago #${pago.id}</h4>
                        <p>ID Estudiante: ${pago.codigo_estudiante}</p>
                    </div>
                    <div class="payment-info">
                        <p><strong>Estudiante:</strong> ${pago.estudiante}</p>
                        <p><strong>Carrera:</strong> ${pago.carrera}</p>
                        <p><strong>Método:</strong> ${pago.metodo}</p>
                    </div>
                    <div class="payment-amount">
                        <h4>C$ ${pago.monto.toFixed(2)}</h4>
                        <p>Fecha: ${pago.fecha}</p>
                    </div>
                </div>
                <div class="payment-actions">
                    <button class="btn btn-confirm" onclick="confirmarPago('${pago.id}')">
                        <i class="fas fa-check"></i> Confirmar Pago
                    </button>
                    <button class="btn btn-reject" onclick="rechazarPago('${pago.id}')">
                        <i class="fas fa-times"></i> Rechazar
                    </button>
                    <button class="btn btn-view-voucher" onclick="verComprobante('${pago.id}')">
                        <i class="fas fa-file-pdf"></i> ${pago.metodo === 'Voucher' ? 'Ver Voucher' : 'Ver Comprobante'}
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    actualizarResumenPagos();
}

function actualizarResumenPagos() {
    const pendientes = pagosDB.filter(p => p.estado === 'Pendiente').length;
    const confirmados = pagosDB.filter(p => p.estado === 'Confirmado').length;
    
    const montoPendiente = pagosDB
        .filter(p => p.estado === 'Pendiente')
        .reduce((sum, p) => sum + p.monto, 0);
    
    const montoConfirmado = pagosDB
        .filter(p => p.estado === 'Confirmado')
        .reduce((sum, p) => sum + p.monto, 0);
    
    // Actualizar tarjetas de resumen
    const summaryCards = document.querySelector('.summary-cards');
    if (summaryCards) {
        summaryCards.innerHTML = `
            <div class="summary-card">
                <div class="summary-icon pending">
                    <i class="fas fa-clock"></i>
                </div>
                <div class="summary-info">
                    <h4>Pendientes</h4>
                    <p class="summary-count">${pendientes}</p>
                    <p class="summary-amount">C$ ${montoPendiente.toFixed(2)}</p>
                </div>
            </div>
            
            <div class="summary-card">
                <div class="summary-icon confirmed">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="summary-info">
                    <h4>Confirmados</h4>
                    <p class="summary-count">${confirmados}</p>
                    <p class="summary-amount">C$ ${montoConfirmado.toFixed(2)}</p>
                </div>
            </div>
        `;
    }
}

function confirmarPago(pagoId) {
    const pago = pagosDB.find(p => p.id === pagoId);
    if (!pago) return;
    
    // Cambiar estado del pago
    pago.estado = 'Confirmado';
    
    // Actualizar estado del estudiante
    const estudiante = estudiantesDB.find(e => e.codigo === pago.codigo_estudiante);
    if (estudiante) {
        estudiante.estado = 'pago-confirmado';
    }
    
    // Remover de la lista visual
    const pagoElement = document.getElementById(`pago-${pagoId}`);
    if (pagoElement) {
        pagoElement.remove();
    }
    
    actualizarResumenPagos();
    cargarTablaEstudiantes();
    
    showSuccessMessage(`Pago ${pagoId} confirmado - Estudiante ${pago.estudiante} ahora puede recibir horario`);
    
    console.log(`Pago confirmado: ${pagoId} por admin ${userId}`);
}

function rechazarPago(pagoId) {
    const pago = pagosDB.find(p => p.id === pagoId);
    if (!pago) return;
    
    if (confirm(`¿Está seguro de rechazar el pago ${pagoId} de ${pago.estudiante}?`)) {
        // Eliminar el pago (o marcar como rechazado)
        const index = pagosDB.findIndex(p => p.id === pagoId);
        if (index !== -1) {
            pagosDB.splice(index, 1);
        }
        
        // Remover de la lista visual
        const pagoElement = document.getElementById(`pago-${pagoId}`);
        if (pagoElement) {
            pagoElement.remove();
        }
        
        actualizarResumenPagos();
        showSuccessMessage(`Pago ${pagoId} rechazado`);
        
        console.log(`Pago rechazado: ${pagoId} por admin ${userId}`);
    }
}

function verComprobante(pagoId) {
    const pago = pagosDB.find(p => p.id === pagoId);
    if (!pago) return;
    
    alert(`Mostrando comprobante: ${pago.comprobante}\nPago: ${pago.id}\nEstudiante: ${pago.estudiante}\nMonto: C$ ${pago.monto.toFixed(2)}`);
}

// =====================================================
// FUNCIONES DE EXCEPCIÓN
// =====================================================
function openExcepcionModal() {
    document.getElementById('excepcionModal').classList.add('active');
    document.getElementById('buscarEstudiante').value = '';
    document.getElementById('resultadosBusqueda').innerHTML = '';
    document.getElementById('estudianteSeleccionado').style.display = 'none';
    document.getElementById('nombreArchivo').textContent = 'Ningún archivo seleccionado';
    estudianteSeleccionadoExcepcion = null;
    razonSeleccionada = null;
    
    document.querySelectorAll('.razon-card').forEach(card => {
        card.classList.remove('selected');
    });
}

function closeExcepcionModal() {
    document.getElementById('excepcionModal').classList.remove('active');
}

document.getElementById('buscarEstudiante')?.addEventListener('input', function(e) {
    const termino = e.target.value.toLowerCase();
    
    if (termino.length < 2) {
        document.getElementById('resultadosBusqueda').innerHTML = '';
        return;
    }
    
    const resultados = estudiantesDB.filter(e => 
        e.codigo.toLowerCase().includes(termino) || 
        e.nombre.toLowerCase().includes(termino)
    );
    
    mostrarResultadosBusqueda(resultados);
});

function mostrarResultadosBusqueda(resultados) {
    const container = document.getElementById('resultadosBusqueda');
    
    if (resultados.length === 0) {
        container.innerHTML = '<div style="padding: 20px; text-align: center; color: #666;">No se encontraron estudiantes</div>';
        return;
    }
    
    container.innerHTML = resultados.map(e => `
        <div class="result-item" onclick="seleccionarEstudianteExcepcion('${e.codigo}')">
            <h4>${e.nombre}</h4>
            <p><i class="fas fa-id-card"></i> ${e.codigo} | ${e.carrera} | Cuatrimestre ${e.cuatrimestre}</p>
        </div>
    `).join('');
}

function seleccionarEstudianteExcepcion(codigo) {
    const estudiante = estudiantesDB.find(e => e.codigo === codigo);
    if (estudiante) {
        estudianteSeleccionadoExcepcion = estudiante;
        
        document.getElementById('nombreSeleccionado').innerHTML = `<strong>Nombre:</strong> ${estudiante.nombre}`;
        document.getElementById('codigoSeleccionado').innerHTML = `<strong>Código:</strong> ${estudiante.codigo} | ${estudiante.carrera} | Cuat. ${estudiante.cuatrimestre}`;
        document.getElementById('estudianteSeleccionado').style.display = 'block';
        document.getElementById('resultadosBusqueda').innerHTML = '';
        document.getElementById('buscarEstudiante').value = '';
    }
}

function selectRazon(element, razon) {
    razonSeleccionada = razon;
    
    document.querySelectorAll('.razon-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    element.classList.add('selected');
}

document.getElementById('evidenciaExcepcion')?.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        document.getElementById('nombreArchivo').textContent = file.name;
    }
});

function guardarExcepcion() {
    if (!estudianteSeleccionadoExcepcion) {
        alert('Por favor, selecciona un estudiante');
        return;
    }
    
    if (!razonSeleccionada) {
        alert('Por favor, selecciona una razón para la excepción');
        return;
    }
    
    const justificacion = document.getElementById('justificacionExcepcion').value;
    const dias = document.getElementById('diasVigencia').value;
    const evidencia = document.getElementById('evidenciaExcepcion').files[0];
    
    if (!justificacion) {
        alert('Por favor, proporciona una justificación detallada');
        return;
    }
    
    // Crear excepción
    const excepcion = {
        estudiante: estudianteSeleccionadoExcepcion,
        razon: razonSeleccionada,
        justificacion: justificacion,
        dias: dias,
        evidencia: evidencia ? evidencia.name : null,
        fecha: new Date().toISOString(),
        admin: userId
    };
    
    console.log('Excepción creada:', excepcion);
    
    // Cambiar estado del estudiante para permitir inscripción
    estudianteSeleccionadoExcepcion.estado = 'excepcion-activa';
    cargarTablaEstudiantes();
    
    showSuccessMessage(`Excepción habilitada para ${estudianteSeleccionadoExcepcion.nombre}`);
    closeExcepcionModal();
}

// =====================================================
// FUNCIONES DE HORARIOS
// =====================================================
function filtrarHorarios() {
    const carrera = document.getElementById('filtro-carrera-horarios').value;
    const cuatrimestre = document.getElementById('filtro-cuatrimestre').value;
    const modalidad = document.getElementById('filtro-modalidad').value;
    
    console.log('Filtrando horarios:', { carrera, cuatrimestre, modalidad });
    
    const items = document.querySelectorAll('.class-item');
    items.forEach(item => {
        const itemCarrera = item.getAttribute('data-carrera');
        const itemModalidad = item.getAttribute('data-modalidad');
        
        let mostrar = true;
        
        if (carrera !== 'todas' && itemCarrera !== carrera) mostrar = false;
        if (modalidad !== 'todas' && itemModalidad !== modalidad) mostrar = false;
        
        item.style.display = mostrar ? 'flex' : 'none';
    });
}

function importarHorarios() {
    alert('Función de importación de horarios');
}

function exportarHorarios() {
    alert('Exportando horarios a Excel...');
}

function publicarHorarioPorCarrera() {
    const carrera = document.getElementById('filtro-carrera-horarios').value;
    
    if (carrera === 'todas') {
        if (!confirm('¿Está seguro de publicar horarios para TODAS las carreras?')) {
            return;
        }
    } else {
        if (!confirm(`¿Publicar horarios para todos los estudiantes de ${carrera}?`)) {
            return;
        }
    }
    
    // Marcar horarios como publicados
    document.querySelectorAll('.btn-publish').forEach(btn => {
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-check"></i> Publicado';
    });
    
    showSuccessMessage(`Horarios publicados para ${carrera === 'todas' ? 'todas las carreras' : carrera}`);
}

function asignarHorarioClase(codigo, nombre) {
    claseActual = { codigo, nombre };
    
    document.getElementById('titulo-asignacion').textContent = `Asignar Horario - ${nombre} (${codigo})`;
    document.getElementById('formulario-asignacion').style.display = 'block';
    document.getElementById('mensaje-seleccion').style.display = 'none';
}

function guardarHorario() {
    if (!claseActual) {
        alert('Selecciona una clase primero');
        return;
    }
    
    const profesor = document.getElementById('profesor').value;
    const aula = document.getElementById('aula').value;
    const dia = document.getElementById('dia').value;
    const horaInicio = document.getElementById('hora-inicio').value;
    const horaFin = document.getElementById('hora-fin').value;
    
    if (!profesor || !aula) {
        alert('Por favor completa los campos obligatorios');
        return;
    }
    
    // Crear horario en "base de datos"
    const nuevoHorario = {
        clase: claseActual,
        profesor,
        aula,
        dia,
        horaInicio,
        horaFin,
        publicado: false
    };
    
    console.log('Horario guardado:', nuevoHorario);
    showSuccessMessage(`Horario guardado para ${claseActual.nombre}`);
}

function publicarHorario() {
    if (!claseActual) {
        alert('Selecciona una clase primero');
        return;
    }
    
    showSuccessMessage(`Horario publicado para estudiantes`);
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
// FUNCIÓN DE MENSAJE DE ÉXITO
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

// =====================================================
// CERRAR MODALES AL HACER CLIC FUERA
// =====================================================
window.onclick = function(event) {
    const profileModal = document.getElementById('editProfileModal');
    const excepcionModal = document.getElementById('excepcionModal');
    
    if (event.target === profileModal) {
        closeModal();
    }
    if (event.target === excepcionModal) {
        closeExcepcionModal();
    }
}

// Hacer funciones globales
window.openModal = openModal;
window.closeModal = closeModal;
window.saveProfile = saveProfile;
window.guardarConfiguracion = guardarConfiguracion;
window.cambiarEstadoProceso = cambiarEstadoProceso;
window.habilitarTodos = habilitarTodos;
window.detenerTodos = detenerTodos;
window.publicarAnuncio = publicarAnuncio;
window.filtrarTabla = filtrarTabla;
window.buscarEnTabla = buscarEnTabla;
window.verDetalles = verDetalles;
window.validarPreinscripcion = validarPreinscripcion;
window.enviarRecordatorio = enviarRecordatorio;
window.editarEstudiante = editarEstudiante;
window.asignarHorario = asignarHorario;
window.verHorarioEstudiante = verHorarioEstudiante;
window.confirmarPago = confirmarPago;
window.rechazarPago = rechazarPago;
window.verComprobante = verComprobante;
window.openExcepcionModal = openExcepcionModal;
window.closeExcepcionModal = closeExcepcionModal;
window.selectRazon = selectRazon;
window.guardarExcepcion = guardarExcepcion;
window.filtrarHorarios = filtrarHorarios;
window.importarHorarios = importarHorarios;
window.exportarHorarios = exportarHorarios;
window.publicarHorarioPorCarrera = publicarHorarioPorCarrera;
window.asignarHorarioClase = asignarHorarioClase;
window.guardarHorario = guardarHorario;
window.publicarHorario = publicarHorario;