// src/data/modulos.js

const modulos = [
  {
    id: 0,
    nombre: "Sistema Integral de Informacion",
    background: "linear-gradient(135deg, #21584B 0%, #76B39D 100%)",
    descripcion: "Es una plataforma en línea usada por estudiantes, aspirantes, docentes y personal administrativo para gestionar una amplia variedad de trámites y servicios académicos y administrativos.",
    imagen:"/SII(2).jpg",
    herramientas: []
  },
  {
    id: 1,
    nombre: "Capital Humano",
    background: "#2f7d6b",
    descripcion: "Este módulo permite al Departamento de Personal, a través de un conjunto de herramientas administrar la plantilla laboral, además de la consulta e integración del curriculum vitae del personal de la institución.",
    imagen: "/Cap-Humano(1).jpg",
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
      { id: "curriculim-vitae",    
        titulo: "Curriculim Vitae",
        descripcion:"Este submódulo proporciona al personal de la institución, las herramientas para integrar, actualizar, generar e imprimir su curriculum vitae. Puede subir sus documentos personales y los documentos que comprueben su formación académica, experiencia laboral, actualización profesional, reconocimientos obtenidos y en caso de que aplique desarrollos de software, innovaciones creadas e información relacionada con cuerpos académicos y/o trabajos personales con la educación basados en el formato de CONACYT.",
        imagen:"/Datos.png",
        features: [
          "Datos personales",
          "Educacion",
          "Habilidades",
          "Tecnologia",
          "Premios",
          "Produccion profesionals",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "cuestionario autodiagnostico",    
        titulo: "Cuestionario Autodiagnostico",
        descripcion:"Esta herramienta permite que el personal responda el Cuestionario de Autodiagnóstico el cual tiene como objetivo: recabar información para identificar el estado de vulnerabilidad existente en la Comunidad Universitaria y permita establecer acciones responsables para un retorno seguro a las actividades académicas prácticas.",
        imagen:"/Datos.png",
        features: [
          "Cuestionario autodiagnostico",
          "Seguimiento de Cuestionario de Autodiagnóstico - Trabajador",
          "Seguimiento de Cuestionario de Autodiagnóstico - Estudiante",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "entradas y salidas",    
        titulo: "Entradas y Salidas",
        descripcion:"Esta herramienta permite el registro de ingreso y salida de los trabajadores por acceso peatonal y/o vehicular, el personal de vigilancia registrará el resultado de la toma de temperatura y síntomas presentados. También se registrarán las salidas intermedias y/o salidas con pase El Departamento de Personal pueden generar y descargar reportes quincenales o por periodo determinado.",
        imagen:"/Datos.png",
        features: [
          "Control de acceso e instrumento de identificación de síntomas",
          "Consulta de registros de entradas y salidas",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "justificacion-incidencias",    
        titulo: "Justificacion Incidencias",
        descripcion:"El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida, anticipada, omisión de registro de entrada o salida) y carga de evidencia en aso de que cuente con incapacidad médica o permiso de cuidados otorgados por ISSSTEP. Además del registro de actividades remotas realizadas mediante home office, en caso de que sea requerido. Posteriormente, serán validas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Incidencias",
          "Incapasidad",
          "Cuidados",
          "Actividades remotas",
          "Validacion incidencias jefe inmediato y departamento de personal",
          "Reportes de incidencias",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "funciones-y-orgnigramas",    
        titulo: "Funciones y Orgnigramas",
        descripcion:"El Departamento de Personal puede administrar (registrar, editar, eliminar y consultar) las funciones generales y específicas por puesto. Todo el personal que labora en la institución puede consultar sus funciones y la estructura orgánica de la universidad.",
        imagen:"/Datos.png",
        features: [
          "Administración de funciones",
          "Consulta de funciones",
          "Organigrama operativo",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 2,
    nombre: "Documentos para Correspondencia",
    background: "#2f7d6b",
    descripcion: "A través de este módulo las áreas de la institución y el personal de apoyo registran los documentos expedidos con folio del área de rectoría, quienes brindarán el seguimiento correspondiente. Los documentos registrados se pueden consultar y descargar en un reporte.",
    imagen: "doc-correspondenci-2(2).jpg",
    herramientas: [
      { id: "documentos-correspondencia", 
        titulo: "Documentos para correspondencia",
        descripcion:"Este conjunto de herramientas permite a todas las áreas que integran la universidad el registro de los diferentes tipos de documentos expedidos con folio de rectoría y la carga del acuse correspondiente. Rectoría valida  o cancela acuses y captura comentarios en caso de ser requerido. Los documentos registrados se pueden consultar y descargar por: periodo, ejercicio fiscal o área. ",
        imagen:"/Datos.png",
        features: [
           {
            title: "Registro de documentos",
            items: [
              "Oficio",
              "Circular",
              "Reconocimiento",
              "Constancia",
              "Oficio de comisión",
              "Certificación",
              "Memorándum",
              "Nombramiento",
              "Designación",
              "Asignación",
            ],
          },
          // Función sin subtítulos:
          "Seguimiento",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
       },
    ]
  },
  {
    id: 3,
    nombre: "Sistema de Gestión Integral",
    background: "#2f7d6b",
    descripcion: "A través de este módulo se registran de los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, administración de normas, el levantamiento, atención y seguimiento de acciones. Así como el registro de diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.",
    imagen: "/SGI(2).jpg",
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
    background: "#2f7d6b",
    descripcion:"Este módulo brinda a las y los estudiante y a las áreas de la Universidad involucradas en su formación académica, las herramientas necesarias para el control, consulta y seguimiento de las trayectorias académicas,  desde el inicio del proceso de admisión hasta la conclusión de su titulación.",
    imagen: "/control-escolar-2v2.JPG",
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
  {
    id: 5,
    nombre: "Programa Anual de Trabajo",
    background: "#2f7d6b",
    descripcion: "A través de este módulo las áreas de la institución registran y evalúan el programa anual de trabajo que aplicarán durante el ejercicio fiscal, especificando las actividades y recursos que emplearán para su cumplimiento. Proporciona a las áreas involucradas en el proceso, las herramientas para dar seguimiento y validar, además de consultar el avance de cumplimento de actividades institucional y por área.",
    imagen: "/PAT.JPG",
    herramientas: [
      { id: "Pat-Areas", 
        titulo: "PAT Áreas",
        descripcion:"Este submódulo brinda las herramientas para que cada área de la institución, calendarice registre las actividades que realizará durante el ejercicio fiscal, asigne y justifique el recursos que empleará para la ejecución de cada una de ellas. Durante el ejercicio fiscal, evaluará las actividades que registró y subirá evidencia que demuestre su realización. Podrá consultar los programas de trabajo de otros ejercicios fiscales y el avance de cumplimiento de actividades institucional y del área.",
        imagen:"/Datos.png",
        features: [
          "Registro",
          "Recurso",
          "Justificacion",
          "Evaluacion",
          "Consulta",
          "CMI áreas",
          "CMI institucional",
          "Estatus"
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "Pat-Administrador", 
        titulo: "PAT-Administrador",
        descripcion:"A través de estas herramientas la Dirección de Planeación y Evaluación, valida el programa anual de trabajo de cada área, durante el ejercicio fiscal consulta las evidencias y la evaluación de cada actividad, asigna los responsables del proceso por área y registra el calendario de evaluación. La Subdirección de Recursos Financieros asigna, valida y aplica cambios al presupuesto, consulta informes y la justificación del recursos utilizado.",
        imagen:"/Datos.png",
        features: [
          "Validacion programacion",
          "Validación finanzas",
          "Evaluación",
          "Reportes",
          "CMI admistrador",
          "Administrador DPYE",
          "Administrador SREFI",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 6,
    nombre: "Módulos de Registro",
    background: "#2f7d6b",
    descripcion: "A través de este módulo se realiza el registro mensual de información de forma masiva de 45 diferentes tipos de formatos, utilizando una plantilla diseñada en Excel que cuenta con las validaciones pertinentes para disminuir la mayor cantidad de errores posibles en la captura. Los registros están relacionados con las actividades del programa operativo anual. Brinda las herramientas para gestionar los módulos que tendrá habilitadas las áreas y/o usuarios, cambiar de mes el registro en caso de ser requerido.",
    imagen: "/mod-registro4.jpg",
    herramientas: [
      { id: "Eventos de registro", 
        titulo: "Eventos De Registro",
        descripcion:"Esta herramienta permite que el área encargada de evaluar el Programa Anual de Trabajo administre los eventos de registro en los módulo de información, puede dar de alta los eventos de cada ejercicio fiscal y actualizar las fechas de inicio y/o fin según se requiera.",
        imagen:"/Datos.png",
        features: [
          "Administracion de eventos de registro",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "Gestion de usuarios", 
        titulo: "Gestion De Usuarios",
        descripcion:"A través de este submódulo el área encargada de evaluar el Programa Operativo Anual y usuarios administradores del sistema, habilitan o deshabilitan el acceso a los usuarios a los módulos de información por tipo de registro y/o seguimiento, además de consultar una lista de módulos que tiene asignados un usuario en específico. ",
        imagen:"/Datos.png",
        features: [
          "Gestion de usuarios de modulos de registro",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 7,
    nombre: "Trámites de Finanzas",
    background: "#2f7d6b",
    descripcion: "A través de este módulo el personal de la institución registra de manera electrónica los trámites de pago de viáticos,  lo que optimiza el proceso de revisión y autorización al realizar el llenado de los formatos requeridos.",
    imagen: "/finanzas2.jpg",
    herramientas: [
      { id: "Trámites de finanzas", 
        titulo: "Trámites De Finanzas",
        descripcion:"Este conjunto de herramientas permiten el registro  de trámites referentes a comisiones institucionales así como la carga de evidencias que sustenten el desarrollo y aplicación de recurso. Los responsables de Área y el Departamento de Programación y Contabilidad validarán los trámites, consultarán evidencias y registrarán los comentarios pertinentes.",
        imagen:"/Datos.png",
        features: [
          "Registro de tramites",
          "Validacion de tramite",
          "Validacion area presupuestaria",
          "Validacion area fiscalizacion y pagos"
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 8,
    nombre: "Sistema para Control de Ingresos Propios",
    background: "#2f7d6b",
    descripcion: "El sistema permite que el personal designado de ingresos propios, registre y controle los pagos realizados por las y los estudiantes de la universidad.",
    imagen: "/finanzas3.jpg",
    herramientas: [
      { id: "Control ingresos propios", 
        titulo: "Control Ingresos Propios",
        descripcion:"Esta herramienta permite la administración de conceptos de pago, el registro y consulta de los pagos de los estudiantes y personal externo que corresponden a ingresos propios de la universidad, se generan y descargan reportes por tipo y categoría.",
        imagen:"/Datos.png",
        features: [
          "Registro pagos de estudiantes",
          "Registros pagos de aspirantes",
          "Registro pagos de trabajadores y externos",
          "Registros pagos referenciados",
          "Consulta de pagos registrados",
          "Administracion de conceptos",
          "Reportes"
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
   {
    id: 9,
    nombre: "Prontuario Institucional",
    background: "#2f7d6b",
    descripcion: "El sistema permite la consulta histórica de los indicadores por eje de la institución, representados de forma tabular y gráfica.",
    imagen: "/prontuario.jpg",
    herramientas: [
      { id: "Prontuario Institucional", 
        titulo: "Prontuario Institucional",
        descripcion:"Esta herramienta permite la consulta histórica de los indicadores por eje de la universidad, representados de forma tabular y gráfica, los cuales se pueden exportar en un archivo de Excel e imprimir.",
        imagen:"/Datos.png",
        features: [
          "Estadística básica",
          "Capital humano",
          "Proceso administrativo",
          "Calidad académica",
          "Vinculación con enfoque global",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 10,
    nombre: "Distribución de Horas",
    background: "#2f7d6b",
    descripcion: "En este módulo, el Departamento de Personal autoriza la asignación de cargas horarias cuatrimestrales del personal docente y laboratorista por las Direcciones de Carrera, mismas que son validadas por la Secretaría Académica. Se realiza con base en las horas y el perfil de contratación.",
    imagen: "/distribucion_Horas.JPG",
    herramientas: [
      { id: "Planeacion Académica", 
        titulo: "Planeacion Académica",
        descripcion:"Este módulo permite, que cada cuatrimestre, las Direcciones de Carrera realicen una propuesta de asignación de carga horaria del personal docente y laboratorista que pertenece al Área Académica que tienen a su cargo, Secretaría Académica consulta y realiza una validación previa a la revisión final y el Departamento de Personal valida la asignación definitiva que se aplicará para el periodo escolar correspondiente.",
        imagen:"/Datos.png",
        features: [
          "Registro de planeación cuatrimetral",
          "Validacion de planeación de dirección de carrera",
          "Validación planeación final",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 11,
    nombre: "Informes Globales",
    background: "#2f7d6b",
    descripcion: "Este módulo permite generar un informe de resultados e informe integral del personal docente, que incluye los resultados de su evaluación de desempeño personal y docente, tutor y entre pares académicos.",
    imagen: "/prontuario2.jpg",
    herramientas: [
      { id: "Informe de resultados", 
        titulo: "Informe De Resultados",
        descripcion:"Esta herramienta genera un informe de resultados por periodo escolar y personal docente sobre sus evaluaciones de desempeño personal, docente y tutor. Cada evaluación se desglosa por apartado o pregunta y valor obtenido, se representan de forma tabular y gráfica.",
        imagen:"/Datos.png",
        features: [
          "Consultar informe de resultados",
          "Imprimir informe de resultados",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "Evaluacion integral del docente", 
        titulo: "Evaluacion Integral Del Docente",
        descripcion:"Esta herramienta genera un informe de evaluación integral docente por periodo escolar y personal docente sobre sus evaluaciones de desempeño personal, docente, tutor y entre pares. Cada evaluación se desglosa por apartado o pregunta y valor obtenido, se representan de forma tabular y gráfica.",
        imagen:"/Datos.png",
        features: [
          "Consultar evaluación integral de docente",
          "Imprimir evaluación integral de docente",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
  {
    id: 12,
    nombre: "Comunicación Interna",
    background: "#2f7d6b",
    descripcion: "Con el objetivo de mantener una comunicación confiable y segura entre el personal de la institución, se generaron herramientas que permiten el intercambio de mensajes y la administración y visualización de eventos de interés para toda la comunidad universitaria.",
    imagen: "/comunicacion-interna3.jpg",
    herramientas: [
      { id: "comunicacion-interna", 
        titulo: "Comunicacion Interna",
        descripcion:"Permite al personal de la institución el intercambio de mensajes entre sí, a través de una herramienta de mensajería en la plataforma.  También se administran los eventos de la universidad, los cuales visualiza el personal y los estudiantes en la página principal en su sesión, se muestra el nombre del evento, tipo, fecha, hora y lugar en el que se realizará.",
        imagen:"/Datos.png",
        features: [
          "Mensajeria",
          "Registro de notificaciones",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "Desarrollo de software", 
        titulo: "Desarrollo de software",
        descripcion:"Permite informar a la comunidad universitaria sobre los proyectos de desarrollo de software que el equipo de desarrollo libera mensualmente y/o por integrante.",
        imagen:"/Datos.png",
        features: [
          "Registro de proyectos",
          "Consulta de liberaciones",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
   {
    id: 13,
    nombre: "Control de Documentos",
    background: "#2f7d6b",
    descripcion: "Este módulo brinda las herramientas para la administración de los documentos y formatos que se suben en la plataforma, los cuales están disponibles para que todo el personal de la institución los consulte y/o descargue.",
    imagen: "/control-doc.jpg",
    herramientas: [
      { id: "Control de Documentos", 
        titulo: "Control de Documentos",
        descripcion:" A través de estas herramientas se registran los documentos o formatos de los procesos institucionales y los del Sistema de Gestión Integral. Permite todo tipo de archivo, los documentos están disponibles para su consulta y/o descarga para personal de la institución, permite gestionar también los que estarán disponibles en  periodo de veda electoral.",
        imagen:"/Datos.png",
        features: [
          "Control de documentos",
        ], 
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  },
];

export default modulos;
