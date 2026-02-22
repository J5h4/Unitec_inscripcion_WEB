// Variables globales
let claseActual = null;
let estudianteSeleccionadoExcepcion = null;
let razonSeleccionada = null;

// Datos de estudiantes para búsqueda
const estudiantesDB = [
    { codigo: 'SIS2025001', nombre: 'Carlos Mendoza López', carrera: 'Ingeniería en Sistemas', cuatrimestre: 5 },
    { codigo: 'SIS2025002', nombre: 'Ana Flores García', carrera: 'Ingeniería en Sistemas', cuatrimestre: 5 },
    { codigo: 'SIS2025003', nombre: 'Luis Ramírez Vega', carrera: 'Ingeniería en Sistemas', cuatrimestre: 6 },
    { codigo: 'IND2025001', nombre: 'María López Centeno', carrera: 'Ingeniería Industrial', cuatrimestre: 4 },
    { codigo: 'IND2025002', nombre: 'José Martínez Rivas', carrera: 'Ingeniería Industrial', cuatrimestre: 5 },
    { codigo: 'DER2025001', nombre: 'Carmen Ruiz Pérez', carrera: 'Derecho', cuatrimestre: 4 },
    { codigo: 'DER2025002', nombre: 'Pedro Jiménez López', carrera: 'Derecho', cuatrimestre: 5 },
    { codigo: 'TEL2025001', nombre: 'Roberto Díaz Cruz', carrera: 'Ingeniería en Telecomunicaciones', cuatrimestre: 4 },
    { codigo: 'TEL2025002', nombre: 'Patricia Mora Vega', carrera: 'Ingeniería en Telecomunicaciones', cuatrimestre: 5 }
];

// Obtener ID de usuario de la URL
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id_usuario') || '4';

// Datos de administradores
const admins = {
    '4': {
        nombre: 'Lic. Roberto Aguilar',
        codigo: 'ADMIN001',
        departamento: 'Tecnología',
        cargo: 'Administrador del Sistema',
        nivel: 3,
        email: 'roberto.aguilar@unitec.edu.ni',
        telefono: '2278-3636 ext.101',
        avatar: 'https://ui-avatars.com/api/?name=Roberto+Aguilar&size=60&background=0F2854&color=fff'
    },
    '5': {
        nombre: 'Lic. Marta Silva',
        codigo: 'ADMIN002',
        departamento: 'Registro',
        cargo: 'Coordinador de Inscripciones',
        nivel: 2,
        email: 'marta.silva@unitec.edu.ni',
        telefono: '2278-3637 ext.102',
        avatar: 'https://ui-avatars.com/api/?name=Marta+Silva&size=60&background=1C4D8D&color=fff'
    }
};

// Cargar datos del usuario
function loadUserData() {
    return admins[userId] || admins['4'];
}

// Navegación entre secciones
document.addEventListener('DOMContentLoaded', function() {
    const userData = loadUserData();
    
    // Actualizar UI con datos del usuario
    document.getElementById('userName').textContent = userData.nombre;
    document.getElementById('userInfo').textContent = `ID: ${userData.codigo} | ${userData.departamento}`;
    document.getElementById('userExtra').textContent = `${userData.cargo} | Nivel ${userData.nivel}`;
    document.getElementById('userContact').innerHTML = `<i class="fas fa-phone"></i> ${userData.telefono} | <i class="fas fa-envelope"></i> ${userData.email}`;
    document.getElementById('profileAvatar').src = userData.avatar;
    document.getElementById('modalAvatar').src = userData.avatar;
    
    // Navegación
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
    
    // Inicializar filtros si existen
    initFilters();
});

// Funciones de Perfil
function openModal() {
    const userData = loadUserData();
    
    document.getElementById('modalAvatar').src = userData.avatar;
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

// Funciones de Configuración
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
    console.log(`Proceso ${proceso} ${estado ? 'habilitado' : 'deshabilitado'}`);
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

// Funciones de Anuncios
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
    
    // Limpiar formulario
    document.getElementById('anuncio-titulo').value = '';
    document.getElementById('anuncio-contenido').value = '';
}

// Funciones de Estudiantes
function filtrarTabla() {
    const filtroEstado = document.getElementById('filtro-estado').value;
    const filtroCarrera = document.getElementById('filtro-carrera').value;
    const filas = document.querySelectorAll('#tabla-estudiantes tbody tr');
    
    filas.forEach(fila => {
        const estado = fila.getAttribute('data-estado');
        const carrera = fila.getAttribute('data-carrera');
        
        if ((filtroEstado === 'todos' || estado === filtroEstado) && 
            (filtroCarrera === 'todos' || carrera === filtroCarrera)) {
            fila.style.display = '';
        } else {
            fila.style.display = 'none';
        }
    });
}

function buscarEnTabla() {
    const texto = document.getElementById('buscar-estudiante-tabla').value.toLowerCase();
    const filas = document.querySelectorAll('#tabla-estudiantes tbody tr');
    
    filas.forEach(fila => {
        const nombre = fila.cells[1].textContent.toLowerCase();
        const id = fila.cells[0].textContent.toLowerCase();
        
        if (nombre.includes(texto) || id.includes(texto)) {
            fila.style.display = '';
        } else {
            fila.style.display = 'none';
        }
    });
}

function verDetalles(codigo) {
    alert(`Mostrando detalles del estudiante ${codigo}`);
}

function validarEstudiante(codigo) {
    alert(`Validando preinscripción del estudiante ${codigo}`);
    showSuccessMessage(`Estudiante ${codigo} validado`);
}

function enviarRecordatorio(codigo) {
    alert(`Recordatorio enviado al estudiante ${codigo}`);
    showSuccessMessage(`Recordatorio enviado a ${codigo}`);
}

function editarEstudiante(codigo) {
    alert(`Editando información del estudiante ${codigo}`);
}

function asignarHorario(codigo) {
    alert(`Asignando horario para el estudiante ${codigo}`);
    document.querySelector('a[href="#horarios"]').click();
}

function verHorario(codigo) {
    alert(`Mostrando horario del estudiante ${codigo}`);
}

// Funciones de Pagos
function confirmarPago(pagoId) {
    if (confirm(`¿Confirmar pago ${pagoId}?`)) {
        showSuccessMessage(`Pago ${pagoId} confirmado`);
        
        // Simular actualización en BD
        setTimeout(() => {
            console.log('Pago confirmado en BD:', pagoId);
        }, 500);
    }
}

function rechazarPago(pagoId) {
    if (confirm(`¿Rechazar pago ${pagoId}?`)) {
        showSuccessMessage(`Pago ${pagoId} rechazado`);
    }
}

function verComprobante(pagoId) {
    alert(`Mostrando comprobante del pago ${pagoId}`);
}

// Funciones de Excepción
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

// Búsqueda de estudiantes en modal de excepción
document.getElementById('buscarEstudiante').addEventListener('input', function(e) {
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

// Manejo de archivo de evidencia
document.getElementById('evidenciaExcepcion').addEventListener('change', function(e) {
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
    
    // Simular guardado en base de datos
    console.log('Excepción creada:', {
        estudiante: estudianteSeleccionadoExcepcion,
        razon: razonSeleccionada,
        justificacion: justificacion,
        dias: dias,
        evidencia: evidencia ? evidencia.name : null
    });
    
    showSuccessMessage(`Excepción habilitada para ${estudianteSeleccionadoExcepcion.nombre}`);
    closeExcepcionModal();
}

// Funciones de Horarios
function filtrarHorarios() {
    const carrera = document.getElementById('filtro-carrera-horarios').value;
    const cuatrimestre = document.getElementById('filtro-cuatrimestre').value;
    const modalidad = document.getElementById('filtro-modalidad').value;
    
    console.log('Filtrando horarios:', { carrera, cuatrimestre, modalidad });
    
    // Filtrar elementos visualmente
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

function initFilters() {
    // Inicializar filtros si es necesario
    console.log('Filtros inicializados');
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
    const modalidad = document.getElementById('modalidad-especial').value;
    const notas = document.getElementById('notas').value;
    
    if (!profesor || !aula) {
        alert('Por favor completa los campos obligatorios');
        return;
    }
    
    // Simular guardado
    console.log('Horario guardado:', {
        clase: claseActual,
        profesor,
        aula,
        dia,
        horaInicio,
        horaFin,
        modalidad,
        notas
    });
    
    showSuccessMessage(`Horario guardado para ${claseActual.nombre}`);
}

function publicarHorario() {
    if (!claseActual) {
        alert('Selecciona una clase primero');
        return;
    }
    
    showSuccessMessage(`Horario publicado para estudiantes`);
}

// Funciones de Avatar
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

// Función para mostrar mensaje de éxito
function showSuccessMessage(mensaje) {
    const msg = document.getElementById('successMessage');
    document.getElementById('successMessageText').textContent = mensaje;
    msg.style.display = 'block';
    
    setTimeout(() => {
        msg.style.display = 'none';
    }, 3000);
}

// Función para mostrar loading (opcional)
function showLoading() {
    // Implementar si se desea
    console.log('Cargando...');
}

function hideLoading() {
    // Implementar si se desea
    console.log('Carga completa');
}

// Cerrar modales al hacer clic fuera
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

// Funciones de validación de notas (para página de estudiante)
function validarNotasEstudiante() {
    const codigoEstudiante = document.getElementById('codigoEstudiante')?.textContent;
    
    if (!codigoEstudiante) return;
    
    showLoading();
    
    setTimeout(() => {
        const clasesValidadas = [
            { codigo: 'IC-0325', nombre: 'Arquitectura de Computadoras', estado: 'Aprobado' },
            { codigo: 'IC-0326', nombre: 'Redes I', estado: 'Aprobado' },
            { codigo: 'IC-0327', nombre: 'Ingeniería de Software I', estado: 'Pendiente' },
            { codigo: 'IC-0328', nombre: 'Programación de Bases de Datos', estado: 'Aprobado' }
        ];
        
        actualizarInterfazValidacion(clasesValidadas);
        hideLoading();
    }, 1500);
}

function actualizarInterfazValidacion(clases) {
    const container = document.querySelector('.courses-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    clases.forEach(clase => {
        const card = document.createElement('div');
        card.className = `course-card ${clase.estado === 'Aprobado' ? 'validada' : 'pendiente'}`;
        card.innerHTML = `
            <div class="course-header">
                <h4>${clase.nombre}</h4>
                <span class="course-code">${clase.codigo}</span>
            </div>
            <div class="course-status">
                <div class="status ${clase.estado === 'Aprobado' ? 'approved' : 'pending'}">
                    <i class="fas ${clase.estado === 'Aprobado' ? 'fa-check-circle' : 'fa-clock'}"></i>
                    ${clase.estado === 'Aprobado' ? 'Apto para continuar' : 'Pendiente de aprobación'}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
    
    const todasAprobadas = clases.every(c => c.estado === 'Aprobado');
    const btnNext = document.querySelector('.btn-next');
    if (btnNext) btnNext.disabled = !todasAprobadas;
}

function cargarHorarioEstudiante() {
    const codigoEstudiante = document.getElementById('codigoEstudiante')?.textContent;
    const carrera = document.getElementById('carreraEstudiante')?.textContent;
    
    if (!codigoEstudiante || !carrera) return;
    
    setTimeout(() => {
        const horarios = [
            { dia: 'Lunes', hora: '08:00 - 10:00', clase: 'Arquitectura de Computadoras', codigo: 'IC-0325', profesor: 'Prof. María González', aula: 'Aula 304' },
            { dia: 'Miércoles', hora: '08:00 - 10:00', clase: 'Arquitectura de Computadoras', codigo: 'IC-0325', profesor: 'Prof. María González', aula: 'Aula 304' },
            { dia: 'Martes', hora: '10:00 - 12:00', clase: 'Redes I', codigo: 'IC-0326', profesor: 'Prof. Carlos Ruiz', aula: 'Lab. Redes' },
            { dia: 'Jueves', hora: '10:00 - 12:00', clase: 'Redes I', codigo: 'IC-0326', profesor: 'Prof. Carlos Ruiz', aula: 'Lab. Redes' }
        ];
        
        generarTablaHorario(horarios);
        const notice = document.querySelector('.classes-notice');
        const preview = document.querySelector('.schedule-preview');
        if (notice) notice.style.display = 'none';
        if (preview) preview.style.display = 'block';
    }, 1000);
}

function generarTablaHorario(horarios) {
    // Implementar según necesidad
    console.log('Generando tabla de horarios:', horarios);
}