// src/data/modulos.js

const modulos = [
  {
    id: 0,
    nombre: "Sistema Integral De Informacion",
    background: "linear-gradient(135deg, #21584B 0%, #76B39D 100%)",
    descripcion: "Es una plataforma en línea usada por estudiantes, aspirantes, docentes y personal administrativo para gestionar una amplia variedad de trámites y servicios académicos y administrativos.",
    imagen:"/SLIDER-SITIO-WEB-2(2).jpg",
    herramientas: []
  },
  {
    id: 1,
    nombre: "Capital Humano",
    background: "#286a5b",
    descripcion: "Este módulo permite al Departamento de Personal, a través de un conjunto de herramientas administrar la plantilla laboral, además de la consulta e integración del curriculum vitae del personal de la institución.",
    imagen: "/ACCW-Business-TAM-team-1024x635.png",
    herramientas: [
      { id: "plantilla-personal", 
        titulo: "Plantilla personal",
        descripcion:"Este conjunto de herramientas permiten al Departamento de Personal administrar la plantilla laboral de la institución, áreas, categorías y fotografías del personal. Además valida incidencias, consulta curriculum vitae, beneficiario y contactos de emergencia registrados previamente por el personal que labora en la institución.",
        imagen:"/Datos.png",
        features: [
          "Activo",
          "Altas y bajas",
          "Configuración",
          "Administración de incidencias",
          "Beneficiarios y contacto de emergencia",
          "Reporte de registros"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "perfil-personal",    
        titulo: "Perfil del personal",
        descripcion:"El personal que labora en la institución cuenta con las herramientas para consultar la información registrada en su perfil personal, la cual incluye datos personales y académicos, funciones, registro de contacto de emergencia, cambio de contraseña y accesos directos para otras herramientas. Para el personal que es o ha sido docente, se habilita un apartado en el que visualiza el historial de carga académica por periodo escolar.",
        imagen:"/Datos.png",
        features: [
          "Ver datos personales",
          "Actualizar contactos de emergencia",
          "Historial académico",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 2,
    nombre: "Documentos Para Correspondencia",
    background: "#2f7d6b",
    descripcion: "A través de este módulo las áreas de la institución y el personal de apoyo registran los documentos expedidos con folio del área de rectoría, quienes brindarán el seguimiento correspondiente. Los documentos registrados se pueden consultar y descargar en un reporte.",
    imagen: "/directivos-volver-oficina-empleados.jpg",
    herramientas: [
      { id: "documentos-correspondencia", 
        titulo: "Documentos para correspondencia",
        descripcion:"Este conjunto de herramientas permite a todas las áreas que integran la universidad el registro de los diferentes tipos de documentos expedidos con folio de rectoría y la carga del acuse correspondiente. Rectoría valida  o cancela acuses y captura comentarios en caso de ser requerido. Los documentos registrados se pueden consultar y descargar por: periodo, ejercicio fiscal o área. ",
        imagen:"/Datos.png",
        features: [
          "Ver datos personales",
          "Actualizar contactos de emergencia",
          "Historial académico",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
       },
    ]
  },
  {
    id: 3,
    nombre: "Sistema De Gestión Integral",
    background: "#36907b",
    descripcion: "A través de este módulo se registran de los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, administración de normas, el levantamiento, atención y seguimiento de acciones. Así como el registro de diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.",
    imagen: "/negocios-trabajando-equipo-oficina.jpg",
    herramientas: [
      { id: "sistema-gestion-integral", 
        titulo: "Sistema de gestión integral",
        descripcion:"Este conjunto de herramientas permite el registro de los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, administración de normas, el levantamiento, atención y seguimiento de acciones. Así como el registro de diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.",
        imagen:"/Datos.png",
        features: [
          "Ver datos personales",
          "Actualizar contactos de emergencia",
          "Historial académico",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 4,
    nombre: "Control Escolar",
    background: "#3da38b",
    descripcion:"Este módulo brinda a las y los estudiante y a las áreas de la Universidad involucradas en su formación académica, las herramientas necesarias para el control, consulta y seguimiento de las trayectorias académicas,  desde el inicio del proceso de admisión hasta la conclusión de su titulación.",
    imagen: "/photo-1560264280-88b68371db39.jpg",
    herramientas: [
      // Ejemplo de 40 herramientas, aquí sólo pongo 5
      { id: "ce-001",
        titulo: "Planes de estudio",
        descripcion:"Este submódulo proporciona las herramientas para que las Direcciones de Carrera registren los Planes de Estudio de los Programas Educativos que pertenecen a su área académica permitiendo su alineación a los Atributos de Egreso, Indicadores, Objetivos Educacionales, Criterios y Niveles de Desempeño.",
        imagen:"/Datos.png",
        features: [
          "Planes de estudio",
          "Asignaturas",
          "Unidad tematica",
          "Competencias",
          "Alineacion educativa",
          "Niveles de desempeño"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ], 
      },
      { id: "ce-002",
        titulo: "Administración de catálogos",
        descripcion:"Este submódulo permite que el Departamento de Servicios Escolares administre (registre, actualice, active/desactive o elimine) opciones de los catálogos como: ciclos y periodos escolares, generaciones, tipos de aspirante y estudiante, tipos y causas de baja, categorización de bajas, tipos de beca, datos del proceso de admisión, documentación para procesos escolares, justificaciones para aperturas extemporáneas, evidencias e instrumentos de evaluación por categoría para planeación cuatrimestral.",
        imagen:"/Datos.png",
        features: [
          "Ciclos y periodos escolares",
          "Generaciones",
          "Tipos aspirantes y estudiantes",
          "Bajas tipo, causas y categorias",
          "Becas",
          "Datos de admicion",
          "Documentos de procesos",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ], 
      },
      { id: "ce-003", 
        titulo: "Eventos Escolares",
        descripcion:"Este submódulo proporciona las herramientas para que el Departamento de Servicios Escolares registre los eventos escolares de inicio y fin de un periodo escolar, además pueden registrar aperturas extemporáneas por área o personal, según corresponda.",
        imagen:"/Datos.png",
        features: [
          "Registro de eventos escolares",
          "Aperturas extemporaneas",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-004", titulo: "Gestion de grupos",
        descripcion:"Este conjunto de herramientas permite que el Departamento de Servicios Escolares genere los grupos por grado, sistema y programa educativo que estarán disponibles durante un periodo escolar; posteriormente, se asigna un tutor a cada grupo y un coordinador de tutores del programa educativo por parte de Dirección de Carrera. Una vez que el proceso de inscripción finaliza el Director de Carrera tiene la opción de realizar una fusión de grupos, es decir, cambiar de grupo a uno o más estudiantes, según se requiera.",
        imagen:"/Datos.png",
        features: [
          "Generacion de grupos",
          "Asignaciones de tutores de grupo y cordinador de tutores",
          "Fucion de grupo",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-005", titulo: "Inscripcion a Ing o Lic",
        descripcion:"Este módulo permite a estudiantes egresados de T. S. U. realicen el registro de ficha de inscripción a nivel Ingeniería o Licenciatura. El Departamento de Servicios inscribe a los estudiantes en el grupo del programa educativo correspondiente. Para los estudiantes provenientes de otra UT o egresados de generaciones anteriores se habilita la carga de calificaciones para la generación de historial académico y/o certificado de estudios.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-006", titulo: "Gestion de grupos",
        descripcion:"Este conjunto de herramientas permite que el Departamento de Servicios Escolares genere los grupos por grado, sistema y programa educativo que estarán disponibles durante un periodo escolar; posteriormente, se asigna un tutor a cada grupo y un coordinador de tutores del programa educativo por parte de Dirección de Carrera. Una vez que el proceso de inscripción finaliza el Director de Carrera tiene la opción de realizar una fusión de grupos, es decir, cambiar de grupo a uno o más estudiantes, según se requiera.",
        imagen:"/Datos.png",
        features: [
          "Generacion de grupos",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-008", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-009", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-010", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-011", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-012", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-013", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-014", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-015", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-016", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-017", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-018", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-019", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-020", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-021", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "ce-022", titulo: "Justificacion de Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha de aspirante",
          "Validacion de ficha de admicion",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripcion",
          "Reporte de aspitantes/estudiantes",
          "Generacion de cita de aspirates",
          "Justificaciones aperturas extemporaneas"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      // … hasta completar tus 40 ids y títulos reales
    ]
  },
  // … los otros 8 módulos restantes
];

export default modulos;
