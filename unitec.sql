-- =====================================================
-- SISTEMA DE INSCRIPCIÓN DE CLASES - UNITEC NICARAGUA
-- Script completo de creación de base de datos
-- Fecha: 2026
-- =====================================================

-- =====================================================
-- CREACIÓN DE BASE DE DATOS
-- =====================================================
CREATE DATABASE UNITEC_Inscripcion;
GO

USE UNITEC_Inscripcion;
GO

-- =====================================================
-- TABLA DE USUARIOS (Base para login)
-- =====================================================
CREATE TABLE Usuarios (
    id_usuario INT PRIMARY KEY IDENTITY(1,1),
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    tipo_usuario VARCHAR(20) CHECK (tipo_usuario IN ('estudiante', 'administrador')),
    estado VARCHAR(20) DEFAULT 'activo' CHECK (estado IN ('activo', 'inactivo', 'bloqueado')),
    fecha_registro DATETIME DEFAULT GETDATE(),
    ultimo_acceso DATETIME NULL
);
GO

-- =====================================================
-- TABLA DE INFORMACIÓN PERSONAL
-- =====================================================
CREATE TABLE InformacionPersonal (
    id_info INT PRIMARY KEY IDENTITY(1,1),
    id_usuario INT UNIQUE FOREIGN KEY REFERENCES Usuarios(id_usuario),
    nombre_completo VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefono VARCHAR(20),
    direccion TEXT,
    fecha_nacimiento DATE,
    foto_perfil VARCHAR(255) DEFAULT 'default-avatar.png',
    CONSTRAINT FK_InfoPersonal_Usuario FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);
GO

-- =====================================================
-- TABLA DE ESTUDIANTES (Datos específicos)
-- =====================================================
CREATE TABLE Estudiantes (
    id_estudiante INT PRIMARY KEY IDENTITY(1,1),
    id_usuario INT UNIQUE FOREIGN KEY REFERENCES Usuarios(id_usuario),
    codigo_estudiante VARCHAR(20) UNIQUE NOT NULL,
    carrera VARCHAR(100) NOT NULL,
    cuatrimestre INT NOT NULL,
    promedio FLOAT,
    pensum VARCHAR(50)
);
GO

-- =====================================================
-- TABLA DE ADMINISTRADORES
-- =====================================================
CREATE TABLE Administradores (
    id_admin INT PRIMARY KEY IDENTITY(1,1),
    id_usuario INT UNIQUE FOREIGN KEY REFERENCES Usuarios(id_usuario),
    codigo_admin VARCHAR(20) UNIQUE NOT NULL,
    departamento VARCHAR(100) NOT NULL,
    cargo VARCHAR(100),
    nivel_acceso INT DEFAULT 1 -- 1=basico, 2=intermedio, 3=super
);
GO

-- =====================================================
-- TABLA DE CLASES
-- =====================================================
CREATE TABLE Clases (
    id_clase INT PRIMARY KEY IDENTITY(1,1),
    codigo_clase VARCHAR(20) UNIQUE NOT NULL,
    nombre_clase VARCHAR(100) NOT NULL,
    creditos INT,
    modalidad VARCHAR(50) CHECK (modalidad IN ('Presencial', 'Virtual', 'Hibrida')),
    cupo_maximo INT DEFAULT 30,
    carrera VARCHAR(100)
);
GO

-- =====================================================
-- TABLA DE HORARIOS
-- =====================================================
CREATE TABLE Horarios (
    id_horario INT PRIMARY KEY IDENTITY(1,1),
    id_clase INT FOREIGN KEY REFERENCES Clases(id_clase),
    profesor VARCHAR(100),
    aula VARCHAR(50),
    dia_semana VARCHAR(20),
    hora_inicio TIME,
    hora_fin TIME,
    publicado BIT DEFAULT 0
);
GO

-- =====================================================
-- TABLA DE PREINSCRIPCIONES
-- =====================================================
CREATE TABLE Preinscripciones (
    id_preinscripcion INT PRIMARY KEY IDENTITY(1,1),
    id_estudiante INT FOREIGN KEY REFERENCES Estudiantes(id_estudiante),
    id_clase INT FOREIGN KEY REFERENCES Clases(id_clase),
    estado_validacion VARCHAR(50) DEFAULT 'Pendiente' CHECK (estado_validacion IN ('Pendiente', 'Validado', 'Rechazado')),
    fecha_preinscripcion DATETIME DEFAULT GETDATE()
);
GO

-- =====================================================
-- TABLA DE PAGOS
-- =====================================================
CREATE TABLE Pagos (
    id_pago INT PRIMARY KEY IDENTITY(1,1),
    id_estudiante INT FOREIGN KEY REFERENCES Estudiantes(id_estudiante),
    monto DECIMAL(10,2) NOT NULL,
    metodo_pago VARCHAR(50) CHECK (metodo_pago IN ('En Linea', 'Voucher')),
    estado_pago VARCHAR(50) DEFAULT 'Pendiente' CHECK (estado_pago IN ('Pendiente', 'Confirmado', 'Rechazado')),
    fecha_pago DATETIME DEFAULT GETDATE(),
    comprobante_path VARCHAR(255)
);
GO

-- =====================================================
-- TABLA DE EXCEPCIONES DE INSCRIPCIÓN
-- =====================================================
CREATE TABLE ExcepcionesInscripcion (
    id_excepcion INT PRIMARY KEY IDENTITY(1,1),
    id_estudiante INT FOREIGN KEY REFERENCES Estudiantes(id_estudiante),
    id_admin INT FOREIGN KEY REFERENCES Administradores(id_admin),
    fecha_excepcion DATETIME DEFAULT GETDATE(),
    razon VARCHAR(50) CHECK (razon IN ('Debe Mensualidad', 'Justificacion', 'No pago a tiempo', 'Otro')),
    descripcion TEXT,
    evidencia_path VARCHAR(255) NULL,
    estado VARCHAR(20) DEFAULT 'activa' CHECK (estado IN ('activa', 'usada', 'expirada')),
    fecha_activacion DATETIME,
    fecha_expiracion DATETIME
);
GO

-- =====================================================
-- TABLA DE CONFIGURACIÓN DEL SISTEMA
-- =====================================================
CREATE TABLE Configuracion (
    id_config INT PRIMARY KEY IDENTITY(1,1),
    clave VARCHAR(50) UNIQUE NOT NULL,
    valor VARCHAR(255) NOT NULL,
    descripcion TEXT,
    fecha_actualizacion DATETIME DEFAULT GETDATE()
);
GO

-- =====================================================
-- TABLA DE LOGS DE ACTIVIDAD
-- =====================================================
CREATE TABLE LogsActividad (
    id_log INT PRIMARY KEY IDENTITY(1,1),
    id_usuario INT FOREIGN KEY REFERENCES Usuarios(id_usuario),
    accion VARCHAR(100) NOT NULL,
    descripcion TEXT,
    ip_address VARCHAR(50),
    fecha DATETIME DEFAULT GETDATE()
);
GO

-- =====================================================
-- INSERCIÓN DE USUARIOS
-- =====================================================
-- Estudiantes de Ingeniería en Sistemas
INSERT INTO Usuarios (username, password_hash, tipo_usuario, estado) VALUES
('carlos.mendoza', 'sistemas123', 'estudiante', 'activo'),
('ana.flores', 'sistemas123', 'estudiante', 'activo'),
('luis.ramirez', 'sistemas123', 'estudiante', 'activo'),
('sofia.herrera', 'sistemas123', 'estudiante', 'activo'),
('diego.castillo', 'sistemas123', 'estudiante', 'activo'),

-- Estudiantes de Ingeniería Industrial
('maria.lopez', 'industrial123', 'estudiante', 'activo'),
('jose.martinez', 'industrial123', 'estudiante', 'activo'),
('laura.sanchez', 'industrial123', 'estudiante', 'activo'),

-- Estudiantes de Derecho
('carmen.ruiz', 'derecho123', 'estudiante', 'activo'),
('pedro.jimenez', 'derecho123', 'estudiante', 'activo'),
('andrea.castro', 'derecho123', 'estudiante', 'activo'),

-- Estudiantes de Telecomunicaciones
('roberto.diaz', 'teleco123', 'estudiante', 'activo'),
('patricia.mora', 'teleco123', 'estudiante', 'activo'),

-- Administradores
('admin.jimenez', 'admin123', 'administrador', 'activo'),
('admin.mercado', 'admin123', 'administrador', 'activo');
GO

-- =====================================================
-- INSERCIÓN DE INFORMACIÓN PERSONAL
-- =====================================================
INSERT INTO InformacionPersonal (id_usuario, nombre_completo, email, telefono, direccion, foto_perfil) VALUES
(1, 'Carlos Mendoza López', 'carlos.mendoza@unitec.edu.ni', '8888-1001', 'Residencial Las Colinas, Managua', 'default-avatar.png'),
(2, 'Ana Flores García', 'ana.flores@unitec.edu.ni', '8888-1002', 'Barrio Bolonia, Managua', 'default-avatar.png'),
(3, 'Luis Ramírez Vega', 'luis.ramirez@unitec.edu.ni', '8888-1003', 'Ciudad Sandino, Managua', 'default-avatar.png'),
(4, 'Sofía Herrera Díaz', 'sofia.herrera@unitec.edu.ni', '8888-1004', 'Colonial Los Robles, Managua', 'default-avatar.png'),
(5, 'Diego Castillo Mora', 'diego.castillo@unitec.edu.ni', '8888-1005', 'Masaya', 'default-avatar.png'),
(6, 'María López Centeno', 'maria.lopez@unitec.edu.ni', '8888-1006', 'León', 'default-avatar.png'),
(7, 'José Martínez Rivas', 'jose.martinez@unitec.edu.ni', '8888-1007', 'Granada', 'default-avatar.png'),
(8, 'Laura Sánchez Tórrez', 'laura.sanchez@unitec.edu.ni', '8888-1008', 'Estelí', 'default-avatar.png'),
(9, 'Carmen Ruiz Pérez', 'carmen.ruiz@unitec.edu.ni', '8888-1009', 'Matagalpa', 'default-avatar.png'),
(10, 'Pedro Jiménez López', 'pedro.jimenez@unitec.edu.ni', '8888-1010', 'Chinandega', 'default-avatar.png'),
(11, 'Andrea Castro Silva', 'andrea.castro@unitec.edu.ni', '8888-1011', 'Managua', 'default-avatar.png'),
(12, 'Roberto Díaz Cruz', 'roberto.diaz@unitec.edu.ni', '8888-1012', 'Tipitapa', 'default-avatar.png'),
(13, 'Patricia Mora Vega', 'patricia.mora@unitec.edu.ni', '8888-1013', 'Masaya', 'default-avatar.png'),
(14, 'Lic. Carlos Jiménez', 'carlos.jimenez@unitec.edu.ni', '2278-1001', 'Oficina Admin, UNITEC', 'admin-avatar.jpg'),
(15, 'Lic. Martha Mercado', 'martha.mercado@unitec.edu.ni', '2278-1002', 'Oficina Registro, UNITEC', 'admin-avatar.jpg');
GO

-- =====================================================
-- INSERCIÓN DE ESTUDIANTES
-- =====================================================
INSERT INTO Estudiantes (id_usuario, codigo_estudiante, carrera, cuatrimestre, promedio, pensum) VALUES
(1, 'SIS2025001', 'Ingeniería en Sistemas', 5, 82.5, 'Pensum 2025'),
(2, 'SIS2025002', 'Ingeniería en Sistemas', 5, 88.2, 'Pensum 2025'),
(3, 'SIS2025003', 'Ingeniería en Sistemas', 6, 79.8, 'Pensum 2025'),
(4, 'SIS2025004', 'Ingeniería en Sistemas', 4, 91.5, 'Pensum 2025'),
(5, 'SIS2025005', 'Ingeniería en Sistemas', 6, 76.3, 'Pensum 2025'),
(6, 'IND2025001', 'Ingeniería Industrial', 4, 84.7, 'Pensum 2025'),
(7, 'IND2025002', 'Ingeniería Industrial', 5, 81.2, 'Pensum 2025'),
(8, 'IND2025003', 'Ingeniería Industrial', 3, 89.4, 'Pensum 2025'),
(9, 'DER2025001', 'Derecho', 4, 86.5, 'Pensum 2025'),
(10, 'DER2025002', 'Derecho', 5, 78.9, 'Pensum 2025'),
(11, 'DER2025003', 'Derecho', 3, 92.1, 'Pensum 2025'),
(12, 'TEL2025001', 'Ingeniería en Telecomunicaciones', 4, 83.6, 'Pensum 2025'),
(13, 'TEL2025002', 'Ingeniería en Telecomunicaciones', 5, 87.3, 'Pensum 2025');
GO

-- =====================================================
-- INSERCIÓN DE ADMINISTRADORES
-- =====================================================
INSERT INTO Administradores (id_usuario, codigo_admin, departamento, cargo, nivel_acceso) VALUES
(14, 'ADMIN2025001', 'Tecnología', 'Administrador del Sistema', 3),
(15, 'ADMIN2025002', 'Registro', 'Coordinador de Inscripciones', 2);
GO

-- =====================================================
-- INSERCIÓN DE CLASES - CARRERA INGENIERÍA EN SISTEMAS (IC)
-- =====================================================
INSERT INTO Clases (codigo_clase, nombre_clase, creditos, modalidad, cupo_maximo, carrera) VALUES
-- 1er Año - I Cuatrimestre
('IC-0101', 'Redacción y Composición', 3, 'Presencial', 35, 'Ingeniería en Sistemas'),
('IC-0102', 'Informática General', 3, 'Presencial', 35, 'Ingeniería en Sistemas'),
('IC-0103', 'Matemática General', 4, 'Presencial', 35, 'Ingeniería en Sistemas'),
('IC-0104', 'Introducción a la Ingeniería', 2, 'Presencial', 35, 'Ingeniería en Sistemas'),

-- 1er Año - II Cuatrimestre
('IC-0105', 'Ética y Filosofía del Desarrollo Profesional', 3, 'Presencial', 35, 'Ingeniería en Sistemas'),
('IC-0106', 'Química General', 3, 'Presencial', 35, 'Ingeniería en Sistemas'),
('IC-0107', 'Cálculo I', 5, 'Presencial', 35, 'Ingeniería en Sistemas'),
('IC-0108', 'Tecnología y Medio Ambiente', 3, 'Presencial', 35, 'Ingeniería en Sistemas'),

-- 1er Año - III Cuatrimestre
('IC-0109', 'Fundamentos de la Programación', 4, 'Presencial', 35, 'Ingeniería en Sistemas'),
('IC-0110', 'Inglés Técnico I', 3, 'Virtual', 35, 'Ingeniería en Sistemas'),
('IC-0111', 'Cálculo II', 5, 'Presencial', 35, 'Ingeniería en Sistemas'),
('IC-0112', 'Física I', 4, 'Presencial', 35, 'Ingeniería en Sistemas'),

-- 2do Año - I Cuatrimestre
('IC-0213', 'Programación I', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0214', 'Inglés Técnico II', 3, 'Virtual', 30, 'Ingeniería en Sistemas'),
('IC-0215', 'Cálculo III', 5, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0216', 'Física II', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),

-- 2do Año - II Cuatrimestre
('IC-0217', 'Programación II', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0218', 'Algoritmos y Estructuras de Datos I', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0219', 'Metodología de la Investigación', 3, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0220', 'Estadística I', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),

-- 2do Año - III Cuatrimestre
('IC-0221', 'Taller de Lenguajes de Programación', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0222', 'Fundamentos de Bases de Datos', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0223', 'Electrónica de Semiconductores', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0224', 'Sistemas Operativos I', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),

-- 3er Año - I Cuatrimestre
('IC-0325', 'Arquitectura de Computadoras', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0326', 'Redes I', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0327', 'Ingeniería de Software I', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0328', 'Programación de Bases de Datos', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),

-- 3er Año - II Cuatrimestre
('IC-0329', 'Ingeniería de Software II', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0330', 'Programación de Servicios WEB', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0331', 'Taller de Hardware', 3, 'Presencial', 25, 'Ingeniería en Sistemas'),
('IC-0332', 'Redes II', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),

-- 4to Año - I Cuatrimestre
('IC-0437', 'Legislación y Seguridad Informática', 3, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0438', 'Taller de Ingeniería de Software y Bases de Datos', 4, 'Presencial', 25, 'Ingeniería en Sistemas'),
('IC-0439', 'Virtualización de Datos e Inteligencia de Negocios', 4, 'Virtual', 30, 'Ingeniería en Sistemas'),
('IC-0440', 'Taller de Redes y Servidores', 4, 'Presencial', 25, 'Ingeniería en Sistemas'),

-- 4to Año - II Cuatrimestre
('IC-0441', 'Auditoría de Sistemas', 3, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0442', 'Programación Móvil', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0443', 'Planificación y Gestión de Sistemas de Información', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0444', 'Sistemas Distribuidos', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),

-- 4to Año - III Cuatrimestre
('IC-0445', 'Taller de Innovación y Emprendimiento Tecnológicos', 3, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0446', 'Programación Gráfica y de Juegos', 4, 'Presencial', 25, 'Ingeniería en Sistemas'),
('IC-0447', 'Inteligencia Artificial', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0448', 'Simulación', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),

-- 5to Año - I Cuatrimestre
('IC-0549', 'Marketing', 3, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0550', 'Diseño WEB y Comercio Electrónico', 4, 'Presencial', 30, 'Ingeniería en Sistemas'),
('IC-0551', 'Robótica', 4, 'Presencial', 25, 'Ingeniería en Sistemas'),
('IC-0552', 'Formulación y Evaluación de Proyectos TICs', 4, 'Presencial', 30, 'Ingeniería en Sistemas');
GO

-- =====================================================
-- INSERCIÓN DE CLASES - CARRERA INGENIERÍA INDUSTRIAL (II)
-- =====================================================
INSERT INTO Clases (codigo_clase, nombre_clase, creditos, modalidad, cupo_maximo, carrera) VALUES
('II-0101', 'Redacción y Composición', 3, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0102', 'Informática General', 3, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0103', 'Matemática General', 4, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0104', 'Introducción a la Ingeniería', 2, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0105', 'Ética y Filosofía del Desarrollo Profesional', 3, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0106', 'Química General', 3, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0107', 'Cálculo I', 5, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0108', 'Tecnología y Medio Ambiente', 3, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0109', 'Inglés Técnico I', 3, 'Virtual', 35, 'Ingeniería Industrial'),
('II-0110', 'Fundamentos de la Programación', 4, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0111', 'Cálculo II', 5, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0112', 'Física I', 4, 'Presencial', 35, 'Ingeniería Industrial'),
('II-0213', 'Inglés Técnico II', 3, 'Virtual', 30, 'Ingeniería Industrial'),
('II-0214', 'Programación de Computadoras', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0215', 'Cálculo III', 5, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0216', 'Física II', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0217', 'Programación Avanzada', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0218', 'Análisis Vectorial y Ecuaciones Diferenciales', 5, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0219', 'Metodología de la Investigación', 3, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0220', 'Estadística I', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0221', 'Dibujo Técnico', 3, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0222', 'Matemática Aplicada', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0223', 'Termodinámica', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0224', 'Estadística II', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0325', 'Dibujo Computarizado', 3, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0326', 'Mecánica de los Sólidos y Fluidos', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0327', 'Bioquímica de los Procesos Industriales', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0328', 'Gestión de Recursos Humanos', 3, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0329', 'CAD/CAM Robótica Industrial', 4, 'Presencial', 25, 'Ingeniería Industrial'),
('II-0330', 'Electricidad Industrial', 3, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0331', 'Fundamentos de Operaciones Unitarias', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0332', 'Contabilidad', 3, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0333', 'TIC para Procesos Industriales', 3, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0334', 'Electrónica Industrial', 4, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0335', 'Estudio del Trabajo', 3, 'Presencial', 30, 'Ingeniería Industrial'),
('II-0336', 'Contabilidad de Costos', 3, 'Presencial', 30, 'Ingeniería Industrial');
GO

-- =====================================================
-- INSERCIÓN DE CLASES - CARRERA DERECHO (DE)
-- =====================================================
INSERT INTO Clases (codigo_clase, nombre_clase, creditos, modalidad, cupo_maximo, carrera) VALUES
('DE-0101', 'Introducción al Estudio del Derecho', 4, 'Presencial', 40, 'Derecho'),
('DE-0102', 'Historia del Estado y el Derecho', 4, 'Presencial', 40, 'Derecho'),
('DE-0103', 'Redacción y Composición', 3, 'Presencial', 40, 'Derecho'),
('DE-0104', 'Informática General', 3, 'Presencial', 40, 'Derecho'),
('DE-0105', 'Derecho Romano', 4, 'Presencial', 40, 'Derecho'),
('DE-0106', 'Deontología Jurídica', 3, 'Presencial', 40, 'Derecho'),
('DE-0107', 'Taller de Redacción y Composición', 3, 'Presencial', 35, 'Derecho'),
('DE-0108', 'Filosofía del Derecho', 4, 'Presencial', 40, 'Derecho'),
('DE-0109', 'Matemática Básica', 3, 'Presencial', 40, 'Derecho'),
('DE-0110', 'Derecho de Personas', 4, 'Presencial', 40, 'Derecho'),
('DE-0111', 'Teoría General del Estado y del Derecho', 4, 'Presencial', 40, 'Derecho'),
('DE-0112', 'Derecho Penal Parte General', 5, 'Presencial', 40, 'Derecho'),
('DE-0213', 'Teoría General del Proceso', 4, 'Presencial', 35, 'Derecho'),
('DE-0214', 'Derecho de Familia', 4, 'Presencial', 35, 'Derecho'),
('DE-0215', 'Derecho de Bienes', 4, 'Presencial', 35, 'Derecho'),
('DE-0216', 'Derecho Penal Parte Especial', 5, 'Presencial', 35, 'Derecho'),
('DE-0217', 'Metodología de la Investigación Jurídica', 3, 'Presencial', 35, 'Derecho'),
('DE-0218', 'Derecho Procesal de Familia', 4, 'Presencial', 35, 'Derecho'),
('DE-0219', 'Derecho de Obligaciones', 4, 'Presencial', 35, 'Derecho'),
('DE-0220', 'Derecho Procesal Penal I', 4, 'Presencial', 35, 'Derecho'),
('DE-0221', 'Derecho Procesal Civil I', 4, 'Presencial', 35, 'Derecho'),
('DE-0222', 'Técnicas de Oralidad y Litigación', 3, 'Presencial', 30, 'Derecho'),
('DE-0223', 'Contratos en Particular', 4, 'Presencial', 35, 'Derecho'),
('DE-0224', 'Derecho Procesal Penal II', 4, 'Presencial', 35, 'Derecho'),
('DE-0325', 'Derecho Procesal Civil II', 4, 'Presencial', 35, 'Derecho'),
('DE-0326', 'Derecho Constitucional', 4, 'Presencial', 40, 'Derecho'),
('DE-0327', 'Derecho de Sucesiones', 3, 'Presencial', 35, 'Derecho'),
('DE-0328', 'Práctica Penal', 4, 'Presencial', 30, 'Derecho'),
('DE-0329', 'Medicina Legal y Forense', 3, 'Presencial', 30, 'Derecho'),
('DE-0330', 'Derecho Procesal Constitucional', 4, 'Presencial', 35, 'Derecho'),
('DE-0331', 'Derecho Tributario', 3, 'Presencial', 35, 'Derecho'),
('DE-0332', 'Derecho Sustantivo del Trabajo', 4, 'Presencial', 35, 'Derecho'),
('DE-0333', 'Derecho Administrativo I', 4, 'Presencial', 35, 'Derecho'),
('DE-0334', 'Género y Poder', 3, 'Presencial', 35, 'Derecho'),
('DE-0335', 'Derecho Mercantil', 4, 'Presencial', 35, 'Derecho'),
('DE-0336', 'Derecho de la Seguridad Social', 3, 'Presencial', 35, 'Derecho');
GO

-- =====================================================
-- INSERCIÓN DE CLASES - CARRERA INGENIERÍA EN TELECOMUNICACIONES (IT)
-- =====================================================
INSERT INTO Clases (codigo_clase, nombre_clase, creditos, modalidad, cupo_maximo, carrera) VALUES
-- 1er Año - I Cuatrimestre
('IT-0101', 'Redacción y Composición', 3, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0102', 'Informática General', 3, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0103', 'Matemática General', 4, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0104', 'Introducción a la Ingeniería', 2, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),

-- 1er Año - II Cuatrimestre
('IT-0105', 'Ética y Filosofía del Desarrollo Profesional', 3, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0106', 'Química General', 3, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0107', 'Cálculo I', 5, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0108', 'Tecnología y Medio Ambiente', 3, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),

-- 1er Año - III Cuatrimestre
('IT-0109', 'Inglés Técnico I', 3, 'Virtual', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0110', 'Fundamentos de la Programación', 4, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0111', 'Cálculo II', 5, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),
('IT-0112', 'Física I', 4, 'Presencial', 35, 'Ingeniería en Telecomunicaciones'),

-- 2do Año - I Cuatrimestre
('IT-0213', 'Inglés Técnico II', 3, 'Virtual', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0214', 'Programación de Computadoras', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0215', 'Cálculo III', 5, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0216', 'Física II', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 2do Año - II Cuatrimestre
('IT-0217', 'Circuitos Eléctricos y Electrónicos', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0218', 'Análisis Vectorial y Ecuaciones Diferenciales', 5, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0219', 'Metodología de la Investigación', 3, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0220', 'Estadística I', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 2do Año - III Cuatrimestre
('IT-0221', 'Electrónica de Semiconductores', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0222', 'Matemática Aplicada', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0223', 'Hardware y Software en los Sistemas de Comunicaciones', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0224', 'Regulación y Normas de las Telecomunicaciones', 3, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 3er Año - I Cuatrimestre
('IT-0325', 'Electrónica de Sistemas de Comunicación', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0326', 'Instrumentación y Medición Electrónica', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0327', 'Sistemas de Comunicación', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0328', 'Dibujo Computarizado', 3, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 3er Año - II Cuatrimestre
('IT-0329', 'Electrónica Digital', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0330', 'Radio Electrónica', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0331', 'Infraestructura de Data Center', 3, 'Presencial', 25, 'Ingeniería en Telecomunicaciones'),
('IT-0332', 'Redes de Datos', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 3er Año - III Cuatrimestre
('IT-0333', 'Antenas y Radio Propagación', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0334', 'Microondas', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0335', 'Procesamiento Digital de Señales', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0336', 'Redes Telefónicas', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 4to Año - I Cuatrimestre
('IT-0437', 'Diseño y Evaluación en Arreglos de Antenas', 4, 'Presencial', 25, 'Ingeniería en Telecomunicaciones'),
('IT-0438', 'Radiodifusión y TV', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0439', 'Comunicaciones Ópticas I', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0440', 'Sistemas Operativos (UNIX)', 3, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 4to Año - II Cuatrimestre
('IT-0441', 'Matlab para Telecomunicaciones', 4, 'Presencial', 25, 'Ingeniería en Telecomunicaciones'),
('IT-0442', 'Comunicaciones Satelitales', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0443', 'Comunicaciones Ópticas II', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0444', 'Centro Operaciones de Red y Seguridad (NOC/SOC)', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 4to Año - III Cuatrimestre
('IT-0445', 'Tendencias Tecnológicas Inalámbricas', 3, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0446', 'Comunicaciones Móviles', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0447', 'Formulación y Evaluación de Proyectos', 3, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0448', 'Ciberseguridad', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),

-- 5to Año - I Cuatrimestre
('IT-0549', 'Aplicaciones Python para las Telecomunicaciones', 4, 'Presencial', 25, 'Ingeniería en Telecomunicaciones'),
('IT-0550', 'Auditoría en Sistemas de Comunicación', 3, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0551', 'Programación Científica (Python)', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones'),
('IT-0552', 'Telecomunicaciones Inteligentes', 4, 'Presencial', 30, 'Ingeniería en Telecomunicaciones');
GO

-- =====================================================
-- INSERCIÓN DE HORARIOS DE EJEMPLO
-- =====================================================
INSERT INTO Horarios (id_clase, profesor, aula, dia_semana, hora_inicio, hora_fin, publicado)
SELECT 
    id_clase,
    CASE 
        WHEN codigo_clase LIKE 'IC-%' THEN 'Prof. María González'
        WHEN codigo_clase LIKE 'II-%' THEN 'Prof. Carlos Ruiz'
        WHEN codigo_clase LIKE 'DE-%' THEN 'Prof. Roberto Silva'
        WHEN codigo_clase LIKE 'IT-%' THEN 'Prof. Ana Mendoza'
        ELSE 'Prof. Por Asignar'
    END,
    CASE 
        WHEN modalidad = 'Virtual' THEN 'Virtual (Zoom)'
        ELSE 'Aula ' + CAST(100 + (id_clase % 20) AS VARCHAR)
    END,
    CASE (id_clase % 5)
        WHEN 0 THEN 'Lunes'
        WHEN 1 THEN 'Martes'
        WHEN 2 THEN 'Miércoles'
        WHEN 3 THEN 'Jueves'
        ELSE 'Viernes'
    END,
    CASE (id_clase % 3)
        WHEN 0 THEN '08:00'
        WHEN 1 THEN '10:00'
        ELSE '14:00'
    END,
    CASE (id_clase % 3)
        WHEN 0 THEN '10:00'
        WHEN 1 THEN '12:00'
        ELSE '16:00'
    END,
    1
FROM Clases
WHERE id_clase <= 20;
GO

-- =====================================================
-- INSERCIÓN DE CONFIGURACIÓN INICIAL
-- =====================================================
INSERT INTO Configuracion (clave, valor, descripcion) VALUES
('fecha_inicio_preinscripcion', '2025-02-01', 'Fecha de inicio de preinscripciones'),
('fecha_fin_preinscripcion', '2025-02-28', 'Fecha de cierre de preinscripciones'),
('habilitar_preinscripcion', 'true', 'Permitir preinscripciones'),
('habilitar_pago_en_linea', 'true', 'Permitir pagos en línea'),
('habilitar_inscripcion', 'true', 'Permitir inscripción automática'),
('habilitar_visualizacion_horarios', 'true', 'Permitir visualización de horarios');
GO

-- =====================================================
-- INSERCIÓN DE LOGS DE EJEMPLO
-- =====================================================
INSERT INTO LogsActividad (id_usuario, accion, descripcion, ip_address, fecha) VALUES
(1, 'Inicio de sesión', 'Usuario inició sesión desde Managua', '192.168.1.100', GETDATE()),
(14, 'Configuración', 'Administrador modificó fechas de inscripción', '192.168.1.50', GETDATE());
GO

-- =====================================================
-- CREACIÓN DE VISTAS
-- =====================================================

-- Vista para información completa de estudiantes
CREATE VIEW VistaEstudiantesCompleta AS
SELECT 
    u.id_usuario,
    u.username,
    u.estado as estado_usuario,
    ip.nombre_completo,
    ip.email,
    ip.telefono,
    ip.direccion,
    ip.foto_perfil,
    e.codigo_estudiante,
    e.carrera,
    e.cuatrimestre,
    e.promedio,
    e.pensum
FROM Usuarios u
INNER JOIN InformacionPersonal ip ON u.id_usuario = ip.id_usuario
INNER JOIN Estudiantes e ON u.id_usuario = e.id_usuario
WHERE u.tipo_usuario = 'estudiante';
GO

-- Vista para información completa de administradores
CREATE VIEW VistaAdministradoresCompleta AS
SELECT 
    u.id_usuario,
    u.username,
    u.estado as estado_usuario,
    ip.nombre_completo,
    ip.email,
    ip.telefono,
    ip.foto_perfil,
    a.codigo_admin,
    a.departamento,
    a.cargo,
    a.nivel_acceso
FROM Usuarios u
INNER JOIN InformacionPersonal ip ON u.id_usuario = ip.id_usuario
INNER JOIN Administradores a ON u.id_usuario = a.id_usuario
WHERE u.tipo_usuario = 'administrador';
GO

-- Vista para excepciones activas
CREATE VIEW VistaExcepcionesActivas AS
SELECT 
    e.codigo_estudiante,
    ip.nombre_completo,
    e.carrera,
    ex.razon,
    ex.descripcion,
    ex.fecha_excepcion,
    ex.fecha_expiracion,
    a.nombre_completo as autorizado_por
FROM ExcepcionesInscripcion ex
INNER JOIN Estudiantes e ON ex.id_estudiante = e.id_estudiante
INNER JOIN InformacionPersonal ip ON e.id_usuario = ip.id_usuario
INNER JOIN VistaAdministradoresCompleta a ON ex.id_admin = a.id_usuario
WHERE ex.estado = 'activa';
GO

-- Vista para horarios publicados
CREATE VIEW VistaHorariosPublicados AS
SELECT 
    h.id_horario,
    c.codigo_clase,
    c.nombre_clase,
    h.profesor,
    h.aula,
    h.dia_semana,
    h.hora_inicio,
    h.hora_fin,
    CONCAT(LEFT(h.hora_inicio, 5), ' - ', LEFT(h.hora_fin, 5)) as horario_completo,
    c.modalidad,
    c.carrera,
    c.creditos
FROM Horarios h
INNER JOIN Clases c ON h.id_clase = c.id_clase
WHERE h.publicado = 1;
GO

-- =====================================================
-- PROCEDIMIENTOS ALMACENADOS
-- =====================================================

-- Procedimiento para validar login
CREATE PROCEDURE sp_ValidarLogin
    @p_username VARCHAR(50),
    @p_password VARCHAR(255)
AS
BEGIN
    SELECT 
        u.id_usuario,
        u.username,
        u.tipo_usuario,
        u.estado,
        ip.nombre_completo,
        ip.email,
        ip.foto_perfil,
        CASE 
            WHEN u.tipo_usuario = 'estudiante' THEN e.codigo_estudiante
            WHEN u.tipo_usuario = 'administrador' THEN a.codigo_admin
        END as codigo_usuario,
        CASE 
            WHEN u.tipo_usuario = 'estudiante' THEN e.carrera
            WHEN u.tipo_usuario = 'administrador' THEN a.departamento
        END as carrera_departamento,
        CASE 
            WHEN u.tipo_usuario = 'estudiante' THEN CAST(e.cuatrimestre AS VARCHAR)
            WHEN u.tipo_usuario = 'administrador' THEN a.cargo
        END as info_adicional,
        CASE 
            WHEN u.tipo_usuario = 'estudiante' THEN CAST(e.promedio AS VARCHAR)
            ELSE NULL
        END as promedio
    FROM Usuarios u
    INNER JOIN InformacionPersonal ip ON u.id_usuario = ip.id_usuario
    LEFT JOIN Estudiantes e ON u.id_usuario = e.id_usuario
    LEFT JOIN Administradores a ON u.id_usuario = a.id_usuario
    WHERE u.username = @p_username 
      AND u.password_hash = @p_password
      AND u.estado = 'activo';
END
GO

-- Procedimiento para actualizar información personal
CREATE PROCEDURE sp_ActualizarInfoPersonal
    @p_id_usuario INT,
    @p_telefono VARCHAR(20),
    @p_email VARCHAR(100),
    @p_direccion TEXT,
    @p_foto_perfil VARCHAR(255) = NULL
AS
BEGIN
    UPDATE InformacionPersonal
    SET 
        telefono = @p_telefono,
        email = @p_email,
        direccion = @p_direccion,
        foto_perfil = ISNULL(@p_foto_perfil, foto_perfil)
    WHERE id_usuario = @p_id_usuario;
    
    INSERT INTO LogsActividad (id_usuario, accion, descripcion)
    VALUES (@p_id_usuario, 'Actualización de perfil', 'Usuario actualizó su información personal');
    
    SELECT * FROM InformacionPersonal WHERE id_usuario = @p_id_usuario;
END
GO

-- Procedimiento para crear excepción con evidencia
CREATE PROCEDURE sp_CrearExcepcionConEvidencia
    @p_codigo_estudiante VARCHAR(20),
    @p_id_admin INT,
    @p_razon VARCHAR(50),
    @p_justificacion TEXT,
    @p_evidencia_path VARCHAR(255),
    @p_dias_expiracion INT = 7
AS
BEGIN
    DECLARE @id_estudiante INT;
    
    SELECT @id_estudiante = id_estudiante 
    FROM Estudiantes 
    WHERE codigo_estudiante = @p_codigo_estudiante;
    
    IF @id_estudiante IS NOT NULL
    BEGIN
        INSERT INTO ExcepcionesInscripcion 
            (id_estudiante, id_admin, razon, descripcion, estado, fecha_activacion, fecha_expiracion, evidencia_path)
        VALUES 
            (@id_estudiante, @p_id_admin, @p_razon, @p_justificacion, 'activa', GETDATE(), 
             DATEADD(DAY, @p_dias_expiracion, GETDATE()), @p_evidencia_path);
        
        INSERT INTO LogsActividad (id_usuario, accion, descripcion, ip_address)
        VALUES (@p_id_admin, 'Creación de excepción', 
                CONCAT('Excepción creada para ', @p_codigo_estudiante, ' - Razón: ', @p_razon), 
                '192.168.1.50');
        
        SELECT 'Excepción creada exitosamente' as mensaje, SCOPE_IDENTITY() as id_excepcion;
    END
    ELSE
    BEGIN
        SELECT 'Estudiante no encontrado' as mensaje, NULL as id_excepcion;
    END
END
GO

-- Procedimiento para buscar estudiantes
CREATE PROCEDURE sp_BuscarEstudiantes
    @p_termino VARCHAR(100)
AS
BEGIN
    SELECT 
        e.codigo_estudiante,
        ip.nombre_completo,
        e.carrera,
        e.cuatrimestre,
        e.promedio,
        ip.email,
        ip.telefono
    FROM Estudiantes e
    INNER JOIN InformacionPersonal ip ON e.id_usuario = ip.id_usuario
    WHERE e.codigo_estudiante LIKE '%' + @p_termino + '%'
       OR ip.nombre_completo LIKE '%' + @p_termino + '%'
    ORDER BY ip.nombre_completo;
END
GO

-- Procedimiento para validar notas del estudiante
CREATE PROCEDURE sp_ValidarNotasEstudiante
    @p_codigo_estudiante VARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @id_estudiante INT;
    DECLARE @carrera VARCHAR(100);
    DECLARE @cuatrimestre INT;
    DECLARE @prefijo_carrera VARCHAR(5);
    
    SELECT @id_estudiante = id_estudiante, @carrera = carrera, @cuatrimestre = cuatrimestre
    FROM Estudiantes 
    WHERE codigo_estudiante = @p_codigo_estudiante;
    
    SET @prefijo_carrera = 
        CASE 
            WHEN @carrera = 'Ingeniería en Sistemas' THEN 'IC'
            WHEN @carrera = 'Ingeniería Industrial' THEN 'II'
            WHEN @carrera = 'Derecho' THEN 'DE'
            WHEN @carrera = 'Ingeniería en Telecomunicaciones' THEN 'IT'
            ELSE 'IC'
        END;
    
    SELECT 
        c.id_clase,
        c.codigo_clase,
        c.nombre_clase,
        c.creditos,
        c.modalidad,
        CASE 
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) BETWEEN 1 AND 20 THEN 'Aprobado'
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) BETWEEN 21 AND 30 THEN 'Pendiente'
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) > 30 AND @cuatrimestre >= 4 THEN 'Aprobado'
            ELSE 'Pendiente'
        END as estado_requisito,
        CASE 
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) BETWEEN 1 AND 20 THEN 'Apto para continuar'
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) BETWEEN 21 AND 30 AND @cuatrimestre >= 4 THEN 'Apto para continuar'
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) BETWEEN 21 AND 30 THEN 'Pendiente de aprobación'
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) > 30 AND @cuatrimestre >= 5 THEN 'Apto para continuar'
            ELSE 'No cumple requisitos'
        END as estado_validacion,
        CASE 
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) BETWEEN 21 AND 30 THEN 
                @prefijo_carrera + '-0' + CAST(CAST(RIGHT(c.codigo_clase, 2) AS INT) - 10 AS VARCHAR)
            WHEN CAST(RIGHT(c.codigo_clase, 2) AS INT) > 30 THEN 
                @prefijo_carrera + '-0' + CAST(CAST(RIGHT(c.codigo_clase, 2) AS INT) - 20 AS VARCHAR)
            ELSE NULL
        END as requisito_necesario
    FROM Clases c
    WHERE c.carrera = @carrera
    AND LEFT(c.codigo_clase, 2) = @prefijo_carrera
    AND CAST(SUBSTRING(c.codigo_clase, 4, 2) AS INT) > (@cuatrimestre * 10)
    AND CAST(SUBSTRING(c.codigo_clase, 4, 2) AS INT) <= ((@cuatrimestre + 1) * 10)
    ORDER BY c.codigo_clase;
END
GO

-- Procedimiento para obtener clases por carrera
CREATE PROCEDURE sp_ObtenerClasesPorCarrera
    @p_carrera VARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;
    
    SELECT 
        id_clase,
        codigo_clase,
        nombre_clase,
        creditos,
        modalidad,
        cupo_maximo,
        CAST(SUBSTRING(codigo_clase, 4, 2) AS INT) as nivel
    FROM Clases
    WHERE carrera = @p_carrera
    ORDER BY codigo_clase;
END
GO

-- Procedimiento para confirmar pago y activar horario
CREATE PROCEDURE sp_ConfirmarPagoYActivarHorario
    @p_id_pago INT,
    @p_id_admin INT
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
    
    BEGIN TRY
        UPDATE Pagos 
        SET estado_pago = 'Confirmado',
            fecha_pago = GETDATE()
        WHERE id_pago = @p_id_pago;
        
        DECLARE @id_estudiante INT;
        DECLARE @codigo_estudiante VARCHAR(20);
        
        SELECT @id_estudiante = id_estudiante 
        FROM Pagos WHERE id_pago = @p_id_pago;
        
        SELECT @codigo_estudiante = codigo_estudiante
        FROM Estudiantes WHERE id_estudiante = @id_estudiante;
        
        INSERT INTO LogsActividad (id_usuario, accion, descripcion, ip_address, fecha)
        VALUES (@p_id_admin, 'Confirmación de pago', 
                CONCAT('Pago ', @p_id_pago, ' confirmado para estudiante ', @codigo_estudiante), 
                '192.168.1.50', GETDATE());
        
        COMMIT TRANSACTION;
        SELECT 'Pago confirmado exitosamente' as mensaje, 1 as exito;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        SELECT ERROR_MESSAGE() as mensaje, 0 as exito;
    END CATCH
END
GO

-- Procedimiento para obtener horario del estudiante
CREATE PROCEDURE sp_ObtenerHorarioEstudiante
    @p_codigo_estudiante VARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @carrera VARCHAR(100);
    
    SELECT @carrera = carrera 
    FROM Estudiantes 
    WHERE codigo_estudiante = @p_codigo_estudiante;
    
    SELECT 
        h.dia_semana,
        h.hora_inicio,
        h.hora_fin,
        CONCAT(LEFT(h.hora_inicio, 5), ' - ', LEFT(h.hora_fin, 5)) as horario,
        c.codigo_clase,
        c.nombre_clase,
        h.profesor,
        h.aula,
        c.modalidad,
        c.creditos,
        CASE h.dia_semana
            WHEN 'Lunes' THEN 1
            WHEN 'Martes' THEN 2
            WHEN 'Miércoles' THEN 3
            WHEN 'Jueves' THEN 4
            WHEN 'Viernes' THEN 5
            WHEN 'Sábado' THEN 6
            ELSE 7
        END as orden_dia
    FROM Horarios h
    INNER JOIN Clases c ON h.id_clase = c.id_clase
    WHERE h.publicado = 1 
    AND c.carrera = @carrera
    ORDER BY orden_dia, h.hora_inicio;
END
GO

-- Procedimiento para publicar horarios por carrera
CREATE PROCEDURE sp_PublicarHorariosPorCarrera
    @p_carrera VARCHAR(100),
    @p_id_admin INT
AS
BEGIN
    SET NOCOUNT ON;
    
    UPDATE Horarios
    SET publicado = 1
    WHERE id_clase IN (SELECT id_clase FROM Clases WHERE carrera = @p_carrera);
    
    INSERT INTO LogsActividad (id_usuario, accion, descripcion, ip_address, fecha)
    VALUES (@p_id_admin, 'Publicación de horarios', 
            CONCAT('Horarios publicados para carrera: ', @p_carrera), 
            '192.168.1.50', GETDATE());
    
    SELECT CONCAT('Horarios publicados para ', @p_carrera) as mensaje, 
           @@ROWCOUNT as clases_afectadas;
END
GO

-- Procedimiento para obtener estado de inscripción
CREATE PROCEDURE sp_ObtenerEstadoInscripcion
    @p_codigo_estudiante VARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @id_estudiante INT;
    DECLARE @carrera VARCHAR(100);
    DECLARE @cuatrimestre INT;
    
    SELECT @id_estudiante = id_estudiante, @carrera = carrera, @cuatrimestre = cuatrimestre
    FROM Estudiantes WHERE codigo_estudiante = @p_codigo_estudiante;
    
    DECLARE @pago_confirmado BIT = 0;
    IF EXISTS (SELECT 1 FROM Pagos WHERE id_estudiante = @id_estudiante AND estado_pago = 'Confirmado')
        SET @pago_confirmado = 1;
    
    DECLARE @preinscripcion_validada BIT = 0;
    IF EXISTS (SELECT 1 FROM Preinscripciones WHERE id_estudiante = @id_estudiante AND estado_validacion = 'Validado')
        SET @preinscripcion_validada = 1;
    
    DECLARE @excepcion_activa BIT = 0;
    DECLARE @razon_excepcion VARCHAR(50);
    SELECT TOP 1 @excepcion_activa = 1, @razon_excepcion = razon
    FROM ExcepcionesInscripcion 
    WHERE id_estudiante = @id_estudiante AND estado = 'activa' AND fecha_expiracion > GETDATE();
    
    DECLARE @horario_asignado BIT = 0;
    IF EXISTS (
        SELECT 1 FROM Horarios h 
        INNER JOIN Clases c ON h.id_clase = c.id_clase 
        WHERE c.carrera = @carrera AND h.publicado = 1
    )
        SET @horario_asignado = 1;
    
    SELECT 
        @p_codigo_estudiante as codigo_estudiante,
        @carrera as carrera,
        @cuatrimestre as cuatrimestre_actual,
        @preinscripcion_validada as puede_preinscribir,
        @pago_confirmado as pago_confirmado,
        @excepcion_activa as tiene_excepcion,
        @razon_excepcion as razon_excepcion,
        @horario_asignado as horario_disponible,
        CASE 
            WHEN @pago_confirmado = 1 AND @horario_asignado = 1 THEN 'Inscripción completada'
            WHEN @pago_confirmado = 1 THEN 'Pago confirmado, esperando horario'
            WHEN @preinscripcion_validada = 1 THEN 'Preinscripción validada, pendiente de pago'
            WHEN @excepcion_activa = 1 THEN CONCAT('Excepción activa: ', @razon_excepcion)
            ELSE 'Preinscripción pendiente'
        END as estado_general;
END
GO

PRINT '=================================================';
PRINT 'BASE DE DATOS CREADA EXITOSAMENTE';
PRINT '=================================================';
PRINT 'Tablas creadas:';
PRINT '- Usuarios';
PRINT '- InformacionPersonal';
PRINT '- Estudiantes';
PRINT '- Administradores';
PRINT '- Clases';
PRINT '- Horarios';
PRINT '- Preinscripciones';
PRINT '- Pagos';
PRINT '- ExcepcionesInscripcion';
PRINT '- Configuracion';
PRINT '- LogsActividad';
PRINT '';
PRINT 'Vistas creadas:';
PRINT '- VistaEstudiantesCompleta';
PRINT '- VistaAdministradoresCompleta';
PRINT '- VistaExcepcionesActivas';
PRINT '- VistaHorariosPublicados';
PRINT '';
PRINT 'Procedimientos almacenados creados:';
PRINT '- sp_ValidarLogin';
PRINT '- sp_ActualizarInfoPersonal';
PRINT '- sp_CrearExcepcionConEvidencia';
PRINT '- sp_BuscarEstudiantes';
PRINT '- sp_ValidarNotasEstudiante';
PRINT '- sp_ObtenerClasesPorCarrera';
PRINT '- sp_ConfirmarPagoYActivarHorario';
PRINT '- sp_ObtenerHorarioEstudiante';
PRINT '- sp_PublicarHorariosPorCarrera';
PRINT '- sp_ObtenerEstadoInscripcion';
PRINT '';
PRINT '=================================================';
GO