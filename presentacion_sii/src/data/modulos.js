// src/data/modulos.js

const modulos = [
  {
    id: 0,
    nombre: "Sistema Integral de Información",
    background: "linear-gradient(135deg, #21584B 0%, #76B39D 100%)",
    descripcion: "Es una plataforma en línea usada por estudiantes, aspirantes, docentes y personal administrativo para gestionar una amplia variedad de trámites y servicios académicos y administrativos.",
    imagen: "/SII(2).jpg",
    herramientas: []
  },
  {
    id: 1,
    nombre: "Capital Humano",
    background: "#2f7d6b",
    descripcion: "Este módulo permite al Departamento de Personal administrar la plantilla laboral, así como consultar e integrar el currículum vitae del personal de la institución.",
    imagen: "/Cap-Humano(1).jpg",
    herramientas: [
      {
        id: "plantilla-personal",
        titulo: "Plantilla Personal",
        descripcion: "Este conjunto de herramientas permite al Departamento de Personal administrar la plantilla laboral de la institución, las áreas, categorías y fotografías del personal. Además, valida incidencias, consulta currículum vitae, beneficiarios y contactos de emergencia registrados previamente por el personal que labora en la institución.",
        imagen: "/Datos.png",
        features: [
          "Activo",
          "Altas y bajas",
          "Configuración",
          "Administración de incidencias",
          "Beneficiarios y contactos de emergencia",
          "Reporte de registros"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "perfil-personal",
        titulo: "Perfil del Personal",
        descripcion: "El personal que labora en la institución cuenta con herramientas para consultar la información registrada en su perfil personal, la cual incluye datos personales y académicos, funciones, registro de contactos de emergencia, cambio de contraseña y accesos directos a otras herramientas. Para el personal que es o ha sido docente, se habilita un apartado en el que puede visualizar el historial de carga académica por período escolar.",
        imagen: "/Datos.png",
        features: [
          "Ver datos personales",
          "Actualizar contactos de emergencia",
          "Historial académico"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "curriculum-vitae",
        titulo: "Currículum Vitae",
        descripcion: "Este submódulo proporciona al personal de la institución las herramientas para integrar, actualizar, generar e imprimir su currículum vitae. Puede subir sus documentos personales y aquellos que comprueben su formación académica, experiencia laboral, actualización profesional y reconocimientos obtenidos; además, en caso de que aplique, desarrollos de software, innovaciones creadas e información relacionada con cuerpos académicos y/o trabajos personales con base en el formato de CONACYT.",
        imagen: "/Datos.png",
        features: [
          "Datos personales",
          "Educación",
          "Habilidades",
          "Tecnología",
          "Premios",
          "Producción profesional"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "cuestionario-autodiagnostico",
        titulo: "Cuestionario Autodiagnóstico",
        descripcion: "Esta herramienta permite que el personal responda el cuestionario de autodiagnóstico, cuyo objetivo es recabar información para identificar el estado de vulnerabilidad existente en la comunidad universitaria y establecer acciones responsables para un retorno seguro a las actividades académicas prácticas.",
        imagen: "/Datos.png",
        features: [
          "Cuestionario de autodiagnóstico",
          "Seguimiento de cuestionario de autodiagnóstico - trabajador",
          "Seguimiento de cuestionario de autodiagnóstico - estudiante"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "entradas-y-salidas",
        titulo: "Entradas y Salidas",
        descripcion: "Esta herramienta permite el registro de ingreso y salida de los trabajadores por acceso peatonal y/o vehicular. El personal de vigilancia registrará el resultado de la toma de temperatura y los síntomas presentados. También se registrarán las salidas intermedias y las salidas con pase. El Departamento de Personal puede generar y descargar reportes quincenales o por período determinado.",
        imagen: "/Datos.png",
        features: [
          "Control de acceso e identificación de síntomas",
          "Consulta de registros de entradas y salidas"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "justificacion-incidencias",
        titulo: "Justificación de Incidencias",
        descripcion: "El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida anticipada, omisión de registro de entrada o salida) y con la opción de cargar evidencia en caso de contar con incapacidad médica o permiso de cuidados otorgado por ISSSTEP. Además, permite el registro de actividades remotas realizadas mediante home office, en caso de ser requerido. Posteriormente, las incidencias serán validadas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        imagen: "/Datos.png",
        features: [
          "Incidencias",
          "Incapacidad",
          "Cuidados",
          "Actividades remotas",
          "Validación de incidencias (jefe inmediato y Departamento de Personal)",
          "Reportes de incidencias"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "funciones-y-organigramas",
        titulo: "Funciones y Organigramas",
        descripcion: "El Departamento de Personal puede administrar (registrar, editar, eliminar y consultar) las funciones generales y específicas por puesto. Todo el personal que labora en la institución puede consultar sus funciones y la estructura orgánica de la universidad.",
        imagen: "/Datos.png",
        features: [
          "Administración de funciones",
          "Consulta de funciones",
          "Organigrama operativo"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "herramientas-para-directivos",
        titulo: "Herramientas para Directivos",
        descripcion: "Permite a las y los directivos de las áreas consultar información de su personal subordinado, tal como currículum vitae, datos personales, funciones, experiencia docente, historial de registro de incidencias y avance en el registro de currículum vitae.",
        imagen: "/Datos.png",
        features: [
          "Perfil de subordinados(as)",
          "Reporte de registros"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "evaluaciones-a-personal",
        titulo: "Evaluaciones al Personal",
        descripcion: "A través de estas herramientas se aplican cuestionarios con el objetivo de evaluar el desempeño laboral, las habilidades y el clima laboral del personal administrativo y docente de la institución.",
        imagen: "/Datos.png",
        features: [
          "Evaluación y seguimiento del clima laboral",
          "Evaluación y seguimiento del desempeño personal",
          "Evaluación 360°",
          "Evaluación entre pares académicos",
          "Evaluación de conocimiento del código de ética y conducta",
          "Evaluación del desempeño ambiental",
          "Nominación y elección de miembros C.E.P.C.I"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      },
      {
        id: "reportes-personal-activo",
        titulo: "Reportes de Personal Activo",
        descripcion: "A través de esta herramienta se puede consultar y descargar un listado de información concentrado por edad, nivel educativo y antigüedad del personal activo. Los concentrados se generan por categoría oficial (profesor por asignatura, profesores de tiempo completo y personal administrativo), por parámetros de filtro y por sexo (total de mujeres y hombres).",
        imagen: "/Datos.png",
        features: [
          "Listado de personal activo",
          "Concentrado por edad",
          "Concentrado por nivel educativo",
          "Concentrado por antigüedad",
          "Descarga masiva de fotografías en un archivo ZIP"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      }
    ]
  },
  {
    id: 2,
    nombre: "Documentos para Correspondencia",
    background: "#2f7d6b",
    descripcion: "A través de este módulo, las áreas de la institución y el personal de apoyo registran los documentos expedidos con folio del área de Rectoría, quienes brindarán el seguimiento correspondiente. Los documentos registrados se pueden consultar y descargar en un reporte.",
    imagen: "doc-correspondenci-2(2).jpg",
    herramientas: [
      {
        id: "documentos-correspondencia",
        titulo: "Documentos para Correspondencia",
        descripcion: "Este conjunto de herramientas permite a todas las áreas que integran la universidad registrar los diferentes tipos de documentos expedidos con folio de Rectoría y cargar el acuse correspondiente. Rectoría valida o cancela acuses y captura comentarios en caso de ser requerido. Los documentos registrados se pueden consultar y descargar por período, ejercicio fiscal o área.",
        imagen: "/Datos.png",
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
              "Asignación"
            ]
          },
          "Seguimiento"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      }
    ]
  },
  {
    id: 3,
    nombre: "Sistema de Gestión Integral",
    background: "#2f7d6b",
    descripcion: "A través de este módulo se registran los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, la administración de normas, así como el levantamiento, atención y seguimiento de acciones. También se registra el diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.",
    imagen: "/SGI(2).jpg",
    herramientas: [
      {
        id: "sistema-gestion-integral",
        titulo: "Sistema de Gestión Integral",
        descripcion: "Este conjunto de herramientas permite el registro de los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, la administración de normas, así como el levantamiento, atención y seguimiento de acciones. También se registra el diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.",
        imagen: "/Datos.png",
        features: [
          "Ver datos personales",
          "Actualizar contactos de emergencia",
          "Historial académico"
        ],
        imagenes: [
          "/Datos.png",
          "/image.png"
        ]
      }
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
      { id: "planes-de-estudio",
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
          "/Datos.png", "/image.png" , "/inicio.png", "/inicio_movil.png"
        ], 
      },
      { id: "administración-de-catálogos",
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
          "Justificaciones aperturas extemporaneas",
          "Categorías, evidencias e instrumentos de evaluación",
        ],
        imagenes: [
          "/Datos.png"
        ], 
      },
      { id: "eventos-escolares", 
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
      { id: "gestion-de-grupos", 
        titulo: "Gestion de Grupos",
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
      { id: "proceso-de-inscripcion", 
        titulo: "Proceso de Inscripcion",
        descripcion:"Este módulo permite dar seguimiento a las y los aspirantes en ingresar a la universidad, desde el registro de su ficha de admisión  hasta su inscripción. Permite a las y los aspirantes registrar sus datos  para obtener su ficha, descargarla y conocer su estatus, así como subir los documentos necesarios para su inscripción o bien agendar una cita para acudir a la universidad y entregarlos. Además el área  encargada del proceso puede realizar la validación e inscripción  de las y los aspirantes, y puede consultar  la información  en tiempo real.",
        imagen:"/Datos.png",
        features: [
          "Registro de ficha aspirante",
          "Validación de ficha de admisión",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripción",
          "Reporte de aspirantes / estudiantes",
          "Generación de cita de aspirantes"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "inscripcion-a-ing-o-lic", 
        titulo: "Inscripcion a Ing o Lic",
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
      { id: "reinscripción-autónoma", 
        titulo: "Reinscripción Autónoma",
        descripcion:"Automatiza el proceso de reinscripción de estudiantes, una vez acreditadas todas sus materias del cuatrimestre anterior. Permite a las y los estudiantes conocer su nuevo grupo, materias y docentes que le impartirán clases, así como realizar la reinscripción de manera fácil y segura. De igual manera le permite al Departamento de Servicios Escolares reinscribir directamente a la o el estudiante que no lo haya realizado en tiempo y forma, consulta en tiempo real los reinscritos y la situación académica de los faltantes, para la toma de decisiones.",
        imagen:"/Datos.png",
        features: [
          "Reinscripción autonóma",
          "Seguimiento de reinscripción autonóma",
          "Reinscripciónes",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "reincorporaciones", 
        titulo: "Reincorporaciones",
        descripcion:"Permite a un estudiante proveniente de otra universidad o generación incorporarse a la universidad, al cuatrimestre por iniciar. Estas herramientas facilitan al Departamento de Servicios Escolares el proceso de reincorporación y automatizan el registro de los datos y calificaciones de cada estudiante. En caso de que no se cuente con el historial académico del estudiante o bien aplique una revalidación de materias, se permite el registro por parte del Departamento de Servicios Escolares o Dirección de Carrera, según corresponda el proceso.",
        imagen:"/Datos.png",
        features: [
          "Reincorporación",
          "Equivalencias",
          "Registro de calificaiones",
          "Reportes",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "credencialización", 
        titulo: "Credencialización",
        descripcion:"Le facilita al personal del Departamento de Servicios Escolares generar la credencial de las y los estudiantes para su impresión y entrega.",
        imagen:"/Datos.png",
        features: [
          "Generación de credencial",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "estudiantes-servicio-social", 
        titulo: "Estudiantes Servicio Social",
        descripcion:"A través de este apartado se realiza el registro y actualización de los datos personales y de contacto de un estudiante que realizará su servicio social en la institución, permite la generación de una credencial con la que podrá identificarse e ingresar a la universidad.",
        imagen:"/Datos.png",
        features: [
          "Registro de estudiante de servicio social ",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "estudiantes-movilidad", 
        titulo: "Estudiantes Movilidad",
        descripcion:"A través de este apartado se realiza el registro y actualización de los datos personales y de movilidad de un estudiante proveniente de otra institución del mismo país o del extranjero, permite la carga de los archivos de fotografía y firma para generar una credencial con la que podrá identificarse e ingresar a la universidad.",
        imagen:"/Datos.png",
        features: [
          "Registro de estudiantes de movilidad",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "planeación-cuatrimestral", 
        titulo: "Planeación Cuatrimestral",
        descripcion:"A través de este submódulo las Direcciones de Carrera asignarán la carga académica del cuatrimestre al personal docente a su cargo y registrarán evidencias e instrumentos de evaluación por categoría, como parte de una planeación sugerida; posteriormente, el personal docente definirá la fecha de inicio, fin y valor porcentual de cada unidad y podrá aplicar más evidencias e instrumentos. Una vez que concluya podrá imprimir o generar un documento .pdf, para finalizar Dirección de Carrera deberá validar la planeación que habilitará el registro de calificaciones.",
        imagen:"/Datos.png",
        features: [
          "Registro de evidencias e instrumentos de evaluación.",
          "Asignación de carga académica",
          "Configuración unidad materia",
          "Asignación de evidencias e instrumentos de evaluación.",
          "Validación planeación cuatrimestral"-
          "Imprimir planeación cuatrimestral",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "registro-de-calificaciones", 
        titulo: "Registro de Calificaciones",
        descripcion:"A través de las herramientas que integran el submódulo el personal docente puede realizar la captura de calificaciones ordinarias, tarea integradora (en caso de que aplique), resultados de nivelación final, solicitar apertura extemporánea de registro de calificaciones, consultar las calificaciones y su avance programático. El docente que sea tutor puede consultar el concentrado de calificaciones de su grupo tutorado y generar el acta final de calificaciones que se entrega al Departamento de Servicios Escolares.",
        imagen:"/Datos.png",
        features: [
          "Calificaciones ordinarias",
          "Tarea integradora / Nivelación final",
          "Solicitud de apertura extemporánea grupal o por estudiante",
          "Validación de apertura extemporánea",
          "Apertura extemporánea grupal o por estudiante",
          "Consulta de calificaciones",
          "Concentrado de calificaciones",
          "Avance programático",
          "Acta final"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "asesorias-y-tutorías", 
        titulo: "Asesorias y Tutorías",
        descripcion:"Este conjunto de herramientas permite dar un seguimiento a las asesorías y tutorías. En este módulo se registran, consulta y da seguimiento a las tutorías o asesorías individuales o grupales, así como al plan de acción tutorial. Las y los estudiantes pueden firmar de manera electrónica las tutorías y retroalimentar los acuerdos de las mismas.",
        imagen:"/Datos.png",
        features: [
          "Registro de Asesorías",
          "Registro de Asesorías  Generales",
          "Registro de Plantillas  de Plan  de Acción Tutorial",
          "Registro de Plan de Acción Tutorial",
          "Validación de  Plan Acción Tutorial",
          "Seguimiento de Plan Acción Tutorial",
          "Consulta de Plan Acción Tutorial",
          "Tutorías Grupales y Detección de Casos Críticos",
          "Tutoría Individual y Seguimiento a Casos Críticos",
          "Seguimiento Especialista Caso Crítico",
          "Firma de Tutorías Grupales",
          "Consulta de Casos Críticos",
          "Seguimiento a Tutorías y Asesorías (Concentrados cuatrimestrales, Consulta Mensual y Cuatrimestral)",
        ],
        imagenes: [
          "/Datos.png", "/image.png" , "/inicio_movil.png"
        ],
      },
      { id: "asistencias-universidad", 
        titulo: "Asistencias Universidad",
        descripcion:"Esta herramienta permite el registro de ingreso y salida de los estudiantes a la universidad a través de la lectura del código de barras de sus credenciales en los equipos de cómputo localizados en el acceso peatonal y vehicular, el personal de vigilancia registra el resultado de la toma de temperatura y síntomas presentados por el estudiante. Las Direcciones de Carrera pueden generar y descargar reportes diarios o semanales por programa educativo y cuatrimestre.",
        imagen:"/Datos.png",
        features: [
          "Control de acceso e instrumento de identificación de síntomas",
          "Consulta de asistencias a la universidad",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "asistencias-clases", titulo: "Asistencias Clases",
        descripcion:"El personal docente realiza el pase de lista de las sesiones de clase por materia, da seguimiento y tiene la opción de cambiar un registro de asistencia por inasistencia o viceversa. El docente que sea tutor puede consultar el concentrado de asistencias de las materias del grupo tutorado.",
        imagen:"/Datos.png",
        features: [
          "Lista de asistencia",
          "Seguimiento pase de lista docente",
          "Concentrado de asistencias",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "bajas", titulo: "Bajas",
        descripcion:"El personal docente tramita las bajas de su grupo tutorado, Dirección de Área Académica validará el registro para que el Departamento de Servicios Escolares realice la validación final que cambiará la situación académica de la o el estudiante. El Departamento de Servicios Escolares puede registrar bajas solicitadas directamente por la o el estudiante. El Área de Psicopedagogía podrá emitir el dictamen correspondiente, una vez que entreviste a la o el estudiante. Las áreas involucradas podrán consultar los reportes de baja por categoría, tipo y causa. ",
        imagen:"/Datos.png",
        features: [
          "Tramitar Baja",
          "Dictamen baja",
          "Validación Baja",
          "Registrar bajas",
          "Reporte de bajas",
          "Concentrado de bajas",
          "Eliminar inscripción activa",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "análisis-de-logros-de-atributos", 
        titulo: "Análisis de Logros de Atributos",
        descripcion:"Este módulo contiene herramientas que permiten al Personal Docente y Directores de Carrera mantener un mejor control sobre los resultados obtenidos por los estudiantes, mediante el registro de calificaciones, en comparación con las metas determinadas por el plan de estudio. Estas herramientas presentan la información de manera gráfica, para una mayor comprensión, y , de igual manera, permite el registro de acciones que ayuden a obtener un mayor cumplimiento por unidad y por materia.",
        imagen:"/Datos.png",
        features: [
          "Consulta",
          "Registro de acciones de mejora",
          "Registro de análisis final de logro",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "historila-de-movimientos", 
        titulo: "Historila de Movimientos",
        descripcion:"El Departamento de Servicios Escolares puede consultar el historial de movimientos de un estudiante, en relación con su: situación académica, grupo, programa educativo, el concentrado de movimientos de inscripciones, reinscripciones y baja en caso de que aplique.",
        imagen:"/Datos.png",
        features: [
          "Historial de movimientos estudiante",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "préstamo-de-documentos", 
        titulo: "Préstamo de Documentos",
        descripcion:"A través de este herramienta el Departamento de Servicios Escolares puede registrar préstamos de documentación original a los estudiantes, lo que le permite tener un mejor control del archivo que tiene bajo resguardo del estudiante y los préstamos realizados.",
        imagen:"/Datos.png",
        features: [
          "Préstamo de documentos",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "documentos-oficiales", 
        titulo: "Documentos Oficiales",
        descripcion:"Este submódulo proporciona las herramientas para que el Departamento de Servicios Escolares cargue la documentación oficial del expediente electrónico de inscripción de los y las estudiantes para fines de auditoría de matrícula, los y las estudiantes pueden consultar los documentos que se han registrado.",
        imagen:"/Datos.png",
        features: [
          "Registro de documentos oficiales",
          "Consulta de documentos oficiales",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "suspencion-de-cuentas", 
        titulo: "Suspencion de Cuentas",
        descripcion:"La herramienta permite que el personal del Departamento de Servicios Escolares suspenda la cuenta de un estudiante para ingresar al sistema, la cual puede reactivar en cualquier momento. El registro requiere indicar el motivo y las observaciones de la suspensión. Por ejemplo: pendiente de entregar un documento, no ha realizado el examen institucional, etc.",
        imagen:"/Datos.png",
        features: [
          "Suspensión de cuentas de los  estudiantes - Departamento de Servicios Escolares",
          "Listado de estudiantes con cuenta suspendida - Dirección de Área Académica y Tutor.",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "cédula-de-identificación", 
        titulo: "Cédula de Identificació",
        descripcion:"Contiene datos personales y académicos de cada estudiante activo en la institución, que pueden ser consultados y retroalimentados por diferentes áreas, de acuerdo con los eventos que suceden a lo largo de su trayectoria escolar.",
        imagen:"/Datos.png",
        features: [
          "Consulta de cédula de identificación (Tutor, Área de Psicopedagogía y Departamento de Servicios Escolares)",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "perfil-del-estudiante", 
        titulo: "Perfil del Estudiante",
        descripcion:"Es un conjunto de herramientas que permite a las y los estudiantes realizar tareas importantes como: consultar sus calificaciones, visualizar y actualizar sus datos personales y cambio de credenciales de acceso. De igual manera permite a los tutores y al Área de Psicopedagogía poder consultar información a fin de mantener un buen seguimiento de cada estudiante.",
        imagen:"/Datos.png",
        features: [
          "Actualizar información",
          "Consulta de calificaciones",
          "Cambio de contraseña"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "seguro-facultativo", 
        titulo: "Seguro Facultativo",
        descripcion:"Permite que el estudiante registre su seguro facultativo y cargue los documentos oficiales del IMSS. El área o personal asignado para el seguimiento puede registrar, consultar y/o validar la información del estudiante. También podrá bloquear el acceso al sistema de los estudiantes que no tengan validado su registro.",
        imagen:"/Datos.png",
        features: [
          "Registro y consulta de seguro facultativo",
          "Validación, consulta y descarga de registros de Seguros Facultativos",
          "Consulta y descarga de Seguro Facultativo",
          "Bloqueo de cuentas por Seguro Facultativo sin validar"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "expediente-clínico", 
        titulo: "Expediente Clínico",
        descripcion:"A través de esta herramienta se crea el expediente clínico de los estudiantes y del personal de la universidad, así como el registro de antecedentes heredo familiares, signos vitales y consultas médicas a las que acuda. Enfermería puede consultar y descargar un concentrado de expedientes registrados, así como generar el expediente individual en un archivo PDF .",
        imagen:"/Datos.png",
        features: [
          "Expediente de estudiantes",
          "Expediente de trabajadores",
          "Reportes",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
       { id: "reportes-académicos", 
        titulo: "Reportes Académicos",
        descripcion:"Este submódulo permite que las Direcciones de Carrera den seguimiento en tiempo real a los eventos escolares de planeación docente y consultar estudiantes con situación irregular; así mismo, los Departamento de Servicios Escolares e Información y Estadística pueden consultar y descargar reportes de matrícula, aprovechamiento escolar, reprobación y deserción.",
        imagen:"/Datos.png",
        features: [
          "Estudiantes irregulares",
          "Planeación docente",
          "Aprovechamiento escolar",
          "Aprovechamiento escolar por estudiante",
          "Reprobación por asignatura",
          "Matrícula activa",
          "Matrícula inicial",
          "Distribución de matrícula",
          "Deserción académica",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
       { id: "servicios-bibliotecarios", 
        titulo: "Servicios Bibliotecarios",
        descripcion:"La herramienta permite la administración del material bibliográfico y equipos portátiles disponibles en la biblioteca. Se registran los accesos de los estudiantes a las instalaciones de manera individual o grupal a través de la lectura del código de barras de su credencial estudiantil, también se gestionan los préstamos de equipos.  ",
        imagen:"/Datos.png",
        features: [
          "Gestión de acceso (usuarios)",
          "Registro de revistas, tesinas y libros",
          "Registro de equipos portátiles",
          "Préstamo de equipos",
          "Gestión de accesos a biblioteca",
          "Acceso a biblioteca",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "acceso-a-laboratotios", 
        titulo: "Acceso a Laboratorios",
        descripcion:"La herramienta permite crear bitácoras de acceso de los estudiantes a los laboratorios de la institución: para uso común o impartición de clases, se registra la entrada y salida, se asigna al estudiante de manera automática el equipo de cómputo consecutivo que se encuentre disponible. El área encargada del laboratorio puede gestionar los laboratorios: personal laboratorista responsable, situación de los equipos de computo, traspasos, etc. Se puede consultar las bitácoras registradas por día, semana o mes.",
        imagen:"/Datos.png",
        features: [
          "Acceso a laboratorios",
          "Consultar bitácoras",
          "Gestión de laboratorios",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "becas-institucionales", 
        titulo: "Becas Institucionales",
        descripcion:"El Departamento de Servicios Estudiantiles registra las convocatorias institucionales, la y el estudiante podrá solicitar la beca institucional siempre y cuando cumpla con los requisitos indicados (promedio mínimo, reinscripción y/o no tener nivelaciones finales).  El Departamento de Servicios Escolares podrá seleccionar a las y los estudiantes que aplicarán para la beca académica. Las áreas correspondientes tienen las herramientas para dar seguimiento, visto bueno, validación, generación de los formatos y/o oficio de exención de pago.",
        imagen:"/Datos.png",
        features: [
          "Registro de convocatorias - Servicios Estudiantiles",
          "Solicitud de Beca – Estudiante",
          "Seleccionar estudiantes becas académicas – Servicios Escolares",
          "Seguimiento de solicitudes - Área o Personal asignado para dar visto bueno.",
          "Seguimiento de solicitudes – Servicios Estudiantiles",
          "Baja asignación de beca – Servicios Estudiantiles",
          "Reportes - Servicios Estudiantiles.",
          "Exportar a módulo de registro - Servicios Estudiantiles"
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "actividades-de-cede", 
        titulo: "Actividades de CEDE",
        descripcion:"El Centro de Emprendimiento y Desarrollo Empresarial registra las actividades que realizará por periodo escolar, las y los estudiantes pueden inscribirse a las actividades que les interesen. Se gestionan a las y los Coordinadores de CEDE de las Áreas Académicas quienes en conjunto con el Coordinador de CEDE de la universidad validan las inscripciones y registran asistencias.",
        imagen:"/Datos.png",
        features: [
          "Actividades de formación integral – Responsable del Centro de Emprendimiento y Desarrollo Empresarial",
          "Coordinadores de área – Responsable del Centro de Emprendimiento y Desarrollo Empresarial",
          "Actividades de formación integral – Coordinadores de emprendimiento de las áreas académicas",
          "Actividades de formación integral – Estudiante",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "visitas-indrustiales", 
        titulo: "Visitas Indrustiales",
        descripcion:"A través de esta herramienta la Coordinación de Visitas Industriales registra las visitas programadas, el Área Académica complementa indica el personal docente responsable y grupos que asistirán. El estudiante carga la carta responsiva y los documentos solicitados, los cuales son validados por la Coordinación. Posteriormente, para los estudiantes que asistieron a la visita industrial se les habilita la encuesta de satisfacción correspondiente.",
        imagen:"/Datos.png",
        features: [
          "Coordinadores de visitas industriales - Coordinación de Visitas Industriales",
          "Registro de visitas - Coordinación de Visitas Industriales, Coordinador y Dirección de Área Académica, Servicios Estudiantiles.",
          "Clínicas IMSS – Servicios Estudiantiles",
          "Carga de documentos – Estudiante",
          "Registro de asistencia – Personal responsable de la visita industrial.",
          "Apertura encuesta de satisfacción - Coordinación de Visitas Industriales.",
          "Encuesta de satisfacción – Estudiante",
          "Resultados encuesta de satisfacción - Coordinación de Visitas Industriales.",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "servicios-tecnológicos", 
        titulo: "Servicios Tecnológicos",
        descripcion:"El Departamento de Servicios Tecnológicos y Educación Continua registra los estándares de certificación y los servicios tecnológicos disponibles por periodo escolar, brindan seguimiento a los registros de inscripción y solicitud, administran a las y los solicitantes. Las y los estudiantes, personal de la institución, personas externas y las empresas pueden inscribirse a un servicio, solicitar un estándar o un nuevo servicio, cargan su documentación y dan seguimiento a sus registros. ",
        imagen:"/Datos.png",
        features: [
          "Registro de estándares de certificación – Departamento de Servicios Tecnológicos y Educación Continua",
          "Registro de servicios tecnológicos y educación continua – Departamento de Servicios Tecnológicos y Educación Continua",
          "Seguimiento de registros – Departamento de Servicios Tecnológicos y Educación Continua",
          "Administración de solicitantes –Departamento de Servicios Tecnológicos y Educación Continua",
          "Registro – Estudiante, Personal activo, Persona o Empresa",
          "Seguimiento – Estudiante, Personal activo, Persona o Empresa.",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "carta-responsiva-y-cursos-imms", 
        titulo: "Carta Responsiva y Cursos IMMS",
        descripcion:"Estas herramientas permiten que la Coordinación de Estadías Institucional brinde seguimiento de la carga de carta responsiva y evidencias de cumplimiento de cursos IMMS que debe realizar el estudiante, previo a su proceso de estadía. Si el estudiante no cumple con estos requisitos no se le habilitará la carga de documentación correspondiente a su estadía.",
        imagen:"/Datos.png",
        features: [
          "Registro de eventos",
          "Descarga de formato",
          "Carga de documentos",
          "Aperturas extemporáneas",
          "Seguimiento de documentos",
          "Reportes",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "solicitud-estudiantes-de-estadía", 
        titulo: "Solicitud Estudiantes de Estadía",
        descripcion:"A través de esta herramienta las empresas solicitan estudiantes para que realicen su proceso de estadía en ella, indicando el perfil deseado, número de estudiantes y nombre del proyecto a realizar. La Coordinación de Estadías Institucional consulta y valida las solicitudes correspondientes.",
        imagen:"/Datos.png",
        features: [
          "Eventos de solicitud – Coordinación de Estadías",
          "Registro – Empresario",
          "Solicitud – Empresario",
          "Seguimiento de solicitudes – Coordinación de Estadías",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "expedientes-de-estadías", 
        titulo: "Expedientes de Estadía",
        descripcion:"Permite al Departamento de Servicios Escolares registrar los eventos de estadía y a las Direcciones de Carrera asignar coordinadores y asesores por cada proceso de estadía. El estudiante integra su expediente de terminación de estudios y sube la documentación de estadía, la cual será validada por  las áreas correspondientes.",
        imagen:"/Datos.png",
        features: [
          "Registro de eventos",
          "Letrero de fotografías",
          "Entrega de fotografías",
          "Gestor de evaluaciones",
          "Asignación roles de estadía",
          "Asignación de estudiantes",
          "Asignación y reasignación de asesores de estadía",
          "Expedientes de estadía para Dirección de Carrera, Coordinador Área Académica, Asesor Institucional, Coordinador de Estadía Institucional, Servicios Escolares y Estudiante",
          "Aperturas extemporáneas",
          "Reportes",
          "Descargar de formatos de estadía",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "seguimiento-estadía-técnica-academia", 
        titulo: "Seguimiento Estadía Técnica - Academia",
        descripcion:"El Departamento de Servicios Escolares registra una plantilla de Seguimiento de Estadía Técnica que el Asesor Académico debe de realizar de acuerdo a los eventos de estadía de la generación y nivel educativo correspondiente. El estudiante puede revisar y agregar comentarios, el Coordinador de Estadía del Área Académica evalúa el seguimiento realizado e indica la situación correspondiente.  ",
        imagen:"/Datos.png",
        features: [
          "Catálogos – Departamento de Servicios Escolares",
          "Gestor plantilla - Departamento de Servicios Escolares",
          {
            title: "Seguimiento de estadía técnica para:",
            items: [
              "Asesor académico",
              "Estudiante",
              "Coordinador de Estadía del Área Académica",
              "Dirección de Área Académica",
              "Secretaría Académica",
            ]
          },
          "Reportes",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "seguimiento-estadía-técnica-viculación", 
        titulo: "Seguimiento Estadía Técnica - Viculación",
        descripcion:"El asesor académico de estadía registra el seguimiento de estadía técnica que realice con las empresas a las que estén asignados los estudiantes que tiene a su cargo, el estudiante puede registrar comentarios y validar la información. La Coordinación de Estadías Institucional y Dirección de Extensión y Vinculación darán seguimiento a esta actividad, consultar y revisar los registros por: programa educativo, asesor académico y estudiante",
        imagen:"/Datos.png",
        features: [
          {
            title: "Seguimiento de estadía técnica para",
            items: [
              "Asesor académico",
              "Estudiante",
              "Coordinador de Estadía del Área Académica",
              "Dirección de Área Académica",
              "Secretaría Académica",,
              "Coordinación de Estadías Institucional y Dirección de Extensión y Vinculación"
            ]
          },
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "impresión-de-documentos", 
        titulo: "Impresión de Documentos",
        descripcion:"Por medio de esta herramienta el Departamento de Servicios Escolares puede generar y descargar documentos de terminación de estudios (Acta de Exención de Examen Profesional, Constancia de Servicio Social y Certificado de Estudios) y documentos parciales (Constancia de Estudios, Boleta de Calificaciones, Certificado Parcial de Estudios y Constancia de Terminación de Estudios) según se requiera.",
        imagen:"/Datos.png",
        features: [
          "Terminación de estudios",
          "Documentos parciales",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "liberación-de-no-adeudo", 
        titulo: "Liberación de no Adeudo",
        descripcion:"Este módulo permite obtener un listado de estudiantes que han acreditado su estadía con el objetivo de verificar que estos no tengan algún adeudo con las áreas correspondientes, de ser el caso, dichas áreas podrán acreditar al egresado para que pueda imprimir su carta de no adeudo.",
        imagen:"/Datos.png",
        features: [
          {
            title: "Liberación de carta de no adeudo para",
            items: [
              "Dirección de Carrera",
              "Biblioteca",
              "Departamento de Información y Estadística",
              "Coordinación de Estadías",
              "Seguimiento a Egresados",
              "Coordinación de Estadías Institucional y Dirección de Extensión y Vinculación",
              "Departamento de Recursos Materiales y Servicios Generales",
              "Departamento de Servicios Escolares",
              "Coordinación de Titulación y Dirección de Finanzas.",
            ]
          },
          "Consulta de carta de no adeudo para el estudiante.",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "expediente-de-titulación", 
        titulo: "Expediente de Titulación",
        descripcion:"Permite registrar los eventos de integración de expediente de titulación, el estudiante y/o egresado integrará su expediente mediante la carga de su fotografía, la actualización y validación de sus datos personales, académicos y de contacto. El área encargada de Titulación puede consultar y dar seguimiento a los expedientes registrados, cargar documentos, dar de alta expedientes, registrar fechas de terminación, consultar reportes y descargar la información para subirla en el portal de la DGP – SEP.",
        imagen:"/Datos.png",
        features: [
          "Registro de eventos",
          "Integración de expediente",
          "Expedientes por generación",
          "Expediente por matrícula",
          "Registrar expediente",
          "Fechas terminación",
          "Reportes",
          "Nota: herramienta para descarga del listado en un archivo de excel y las fotografías cargadas en sistema en un archivo .zip.",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "título-electrónico", 
        titulo: "Título Electrónico",
        descripcion:"Permite dar seguimiento al proceso de titulación mediante la carga de los títulos electrónicos emitidos por DGP- SEP por parte de los egresados. El Área de Titulación puede consultar el listado de títulos registrados y cargar títulos de egresados, según se requiera.",
        imagen:"/Datos.png",
        features: [
          "Cargar archivos",
          "Descargar archivos",
          "Cargar título electrónico",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "servicio-social-terapia-física", 
        titulo: "Servicio Social Terapia Física",
        descripcion:"Permite a la Dirección del Área de Salud y al Coordinador de Servicio Social de Terapia Física registrar los ciclos de servicio social y sus eventos, validar fichas y dar seguimiento al servicio social del egresado, así como validar el proceso a la Dirección de Extensión y Vinculación para generar su Constancia de Acreditación de la Prestación de Servicio Social. Permite al egresado realizar su registro de ficha y cargar los archivos que integren su expediente, mismos que serán validada por las áreas correspondientes.",
        imagen:"/Datos.png",
        features: [
          "Administración ciclos",
          "Registro de eventos",
          "Validación fichas de registro",
          "Registro egresado de rezago",
          "Cambiar situación registro",
          "Aperturas extemporáneas",
          " Seguimiento de egresados para Dirección de Salud, Coordinador de Servicio Social, Dirección de Extensión y Vinculación, Egresado.",
          "Reportes",
          "Formatos servicio social",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "gestión-de-bolsa-de-trabajo", 
        titulo: "Gestión de Bolsa de Trabajo",
        descripcion:"A través de esta herramienta los estudiantes próximos a egresar y egresados cargan su Curriculum Vitae, registrarán y actualizarán sus datos personales y medios de comunicación en las fechas previamente establecidas. La Coordinación de Seguimiento de Egresados y Bolsa de Trabajo de la universidad validará los registros y descargará los archivos cargados de manera individual o masiva para que los estudiantes apliquen a las vacantes de trabajo ofertadas que estén disponibles.",
        imagen:"/Datos.png",
        features: [
          "Seguimiento CV: Expedientes y Eventos",
          "Expediente para Seguimiento de egresados y Bolsa de Trabajo",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "evaluaciones-docente", 
        titulo: "Evaluaciones Docente",
        descripcion:"A través de estas herramientas las y los estudiantes realizan cuestionarios con el objetivo de evaluar el desempeño de su tutor de grupo y del personal docente que les imparte clase. Las evaluaciones son aplicadas cada cuatrimestre.",
        imagen:"/Datos.png",
        features: [
          "Evaluación a tutor",
          "Seguimiento de avance de la evaluación a tutor",
          "Evaluación al desempeño docente por materia",
          "Seguimiento de avance de la evaluación al desempeño docente",
          "Reportes",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "cuestionarios-estudiantes", 
        titulo: "Cuestionarios Estudiantes",
        descripcion:"La aplicación de diferentes cuestionarios a estudiantes permite conocer la situación actual de los estudiantes y egresados. Actualmente se aplican cuatro tipos de cuestionarios, uno está enfocado a conocer psicológicamente a los estudiantes de nuevo ingreso y otro a egresados para conocer su situación laboral. Además de dos test que ayudan a conocer el porcentaje aproximado de sus preferencias profesionales y el estilo de aprendizaje de cada uno de ellos. El objetivo es brindar apoyo en caso de ser necesario y también para fines estadísticos.",
        imagen:"/Datos.png",
        features: [
          "Cuestionario psicopedagógico",
          "Consulta de resultados de cuestionario psicopedagógico",
          "Estudio de egresados",
          "Seguimiento de estudio de egresados",
          "Test Vocacional",
          "Seguimiento test vocacional",
          "Test de diagnóstico de estilos de aprendizaje",
          "Seguimiento test de aprendizaje",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "encuestas", 
        titulo: "Encuestas",
        descripcion:"Permite la aplicación de diferentes encuestas para fines estadísticos, medir el grado de satisfacción de estudiantes y/o egresados sobre los servicios que brinda la universidad, así como el proceso de estadía. La cuarta encuesta a empleadores permite a la Coordinación de Seguimiento de Egresados conocer la opinión de los empleadores respecto a los egresados que laboran en sus empresas o negocios.",
        imagen:"/Datos.png",
        features: [
          "Encuesta de satisfacción de egresados",
          "Seguimiento de encuesta de satisfacción de egresados",
          "Encuesta de satisfacción de servicios",
          "Seguimiento de encuesta de satisfacción de servicios",
          "Encuesta de estadía",
          "Seguimiento de encuesta de estadía",
          "Encuesta a empleadores",
          "Seguimiento a encuesta a empleadores",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      }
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
      { id: "eventos-de-registro", 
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
      { id: "gestion-de-usuarios", 
        titulo: "Gestion de Usuarios",
        descripcion:"A través de este submódulo el área encargada de evaluar el Programa Operativo Anual y usuarios administradores del sistema, habilitan o deshabilitan el acceso a los usuarios a los módulos de información por tipo de registro y/o seguimiento, además de consultar una lista de módulos que tiene asignados un usuario en específico. ",
        imagen:"/Datos.png",
        features: [
          "Gestion de usuarios de modulos de registro",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "gestion-de-modulos", 
        titulo: "Gestion de Modulos",
        descripcion:"Este submódulo permite que el área encargada de evaluar el Programa Operativo Anual y los usuarios administradores del sistema, cambian de mes la información registrada en caso de que se haya registrado en el mes incorrecto.",
        imagen:"/Datos.png",
        features: [
          "Gestión de módulos de registro",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "modulos-de-registro", 
        titulo: "modulos de Registro",
        descripcion:"Este submódulo brinda las herramientas para el registro en los módulos de información, se descarga y llena una plantilla en Excel por registro, el archivo se carga a la plataforma para guardar los datos y una vez que se guarda se suben las evidencias correspondiente, posteriormente el registro se puede alinear a una actividad registrada en el Programa Operativo Anual, en caso de que se haya considerado. Se puede consultar información registrada en otros ejercicios fiscales y meses.",
        imagen:"/Datos.png",
        features: [
          "Descargar plantilla",
          "Cargar archivo",
          "3Cargar evidencia",
          "Alineación con POA",
          "Consultar información",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
      { id: "repositorio-de-archivos", 
        titulo: "Repositorio de Archivos",
        descripcion:"Esta herramienta brinda a las áreas de la institución contar con un respaldo de los archivos de Excel que carga en los registros de información, los cuales se encuentran ordenados por ejercicio fiscal, mes y tipo de registro, los cuales pueden descargar en caso de que hayan extraviado o eliminado por error o perdido por problemas en su equipo de cómputo.",
        imagen:"/Datos.png",
        features: [
          "Descargar archivos",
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
