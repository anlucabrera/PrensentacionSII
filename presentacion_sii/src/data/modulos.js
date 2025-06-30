// src/data/modulos.js

const modulos = [
  {
    id: 0,
    nombre: "Intro",
    background: "linear-gradient(135deg, #21584B 0%, #76B39D 100%)",
    herramientas: []
  },
  {
    id: 1,
    nombre: "Capital humano",
    background: "#fff3e0",
    herramientas: [
      { id: "plantilla-personal", 
        titulo: "Plantilla personal",
        descripcion:"Este conjunto de herramientas permiten al Departamento de Personal administrar la plantilla laboral de la institución, áreas, categorías y fotografías del personal. Además valida incidencias, consulta curriculum vitae, beneficiario y contactos de emergencia registrados previamente por el personal que labora en la institución.",
        imagen:"/Datos.png"
      },
      { id: "perfil-personal",    
        titulo: "Perfil del personal",
        descripcion:"El personal que labora en la institución cuenta con las herramientas para consultar la información registrada en su perfil personal, la cual incluye datos personales y académicos, funciones, registro de contacto de emergencia, cambio de contraseña y accesos directos para otras herramientas. Para el personal que es o ha sido docente, se habilita un apartado en el que visualiza el historial de carga académica por periodo escolar.",
        imagen:"/Datos.png" 
      },
    ]
  },
  {
    id: 2,
    nombre: "Documentos para correspondencia",
    background: "#e8f5e9",
    herramientas: [
      { id: "documentos-correspondencia", 
        titulo: "Documentos para correspondencia",
        descripcion:"Este conjunto de herramientas permite a todas las áreas que integran la universidad el registro de los diferentes tipos de documentos expedidos con folio de rectoría y la carga del acuse correspondiente. Rectoría valida  o cancela acuses y captura comentarios en caso de ser requerido. Los documentos registrados se pueden consultar y descargar por: periodo, ejercicio fiscal o área. ",
        imagen:"/Datos.png"
       },
    ]
  },
  {
    id: 3,
    nombre: "Sistema de gestión integral",
    background: "#fce4ec",
    herramientas: [
      { id: "sistema-gestion-integral", 
        titulo: "Sistema de gestión integral",
        descripcion:"Este conjunto de herramientas permite el registro de los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, administración de normas, el levantamiento, atención y seguimiento de acciones. Así como el registro de diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.",
        imagen:"/Datos.png" 
      },
    ]
  },
  {
    id: 4,
    nombre: "Control escolar",
    background: "#ede7f6",
    herramientas: [
      // Ejemplo de 40 herramientas, aquí sólo pongo 5
      { id: "ce-001", titulo: "Planes de estudio" },
      { id: "ce-002", titulo: "Administración de catálogos" },
      { id: "ce-003", titulo: "Matrícula y reinscripción" },
      { id: "ce-004", titulo: "Boletas de calificaciones" },
      { id: "ce-005", titulo: "Reportes de avance escolar" },
      // … hasta completar tus 40 ids y títulos reales
    ]
  },
  // … los otros 8 módulos restantes
];

export default modulos;
