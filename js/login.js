// Función para cambiar entre pestañas de login
function switchTab(tipo) {
    const tabs = document.querySelectorAll('.login-tab');
    const forms = document.querySelectorAll('.login-form');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    forms.forEach(form => form.classList.remove('active'));
    
    if (tipo === 'estudiante') {
        tabs[0].classList.add('active');
        document.getElementById('login-estudiante').classList.add('active');
    } else {
        tabs[1].classList.add('active');
        document.getElementById('login-administrador').classList.add('active');
    }
}

// Función de login para estudiante
function loginEstudiante(event) {
    event.preventDefault();
    
    const username = document.getElementById('estudiante-user').value;
    const password = document.getElementById('estudiante-pass').value;
    const messageBox = document.getElementById('message-estudiante');
    
    // Usuarios estudiantes de prueba (basados en la base de datos)
    const usuariosEstudiantes = [
        { user: 'carlos.mendoza', email: 'carlos.mendoza@unitec.edu.ni', pass: 'sistemas123', id: '1' },
        { user: 'ana.flores', email: 'ana.flores@unitec.edu.ni', pass: 'sistemas123', id: '2' },
        { user: 'luis.ramirez', email: 'luis.ramirez@unitec.edu.ni', pass: 'sistemas123', id: '3' },
        { user: 'sofia.herrera', email: 'sofia.herrera@unitec.edu.ni', pass: 'sistemas123', id: '4' },
        { user: 'diego.castillo', email: 'diego.castillo@unitec.edu.ni', pass: 'sistemas123', id: '5' },
        { user: 'maria.lopez', email: 'maria.lopez@unitec.edu.ni', pass: 'industrial123', id: '6' },
        { user: 'jose.martinez', email: 'jose.martinez@unitec.edu.ni', pass: 'industrial123', id: '7' },
        { user: 'laura.sanchez', email: 'laura.sanchez@unitec.edu.ni', pass: 'industrial123', id: '8' },
        { user: 'carmen.ruiz', email: 'carmen.ruiz@unitec.edu.ni', pass: 'derecho123', id: '9' },
        { user: 'pedro.jimenez', email: 'pedro.jimenez@unitec.edu.ni', pass: 'derecho123', id: '10' },
        { user: 'andrea.castro', email: 'andrea.castro@unitec.edu.ni', pass: 'derecho123', id: '11' },
        { user: 'roberto.diaz', email: 'roberto.diaz@unitec.edu.ni', pass: 'teleco123', id: '12' },
        { user: 'patricia.mora', email: 'patricia.mora@unitec.edu.ni', pass: 'teleco123', id: '13' }
    ];
    
    const usuarioValido = usuariosEstudiantes.find(u => 
        u.user === username || u.email === username
    );
    
    if (usuarioValido && usuarioValido.pass === password) {
        messageBox.className = 'message-box success';
        messageBox.innerHTML = '✓ ¡Login exitoso! Redirigiendo al portal del estudiante...';
        
        setTimeout(() => {
            window.location.href = `estudiante.html?id_usuario=${usuarioValido.id}`;
        }, 1500);
    } else {
        messageBox.className = 'message-box error';
        messageBox.innerHTML = '✗ Error: Usuario o contraseña incorrectos. Intenta nuevamente.';
    }
    
    return false;
}

// Función de login para administrador
function loginAdministrador(event) {
    event.preventDefault();
    
    const username = document.getElementById('admin-user').value;
    const password = document.getElementById('admin-pass').value;
    const messageBox = document.getElementById('message-administrador');
    
    // Usuarios administradores
    const admins = [
        { user: 'admin.jimenez', pass: 'admin123', id: '14' },
        { user: 'admin.mercado', pass: 'admin123', id: '15' }
    ];
    
    const adminValido = admins.find(a => a.user === username);
    
    if (adminValido && adminValido.pass === password) {
        messageBox.className = 'message-box success';
        messageBox.innerHTML = '✓ ¡Login exitoso! Redirigiendo al panel administrativo...';
        
        setTimeout(() => {
            window.location.href = `admin.html?id_usuario=${adminValido.id}`;
        }, 1500);
    } else {
        messageBox.className = 'message-box error';
        messageBox.innerHTML = '✗ Error: Usuario o contraseña incorrectos. Intenta nuevamente.';
    }
    
    return false;
}