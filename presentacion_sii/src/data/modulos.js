// src/data/modulos.js

const modulos = [
  {
    id: 0,
    nombre: "Sistema Integral de Información",
    background: "linear-gradient(135deg, #21584B 0%, #76B39D 100%)",
    descripcion: "El Sistema Integral de Información (SII) está integrado por módulos que ayudan a controlar y gestionar el funcionamiento de los procesos más relevantes de la universidad, el cual está en constante crecimiento.",
    imagen:`${import.meta.env.BASE_URL}SII(2).jpg`,
    herramientas: []
  },
  {
    id: 1,
    nombre: "Capital Humano",
    background: "#2f7d6b",
    descripcion: "Este módulo permite al Departamento de Personal administrar la plantilla laboral, así como consultar e integrar el currículum vitae del personal de la institución.",
    imagen:`${import.meta.env.BASE_URL}Capital_Humano/Cap-Humano(1).jpg`,
    herramientas: [
      {
        id: "plantilla-personal",
        titulo: "Plantilla Personal",
        descripcion: "Este conjunto de herramientas permite al Departamento de Personal administrar la plantilla laboral de la institución, las áreas, categorías y fotografías del personal. Además, valida incidencias, consulta currículum vitae, beneficiarios y contactos de emergencia registrados previamente por el personal que labora en la institución.",
        
        funciones: [
          "Activo",
          "Altas y bajas",
          "Configuración",
          "Administración de incidencias",
          "Beneficiarios y contactos de emergencia",
          "Reporte de registros"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/plantilla-personal/plantillaPersonal_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/plantilla-personal/plantillaPersonal_2.jpg`
        ]
      },
      {
        id: "perfil-personal",
        titulo: "Perfil del Personal",
        descripcion: "El personal que labora en la institución cuenta con herramientas para consultar la información registrada en su perfil personal, la cual incluye datos personales y académicos, funciones, registro de contactos de emergencia, cambio de contraseña y accesos directos a otras herramientas. Para el personal que es o ha sido docente, se habilita un apartado en el que puede visualizar el historial de carga académica por período escolar.",
        
        funciones: [
          "Ver datos personales",
          "Actualizar contactos de emergencia",
          "Historial académico"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/perfil-personal/perfilPersonal_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/perfil-personal/perfilPersonal_2.jpg`
        ]
      },
      {
        id: "curriculum-vitae",
        titulo: "Currículum Vitae",
        descripcion: "Este submódulo proporciona al personal de la institución las herramientas para integrar, actualizar, generar e imprimir su currículum vitae. Puede subir sus documentos personales y aquellos que comprueben su formación académica, experiencia laboral, actualización profesional y reconocimientos obtenidos; además, en caso de que aplique, desarrollos de software, innovaciones creadas e información relacionada con cuerpos académicos y/o trabajos personales con base en el formato de CONACYT.",
        
        funciones: [
          "Datos personales",
          "Educación",
          "Habilidades",
          "Tecnología",
          "Premios",
          "Producción profesional"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/curriculum-vitae/curriculumVitae_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/curriculum-vitae/curriculumVitae_2.jpg`
        ]
      },
      {
        id: "cuestionario-autodiagnostico",
        titulo: "Cuestionario Autodiagnóstico",
        descripcion: "Esta herramienta permite que el personal responda el cuestionario de autodiagnóstico, cuyo objetivo es recabar información para identificar el estado de vulnerabilidad existente en la comunidad universitaria y establecer acciones responsables para un retorno seguro a las actividades académicas prácticas.",
        
        funciones: [
          "Cuestionario de autodiagnóstico",
          "Seguimiento de cuestionario de autodiagnóstico - trabajador",
          "Seguimiento de cuestionario de autodiagnóstico - estudiante"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/cuestionario-autodiagnostico/cuestionarioAutodiagnostico_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/cuestionario-autodiagnostico/cuestionarioAutodiagnostico_2.jpg`
        ]
      },
      {
        id: "entradas-y-salidas",
        titulo: "Entradas y Salidas",
        descripcion: "Esta herramienta permite el registro de ingreso y salida de los trabajadores por acceso peatonal y/o vehicular. El personal de vigilancia registrará el resultado de la toma de temperatura y los síntomas presentados. También se registrarán las salidas intermedias y las salidas con pase. El Departamento de Personal puede generar y descargar reportes quincenales o por período determinado.",
        
        funciones: [
          "Control de acceso e identificación de síntomas",
          "Consulta de registros de entradas y salidas"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}SinImagen.jpg`,
        ]
      },
      {
        id: "justificacion-incidencias",
        titulo: "Justificación de Incidencias",
        descripcion: "El personal que labora en la institución cuenta con la herramienta de registro de incidencias (inasistencia, retardo, salida anticipada, omisión de registro de entrada o salida) y con la opción de cargar evidencia en caso de contar con incapacidad médica o permiso de cuidados otorgado por ISSSTEP. Además, permite el registro de actividades remotas realizadas mediante home office, en caso de ser requerido. Posteriormente, las incidencias serán validadas por su área superior. El Departamento de Personal genera reportes de incidencias para tomar las acciones pertinentes.",
        
        funciones: [
          "Incidencias",
          "Incapacidad",
          "Cuidados",
          "Actividades remotas",
          "Validación de incidencias (jefe inmediato y Departamento de Personal)",
          "Reportes de incidencias"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/justificacion-incidencias/justificacionIncidencias_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/justificacion-incidencias/justificacionIncidencias_2.jpg`
        ]
      },
      {
        id: "funciones-y-organigramas",
        titulo: "Funciones y Organigramas",
        descripcion: "El Departamento de Personal puede administrar (registrar, editar, eliminar y consultar) las funciones generales y específicas por puesto. Todo el personal que labora en la institución puede consultar sus funciones y la estructura orgánica de la universidad.",
        
        funciones: [
          "Administración de funciones",
          "Consulta de funciones",
          "Organigrama operativo"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/funciones-y-organigramas/funcionesOrganigrama_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/funciones-y-organigramas/funcionesOrganigrama_2.jpg`
        ]
      },
      {
        id: "herramientas-para-directivos",
        titulo: "Herramientas para Directivos",
        descripcion: "Permite a las y los directivos de las áreas consultar información de su personal subordinado, tal como currículum vitae, datos personales, funciones, experiencia docente, historial de registro de incidencias y avance en el registro de currículum vitae.",
        
        funciones: [
          "Perfil de subordinados(as)",
          "Reporte de registros"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/herramientas-para-directivos/herramientasDirectivos_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/herramientas-para-directivos/herramientasDirectivos_2.jpg`
        ]
      },
      {
        id: "evaluaciones-a-personal",
        titulo: "Evaluaciones al Personal",
        descripcion: "A través de estas herramientas se aplican cuestionarios con el objetivo de evaluar el desempeño laboral, las habilidades y el clima laboral del personal administrativo y docente de la institución.",
        
        funciones: [
          "Evaluación y seguimiento del clima laboral",
          "Evaluación y seguimiento del desempeño personal",
          "Evaluación 360°",
          "Evaluación entre pares académicos",
          "Evaluación de conocimiento del código de ética y conducta",
          "Evaluación del desempeño ambiental",
          "Nominación y elección de miembros C.E.P.C.I"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/evaluaciones-a-personal/evaluacionesPersonal_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/evaluaciones-a-personal/evaluacionesPersonal_2.jpg`
        ]
      },
      {
        id: "reportes-personal-activo",
        titulo: "Reportes de Personal Activo",
        descripcion: "A través de esta herramienta se puede consultar y descargar un listado de información concentrado por edad, nivel educativo y antigüedad del personal activo. Los concentrados se generan por categoría oficial (profesor por asignatura, profesores de tiempo completo y personal administrativo), por parámetros de filtro y por sexo (total de mujeres y hombres).",
        
        funciones: [
          "Listado de personal activo",
          "Concentrado por edad",
          "Concentrado por nivel educativo",
          "Concentrado por antigüedad",
          "Descarga masiva de fotografías en un archivo ZIP"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Capital_Humano/reportes-personal-activo/reportePersonalActivo_1.jpg`,
         `${import.meta.env.BASE_URL}Capital_Humano/reportes-personal-activo/reportePersonalActivo_2.jpg`
        ]
      }
    ]
  },
  {
    id: 2,
    nombre: "Documentos para Correspondencia",
    background: "#2f7d6b",
    descripcion: "A través de este módulo, las áreas de la institución y el personal de apoyo registran los documentos expedidos con folio del área de Rectoría, quienes brindarán el seguimiento correspondiente. Los documentos registrados se pueden consultar y descargar en un reporte.",
    imagen:`${import.meta.env.BASE_URL}Documentos_para_Correspondencia//doc-correspondenci-2(2).jpg`,
    herramientas: [
      {
        id: "documentos-correspondencia",
        titulo: "Documentos para Correspondencia",
        descripcion: "Este conjunto de herramientas permite a todas las áreas que integran la universidad registrar los diferentes tipos de documentos expedidos con folio de Rectoría y cargar el acuse correspondiente. Rectoría valida o cancela acuses y captura comentarios en caso de ser requerido. Los documentos registrados se pueden consultar y descargar por período, ejercicio fiscal o área.",
        
        funciones: [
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
         `${import.meta.env.BASE_URL}Documentos_para_Correspondencia/imagen_1.jpg`,
         `${import.meta.env.BASE_URL}Documentos_para_Correspondencia/imagen_2.jpg`,
         `${import.meta.env.BASE_URL}Documentos_para_Correspondencia/imagen_3.jpg`,
        ]
      }
    ]
  },
  {
    id: 3,
    nombre: "Sistema de Gestión Integral",
    background: "#2f7d6b",
    descripcion: "A través de este módulo se registran los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, la administración de normas, así como el levantamiento, atención y seguimiento de acciones. También se registra el diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.",
    imagen:`${import.meta.env.BASE_URL}Sistema_de_Gestion_Integral/SGI(2).jpg`,
    herramientas: [
      {
        id: "sistema-gestion-integral",
        titulo: "Sistema de Gestión Integral",
        descripcion: "Este conjunto de herramientas permite el registro de los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, la administración de normas, así como el levantamiento, atención y seguimiento de acciones. También se registra el diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.",
        
        funciones: [
          "Administración  general",
          "Registro de mejoras",
          "Registro de acciones",
          "Análisis de acciones",
          "Evaluación de acciones",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Sistema_de_Gestion_Integral/imagen_1.jpg`,
         `${import.meta.env.BASE_URL}Sistema_de_Gestion_Integral/imagen_2.jpg`,
         `${import.meta.env.BASE_URL}Sistema_de_Gestion_Integral/imagen_3.jpg`
        ]
      }
    ]
  },
  {
    id: 4,
    nombre: "Control Escolar",
    background: "#2f7d6b",
    descripcion: "Este módulo brinda a las y los estudiantes y a las áreas de la universidad involucradas en su formación académica las herramientas necesarias para el control, consulta y seguimiento de las trayectorias académicas, desde el inicio del proceso de admisión hasta la conclusión de su titulación.",
    imagen:`${import.meta.env.BASE_URL}Control_Escolar/control-escolar-2v2.jpg`,
    herramientas: [
      {
        id: "planes-de-estudio",
        titulo: "Planes de Estudio",
        descripcion: "Este submódulo proporciona las herramientas para que las direcciones de carrera registren los planes de estudio de los programas educativos que pertenecen a su área académica, permitiendo su alineación a los atributos de egreso, indicadores, objetivos educacionales, criterios y niveles de desempeño.",
        
        funciones: [
          "Planes de estudio",
          "Asignaturas",
          "Unidad temática",
          "Competencias",
          "Alineación educativa",
          "Niveles de desempeño"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/planes-de-estudio/planesEstudio_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/planes-de-estudio/planesEstudio_2.jpg`,
        ]
      },
      {
        id: "administracion-de-catalogos",
        titulo: "Administración de Catálogos",
        descripcion: "Este submódulo permite que el departamento de servicios escolares administre (registre, actualice, active/desactive o elimine) opciones de los catálogos, como ciclos y períodos escolares, generaciones, tipos de aspirantes y estudiantes, tipos y causas de baja, categorización de bajas, tipos de beca, datos del proceso de admisión, documentación para procesos escolares, justificaciones de aperturas extemporáneas, y evidencias e instrumentos de evaluación por categoría para la planeación cuatrimestral.",
        
        funciones: [
          "Ciclos y períodos escolares",
          "Generaciones",
          "Tipos de aspirantes y estudiantes",
          "Bajas tipo, causas y categorías",
          "Becas",
          "Datos de admisión",
          "Documentos de procesos",
          "Justificaciones de aperturas extemporáneas",
          "Categorías, evidencias e instrumentos de evaluación"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/administracion-de-catalogos/administracionCatalogos_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/administracion-de-catalogos/administracionCatalogos_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/administracion-de-catalogos/administracionCatalogos_3.jpg`
        ]
      },
      {
        id: "eventos-escolares",
        titulo: "Eventos Escolares",
        descripcion: "Este submódulo proporciona las herramientas para que el departamento de servicios escolares registre los eventos escolares de inicio y fin de un período escolar. Además, puede registrar aperturas extemporáneas por área o personal, según corresponda.",
        
        funciones: [
          "Registro de eventos escolares",
          "Aperturas extemporáneas"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/eventos-escolares/eventosEscolares_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/eventos-escolares/eventosEscolares_2.jpg`
        ]
      },
      {
        id: "gestion-de-grupos",
        titulo: "Gestión de Grupos",
        descripcion: "Este conjunto de herramientas permite que el departamento de servicios escolares genere los grupos por grado, sistema y programa educativo que estarán disponibles durante un período escolar. Posteriormente, se asigna un tutor a cada grupo y un coordinador de tutores del programa educativo, designado por la dirección de carrera. Una vez que finaliza el proceso de inscripción, el director de carrera puede fusionar uno o más grupos para mover estudiantes según se requiera.",
        
        funciones: [
          "Generación de grupos",
          "Asignación de tutores y coordinador",
          "Fusión de grupos"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/gestion-de-grupos/gestionGrupos_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/gestion-de-grupos/gestionGrupos_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/gestion-de-grupos/gestionGrupos_3.jpg`
        ]
      },
      {
        id: "proceso-de-inscripcion",
        titulo: "Proceso de Inscripción",
        descripcion: "Este módulo permite dar seguimiento a las y los aspirantes en su ingreso a la universidad, desde el registro de su ficha de admisión hasta su inscripción. Permite a las y los aspirantes registrar sus datos para obtener su ficha, descargarla y conocer su estatus, así como subir los documentos necesarios para su inscripción o agendar una cita para entregarlos en la universidad. Además, el área encargada del proceso puede validar e inscribir a los aspirantes y consultar la información en tiempo real.",
        
        funciones: [
          "Registro de ficha aspirante",
          "Validación de ficha de admisión",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripción",
          "Reporte de aspirantes/estudiantes",
          "Generación de cita aspirante"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/proceso-de-inscripcion/procesoInscripcion_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/proceso-de-inscripcion/procesoInscripcion_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/proceso-de-inscripcion/procesoInscripcion_3.jpg`,
        ]
      },
      {
        id: "inscripcion-a-ing-o-lic",
        titulo: "Inscripción a Ing. o Lic.",
        descripcion: "Este módulo permite a los egresados de T. S. U. registrar la ficha de inscripción a nivel Ingeniería o Licenciatura. El Departamento de Servicios inscribe a los estudiantes en el grupo correspondiente de su programa educativo. Para quienes provienen de otra UT o de generaciones anteriores, se habilita la carga de calificaciones para generar el historial académico y/o certificado de estudios.",
        
        funciones: [
          "Registro de ficha aspirante",
          "Validación de ficha de admisión",
          "Carga de documentos",
          "Consulta de documentos",
          "Inscripción",
          "Reporte de aspirantes/estudiantes",
          "Generación de cita aspirante",
          "Justificaciones de aperturas extemporáneas"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/inscripcion-a-ing-o-lic/inscripcionIngLic_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/inscripcion-a-ing-o-lic/inscripcionIngLic_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/inscripcion-a-ing-o-lic/inscripcionIngLic_3.jpg`,
        ]
      },
      {
        id: "reinscripcion-autonoma",
        titulo: "Reinscripción Autónoma",
        descripcion: "Automatiza el proceso de reinscripción de estudiantes una vez acreditadas todas sus materias del cuatrimestre anterior. Permite a las y los estudiantes conocer su nuevo grupo, materias y docentes, así como realizar la reinscripción de manera fácil y segura. Asimismo, el departamento de servicios escolares puede reinscribir directamente a quienes no lo hayan hecho en tiempo y forma, consultar en tiempo real los reinscritos y revisar la situación académica de los pendientes para la toma de decisiones.",
        
        funciones: [
          "Reinscripción autónoma",
          "Seguimiento de reinscripción autónoma",
          "Reinscripción"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/reinscripcion-autonoma/reinscripcionAutonoma_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/reinscripcion-autonoma/reinscripcionAutonoma_2.jpg`,
        ]
      },
      {
        id: "reincorporaciones",
        titulo: "Reincorporaciones",
        descripcion: "Permite a quienes provienen de otra universidad o generación incorporarse al cuatrimestre por iniciar. Estas herramientas facilitan al departamento de servicios escolares el proceso de reincorporación y automatizan el registro de datos y calificaciones. Si no se cuenta con el historial académico o corresponde revalidar materias, el departamento o la dirección de carrera pueden registrar la información según corresponda.",
        
        funciones: [
          "Reincorporación",
          "Equivalencias",
          "Registro de calificaciones",
          "Reportes"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/reincorporaciones/reincorporaciones_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/reincorporaciones/reincorporaciones_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/reincorporaciones/reincorporaciones_3.jpg`,
        ]
      },
      {
        id: "credencializacion",
        titulo: "Credencialización",
        descripcion: "Facilita al personal del departamento de servicios escolares generar, imprimir y entregar las credenciales de las y los estudiantes.",
        
        funciones: [
          "Generación de credencial"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/credencializacion/credencializacion_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/credencializacion/credencializacion_2.jpg`,
        ]
      },
      {
        id: "estudiantes-servicio-social",
        titulo: "Estudiantes de Servicio Social",
        descripcion: "A través de este apartado se realiza el registro y la actualización de los datos personales y de contacto de los estudiantes que realizarán su servicio social en la institución. Permite generar una credencial con la que podrán identificarse e ingresar a la universidad.",
        
        funciones: [
          "Registro de estudiantes de servicio social"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/estudiantes-servicio-social/estudiantesServicioSocial_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/estudiantes-servicio-social/estudiantesServicioSocial_2.jpg`,
        ]
      },
      {
        id: "estudiantes-movilidad",
        titulo: "Estudiantes de Movilidad",
        descripcion: "A través de este apartado se realiza el registro y la actualización de los datos personales y de movilidad de los estudiantes procedentes de otra institución, nacional o extranjera. Permite cargar fotografía y firma para generar una credencial con la que podrán identificarse e ingresar a la universidad.",
        
        funciones: [
          "Registro de estudiantes de movilidad"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/estudiantes-movilidad/estudiantesMovilidad_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/estudiantes-movilidad/estudiantesMovilidad_2.jpg`,
        ]
      },
      {
        id: "planeacion-cuatrimestral",
        titulo: "Planeación Cuatrimestral",
        descripcion: "A través de este submódulo, las direcciones de carrera asignarán la carga académica del cuatrimestre al personal docente a su cargo y registrarán evidencias e instrumentos de evaluación por categoría como parte de una planeación sugerida. Posteriormente, el personal docente definirá fecha de inicio, fecha de fin y valor porcentual de cada unidad, podrá aplicar más evidencias e instrumentos y, una vez concluido, imprimirá o generará un documento PDF. Finalmente, la dirección de carrera validará la planeación para habilitar el registro de calificaciones.",
        
        funciones: [
          "Registro de evidencias e instrumentos de evaluación",
          "Asignación de carga académica",
          "Configuración de unidad materia",
          "Asignación de evidencias e instrumentos de evaluación",
          "Validación de planeación cuatrimestral",
          "Imprimir planeación cuatrimestral"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/planeacion-cuatrimestral/planeacionCuatrimestral_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/planeacion-cuatrimestral/planeacionCuatrimestral_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/planeacion-cuatrimestral/planeacionCuatrimestral_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/planeacion-cuatrimestral/planeacionCuatrimestral_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/planeacion-cuatrimestral/planeacionCuatrimestral_5.jpg`,
        ]
      },
      { id: "registro-de-calificaciones", 
        titulo: "Registro de Calificaciones",
        descripcion:"A través de las herramientas que integran el submódulo, el personal docente puede realizar la captura de calificaciones ordinarias, tarea integradora (en caso de que aplique), resultados de nivelación final, solicitar apertura extemporánea de registro de calificaciones, consultar las calificaciones y su avance programático. El docente que sea tutor puede consultar el concentrado de calificaciones de su grupo tutorado y generar el acta final de calificaciones que se entrega al Departamento de Servicios Escolares.",
        
        funciones: [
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
         `${import.meta.env.BASE_URL}Control_Escolar/registro-de-calificaciones/registroCalificaciones_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/registro-de-calificaciones/registroCalificaciones_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/registro-de-calificaciones/registroCalificaciones_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/registro-de-calificaciones/registroCalificaciones_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/registro-de-calificaciones/registroCalificaciones_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/registro-de-calificaciones/registroCalificaciones_6.jpg`,
        ],
      },
      { id: "asesorias-y-tutorias", 
        titulo: "Asesorías y Tutorías",
        descripcion:"Este conjunto de herramientas permite dar un seguimiento a las asesorías y tutorías. En este módulo se registran, consultan y dan seguimiento a las tutorías o asesorías individuales o grupales, así como al plan de acción tutorial. Las y los estudiantes pueden firmar de manera electrónica las tutorías y retroalimentar los acuerdos de las mismas.",
        
        funciones: [
          "Registro de asesorías",
          "Registro de asesorías generales",
          "Registro de plantillas de plan de acción tutorial",
          "Registro de plan de accción tutorial",
          "Validación de plan acción tutorial",
          "Seguimiento de plan acción tutorial",
          "Consulta de plan acción tutorial",
          "Tutorías grupales y detección de casos críticos",
          "Tutoría individual y seguimiento a casos críticos",
          "Seguimiento especialista caso crítico",
          "Firma de tutorías grupales",
          "Consulta de casos críticos",
          "Seguimiento a tutorías y asesorías (concentrados cuatrimestrales, consulta mensual y cuatrimestral)",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/asesorias-y-tutorias/asesoriasTutorias_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/asesorias-y-tutorias/asesoriasTutorias_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/asesorias-y-tutorias/asesoriasTutorias_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/asesorias-y-tutorias/asesoriasTutorias_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/asesorias-y-tutorias/asesoriasTutorias_5.jpg`, 
        ],
      },
      { id: "asistencias-universidad", 
        titulo: "Asistencias Universidad",
        descripcion:"Esta herramienta permite el registro de ingreso y salida de los estudiantes a la universidad a través de la lectura del código de barras de sus credenciales en los equipos de cómputo localizados en el acceso peatonal y vehicular; el personal de vigilancia registra el resultado de la toma de temperatura y síntomas presentados por el estudiante. Las Direcciones de Carrera pueden generar y descargar reportes diarios o semanales por programa educativo y cuatrimestre.",
        
        funciones: [
          "Control de acceso e instrumento de identificación de síntomas",
          "Consulta de asistencias a la universidad",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/asistencias-universidad/asistenciasUniversidad_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/asistencias-universidad/asistenciasUniversidad_2.jpg`,
        ],
      },
      { id: "asistencias-clases", 
        titulo: "Asistencias Clases",
        descripcion:"El personal docente realiza el pase de lista de las sesiones de clase por materia, da seguimiento y tiene la opción de cambiar un registro de asistencia por inasistencia o viceversa. El docente que sea tutor puede consultar el concentrado de asistencias de las materias del grupo tutorado.",
        
        funciones: [
          "Lista de asistencia",
          "Seguimiento pase de lista docente",
          "Concentrado de asistencias",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/asistencias-clases/asistenciasClases_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/asistencias-clases/asistenciasClases_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/asistencias-clases/asistenciasClases_3.jpg`,
        ],
      },
      { id: "bajas", 
        titulo: "Bajas",
        descripcion:"El personal docente tramita las bajas de su grupo tutorado; Dirección de Área Académica validará el registro para que el Departamento de Servicios Escolares realice la validación final que cambiará la situación académica de la o el estudiante. El Departamento de Servicios Escolares puede registrar bajas solicitadas directamente por la o el estudiante. El Área de Psicopedagogía podrá emitir el dictamen correspondiente, una vez que entreviste a la o el estudiante. Las áreas involucradas podrán consultar los reportes de baja por categoría, tipo y causa.",
        
        funciones: [
          "Tramitar baja",
          "Dictamen baja",
          "Validación baja",
          "Registrar bajas",
          "Reporte de bajas",
          "Concentrado de bajas",
          "Eliminar inscripción activa",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/bajas/bajas_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/bajas/bajas_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/bajas/bajas_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/bajas/bajas_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/bajas/bajas_5.jpg`,
        ],
      },
      { id: "analisis-de-logros-de-atributos", 
        titulo: "Análisis de Logros de Atributos",
        descripcion:"Este módulo contiene herramientas que permiten al Personal Docente y Directores de Carrera mantener un mejor control sobre los resultados obtenidos por los estudiantes, mediante el registro de calificaciones, en comparación con las metas determinadas por el plan de estudio. Estas herramientas presentan la información de manera gráfica, para una mayor comprensión, y de igual manera, permiten el registro de acciones que ayuden a obtener un mayor cumplimiento por unidad y por materia.",
        
        funciones: [
          "Consulta",
          "Registro de acciones de mejora",
          "Registro de análisis final de logro",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/analisis-de-logros-de-atributos/analisisLogroAtributos_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/analisis-de-logros-de-atributos/analisisLogroAtributos_2.jpg`,
        ],
      },
      { id: "historial-de-movimientos", 
        titulo: "Historial de Movimientos",
        descripcion:"El Departamento de Servicios Escolares puede consultar el historial de movimientos de un estudiante, en relación con su situación académica, grupo, programa educativo, el concentrado de movimientos de inscripciones, reinscripciones y baja en caso de que aplique.",
        
        funciones: [
          "Historial de movimientos estudiante",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/historial-de-movimientos/historialMovimientos_1.jpg`,
        ],
      },
      { id: "prestamo-de-documentos", 
        titulo: "Préstamo de Documentos",
        descripcion:"A través de esta herramienta, el Departamento de Servicios Escolares puede registrar préstamos de documentación original a los estudiantes, lo que le permite tener un mejor control del archivo que tiene bajo resguardo del estudiante y los préstamos realizados.",
        
        funciones: [
          "Préstamo de documentos",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/prestamo-de-documentos/prestamoDocumentos_1.jpg`,
        ],
      },
      { id: "documentos-oficiales", 
        titulo: "Documentos Oficiales",
        descripcion:"Este submódulo proporciona las herramientas para que el Departamento de Servicios Escolares cargue la documentación oficial del expediente electrónico de inscripción de los y las estudiantes para fines de auditoría de matrícula; los y las estudiantes pueden consultar los documentos que se han registrado.",
        
        funciones: [
          "Registro de documentos oficiales",
          "Consulta de documentos oficiales",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/documentos-oficiales/documentosOficiales_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/documentos-oficiales/documentosOficiales_2.jpg`,
        ],
      },
      { id: "suspencion-de-cuentas", 
        titulo: "Suspensión de Cuentas",
        descripcion:"La herramienta permite que el personal del Departamento de Servicios Escolares suspenda la cuenta de un estudiante para ingresar al sistema, la cual puede reactivar en cualquier momento. El registro requiere indicar el motivo y las observaciones de la suspensión. Por ejemplo: pendiente de entregar un documento, no ha realizado el examen institucional, etc.",
        
        funciones: [
          "Suspensión de cuentas de los estudiantes - Departamento de servicios escolares",
          "Listado de estudiantes con cuenta suspendida - Dirección de área académica y tutor.",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/suspencion-de-cuentas/suspensionCuentas_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/suspencion-de-cuentas/suspensionCuentas_2.jpg`,
        ],
      },
      { id: "cedula-de-identificacion", 
        titulo: "Cédula de Identificación",
        descripcion:"Contiene datos personales y académicos de cada estudiante activo en la institución, que pueden ser consultados y retroalimentados por diferentes áreas, de acuerdo con los eventos que suceden a lo largo de su trayectoria escolar.",
        
        funciones: [
          "Consulta de cédula de identificación (tutor, área de psicopedagogía y departamento de servicios escolares)",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/cedula-de-identificacion/cedulaIdentificacion_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/cedula-de-identificacion/cedulaIdentificacion_2.jpg`,
        ],
      },
      { id: "perfil-del-estudiante", 
        titulo: "Perfil del Estudiante",
        descripcion:"Es un conjunto de herramientas que permite a las y los estudiantes realizar tareas importantes como: consultar sus calificaciones, visualizar y actualizar sus datos personales y cambio de credenciales de acceso. De igual manera, permite a los tutores y al Área de Psicopedagogía poder consultar información a fin de mantener un buen seguimiento de cada estudiante.",
        
        funciones: [
          "Actualizar información",
          "Consulta de calificaciones",
          "Cambio de contraseña"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/perfil-del-estudiante/perfilEstudiante_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/perfil-del-estudiante/perfilEstudiante_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/perfil-del-estudiante/perfilEstudiante_3.jpg`,
        ],
      },
      { id: "seguro-facultativo", 
        titulo: "Seguro Facultativo",
        descripcion:"Permite que el estudiante registre su seguro facultativo y cargue los documentos oficiales del IMSS. El área o personal asignado para el seguimiento puede registrar, consultar y/o validar la información del estudiante. También podrá bloquear el acceso al sistema de los estudiantes que no tengan validado su registro.",
        
        funciones: [
          "Registro y consulta de seguro facultativo",
          "Validación, consulta y descarga de registros de seguros facultativos",
          "Consulta y descarga de seguro facultativo",
          "Bloqueo de cuentas por seguro facultativo sin validar"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/seguro-facultativo/seguroFacultativo_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/seguro-facultativo/seguroFacultativo_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/seguro-facultativo/seguroFacultativo_3.jpg`,
        ],
      },
      { id: "expediente-clinico", 
        titulo: "Expediente Clínico",
        descripcion:"A través de esta herramienta se crea el expediente clínico de los estudiantes y del personal de la universidad, así como el registro de antecedentes heredo familiares, signos vitales y consultas médicas a las que acuda. Enfermería puede consultar y descargar un concentrado de expedientes registrados, así como generar el expediente individual en un archivo PDF.",
        
        funciones: [
          "Expediente de estudiantes",
          "Expediente de trabajadores",
          "Reportes",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-clinico/expedienteClinico_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-clinico/expedienteClinico_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-clinico/expedienteClinico_3.jpg`,
        ],
      },
       { id: "reportes-academicos", 
        titulo: "Reportes Académicos",
        descripcion:"Este submódulo permite que las Direcciones de Carrera den seguimiento en tiempo real a los eventos escolares de planeación docente y consultar estudiantes con situación irregular; así mismo, los Departamentos de Servicios Escolares e Información y Estadística pueden consultar y descargar reportes de matrícula, aprovechamiento escolar, reprobación y deserción.",
        
        funciones: [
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
         `${import.meta.env.BASE_URL}Control_Escolar/reportes-academicos/reportesAcademicos_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/reportes-academicos/reportesAcademicos_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/reportes-academicos/reportesAcademicos_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/reportes-academicos/reportesAcademicos_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/reportes-academicos/reportesAcademicos_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/reportes-academicos/reportesAcademicos_6.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/reportes-academicos/reportesAcademicos_7.jpg`,
        ],
      },
       { id: "servicios-bibliotecarios", 
        titulo: "Servicios Bibliotecarios",
        descripcion:"La herramienta permite la administración del material bibliográfico y equipos portátiles disponibles en la biblioteca. Se registran los accesos de los estudiantes a las instalaciones de manera individual o grupal a través de la lectura del código de barras de su credencial estudiantil; también se gestionan los préstamos de equipos.",
        
        funciones: [
          "Gestión de acceso (usuarios)",
          "Registro de revistas, tesinas y libros",
          "Registro de equipos portátiles",
          "Préstamo de equipos",
          "Gestión de accesos a biblioteca",
          "Acceso a biblioteca",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-bibliotecarios/serviciosBibliotecarios_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-bibliotecarios/serviciosBibliotecarios_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-bibliotecarios/serviciosBibliotecarios_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-bibliotecarios/serviciosBibliotecarios_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-bibliotecarios/serviciosBibliotecarios_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-bibliotecarios/serviciosBibliotecarios_6.jpg`,
        ],
      },
      { id: "acceso-a-laboratotios", 
        titulo: "Acceso a Laboratorios",
        descripcion:"La herramienta permite crear bitácoras de acceso de los estudiantes a los laboratorios de la institución: para uso común o impartición de clases, se registra la entrada y salida, y se asigna al estudiante de manera automática el equipo de cómputo consecutivo que se encuentre disponible. El área encargada del laboratorio puede gestionar los laboratorios: personal laboratorista responsable, situación de los equipos de cómputo, traspasos, etc. Se pueden consultar las bitácoras registradas por día, semana o mes.",
        
        funciones: [
          "Acceso a laboratorios",
          "Consultar bitácoras",
          "Gestión de laboratorios",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/acceso-a-laboratotios/accesoLaboratorios_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/acceso-a-laboratotios/accesoLaboratorios_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/acceso-a-laboratotios/accesoLaboratorios_3.jpg`,
        ],
      },
      { id: "becas-institucionales", 
        titulo: "Becas Institucionales",
        descripcion:"El Departamento de Servicios Estudiantiles registra las convocatorias institucionales, la y el estudiante podrá solicitar la beca institucional siempre y cuando cumpla con los requisitos indicados (promedio mínimo, reinscripción y/o no tener nivelaciones finales). El Departamento de Servicios Escolares podrá seleccionar a las y los estudiantes que aplicarán para la beca académica. Las áreas correspondientes tienen las herramientas para dar seguimiento, visto bueno, validación, generación de los formatos y/o oficio de exención de pago.",
        
        funciones: [
          "Registro de convocatorias - Servicios estudiantiles",
          "Solicitud de beca – Estudiante",
          "Seleccionar estudiantes becas académicas – Servicios escolares",
          "Seguimiento de solicitudes - Área o personal asignado para dar visto bueno.",
          "Seguimiento de solicitudes – Servicios estudiantiles",
          "Baja asignación de beca – Servicios estudiantiles",
          "Reportes - Servicios estudiantiles.",
          "Exportar a módulo de registro - Servicios estudiantiles"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_6.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_7.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_8.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/becas-institucionales/becasInstitucionales_9.jpg`,
        ],
      },
      { id: "actividades-de-cede", 
        titulo: "Actividades de CEDE",
        descripcion:"El Centro de Emprendimiento y Desarrollo Empresarial registra las actividades que realizará por periodo escolar; las y los estudiantes pueden inscribirse a las actividades que les interesen. Se gestionan a las y los Coordinadores de CEDE de las Áreas Académicas quienes en conjunto con el Coordinador de CEDE de la universidad validan las inscripciones y registran asistencias.",
        
        funciones: [
          "Actividades de formación integral – Responsable del centro de emprendimiento y desarrollo empresarial",
          "Coordinadores de área – Responsable del centro de emprendimiento y desarrollo empresarial",
          "Actividades de formación integral – Coordinadores de emprendimiento de las áreas académicas",
          "Actividades de formación ntegral – Estudiante",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/actividades-de-cede/actividadesCEDE_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/actividades-de-cede/actividadesCEDE_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/actividades-de-cede/actividadesCEDE_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/actividades-de-cede/actividadesCEDE_4.jpg`,
        ],
      },
      { id: "visitas-indrustiales", 
        titulo: "Visitas Industriales",
        descripcion:"A través de esta herramienta, la Coordinación de Visitas Industriales registra las visitas programadas; el Área Académica complementa, indica el personal docente responsable y grupos que asistirán. El estudiante carga la carta responsiva y los documentos solicitados, los cuales son validados por la Coordinación. Posteriormente, para los estudiantes que asistieron a la visita industrial, se les habilita la encuesta de satisfacción correspondiente.",
        
        funciones: [
          "Coordinadores de visitas industriales - Coordinación de visitas industriales",
          "Registro de visitas - Coordinación de visitas industriales, coordinador y dirección de área Académica, aervicios estudiantiles.",
          "Clínicas IMSS – Servicios estudiantiles",
          "Carga de documentos – Estudiante",
          "Registro de asistencia – Personal responsable de la visita industrial.",
          "Apertura encuesta de satisfacción - Coordinación de visitas industriales.",
          "Encuesta de satisfacción – Estudiante",
          "Resultados encuesta de satisfacción - Coordinación de visitas industriales.",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}SinImagen.jpg`, 
        ],
      },
      { id: "servicios-tecnologicos", 
        titulo: "Servicios Tecnológicos",
        descripcion:"El Departamento de Servicios Tecnológicos y Educación Continua registra los estándares de certificación y los servicios tecnológicos disponibles por periodo escolar, brinda seguimiento a los registros de inscripción y solicitud, y administra a las y los solicitantes. Las y los estudiantes, personal de la institución, personas externas y las empresas pueden inscribirse a un servicio, solicitar un estándar o un nuevo servicio, cargar su documentación y dar seguimiento a sus registros.",
        
        funciones: [
          "Registro de estándares de certificación – Departamento de servicios tecnológicos y educación continua",
          "Registro de servicios tecnológicos y educación continua – Departamento de servicios tecnológicos y educación continua",
          "Seguimiento de registros – Departamento de servicios tecnológicos y educación continua",
          "Administración de solicitantes – Departamento de servicios tecnológicos y educación continua",
          "Registro – Estudiante, personal activo, persona o empresa",
          "Seguimiento – Estudiante, personal activo, persona o empresa.",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-tecnologicos/serviciosTecnologicos_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-tecnologicos/serviciosTecnologicos_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-tecnologicos/serviciosTecnologicos_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-tecnologicos/serviciosTecnologicos_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicios-tecnologicos/serviciosTecnologicos_5.jpg`,
        ],
      },
      { id: "carta-responsiva-y-cursos-imms", 
        titulo: "Carta Responsiva y Cursos IMMS",
        descripcion:"Estas herramientas permiten que la Coordinación de Estadías Institucional brinde seguimiento de la carga de carta responsiva y evidencias de cumplimiento de cursos IMMS que debe realizar el estudiante, previo a su proceso de estadía. Si el estudiante no cumple con estos requisitos, no se le habilitará la carga de documentación correspondiente a su estadía.",
        
        funciones: [
          "Registro de eventos",
          "Descarga de formato",
          "Carga de documentos",
          "Aperturas extemporáneas",
          "Seguimiento de documentos",
          "Reportes",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/carta-responsiva-y-cursos-imms/cartaResponsiva_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/carta-responsiva-y-cursos-imms/cartaResponsiva_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/carta-responsiva-y-cursos-imms/cartaResponsiva_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/carta-responsiva-y-cursos-imms/cartaResponsiva_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/carta-responsiva-y-cursos-imms/cartaResponsiva_5.jpg`,
        ],
      },
      { id: "solicitud-estudiantes-de-estadia", 
        titulo: "Solicitud Estudiantes de Estadía",
        descripcion:"A través de esta herramienta, las empresas solicitan estudiantes para que realicen su proceso de estadía en ella, indicando el perfil deseado, número de estudiantes y nombre del proyecto a realizar. La Coordinación de Estadías Institucional consulta y valida las solicitudes correspondientes.",
        
        funciones: [
          "Eventos de solicitud – Coordinación de estadías",
          "Registro – Empresario",
          "Solicitud – Empresario",
          "Seguimiento de solicitudes – Coordinación de estadías",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/solicitud-estudiantes-de-estadia/solicitudEstudiantesEstadia_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/solicitud-estudiantes-de-estadia/solicitudEstudiantesEstadia_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/solicitud-estudiantes-de-estadia/solicitudEstudiantesEstadia_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/solicitud-estudiantes-de-estadia/solicitudEstudiantesEstadia_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/solicitud-estudiantes-de-estadia/solicitudEstudiantesEstadia_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/solicitud-estudiantes-de-estadia/solicitudEstudiantesEstadia_6.jpg`,
        ],
      },
      { id: "expedientes-de-estadias", 
        titulo: "Expedientes de Estadía",
        descripcion:"Permite al Departamento de Servicios Escolares registrar los eventos de estadía y a las Direcciones de Carrera asignar coordinadores y asesores por cada proceso de estadía. El estudiante integra su expediente de terminación de estudios y sube la documentación de estadía, la cual será validada por las áreas correspondientes.",
        
        funciones: [
          "Registro de eventos",
          "Letrero de fotografías",
          "Entrega de fotografías",
          "Gestor de evaluaciones",
          "Asignación roles de estadía",
          "Asignación de estudiantes",
          "Asignación y reasignación de asesores de estadía",
          "Expedientes de estadía para dirección de carrera, coordinador área académica, asesor institucional, coordinador de estadía institucional, servicios escolares y estudiante",
          "Aperturas extemporáneas",
          "Reportes",
          "Descarga de formatos de estadía",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_6.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_7.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_8.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_9.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expedientes-de-estadias/expedientesEstadia_10.jpg`,
        ],
      },
      { id: "seguimiento-estadia-tecnica-academia", 
        titulo: "Seguimiento Estadía Técnica - Academia",
        descripcion:"El Departamento de Servicios Escolares registra una plantilla de Seguimiento de Estadía Técnica que el Asesor Académico debe de realizar de acuerdo a los eventos de estadía de la generación y nivel educativo correspondiente. El estudiante puede revisar y agregar comentarios; el Coordinador de Estadía del Área Académica evalúa el seguimiento realizado e indica la situación correspondiente.",

        funciones: [
          "Catálogos – Departamento de servicios escolares",
          "Gestor plantilla - Departamento de servicios escolares",
          {
            title: "Seguimiento de estadía técnica para",
            items: [
              "Asesor académico",
              "Estudiante",
              "Coordinador de estadía del área académica",
              "Dirección de área académica",
              "Secretaría académica",
            ]
          },
          "Reportes",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-academia/seguimientoEstTecAcademica_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-academia/seguimientoEstTecAcademica_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-academia/seguimientoEstTecAcademica_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-academia/seguimientoEstTecAcademica_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-academia/seguimientoEstTecAcademica_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-academia/seguimientoEstTecAcademica_6.jpg`,
        ],
      },
      { id: "seguimiento-estadia-tecnica-vinculacion", 
        titulo: "Seguimiento Estadía Técnica - Vinculación",
        descripcion:"El asesor académico de estadía registra el seguimiento de estadía técnica que realice con las empresas a las que estén asignados los estudiantes que tiene a su cargo; el estudiante puede registrar comentarios y validar la información. La Coordinación de Estadías Institucional y la Dirección de Extensión y Vinculación darán seguimiento a esta actividad, consultar y revisar los registros por programa educativo, asesor académico y estudiante.",
        
        funciones: [
          {
            title: "Seguimiento de estadía técnica para",
            items: [
              "Asesor académico",
              "Estudiante",
              "Coordinador de estadía del área académica",
              "Dirección de área académica",
              "Secretaría académica",,
              "Coordinación de estadías institucional y dirección de extensión y vinculación"
            ]
          },
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-vinculacion/seguimientoEstTecVinc_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-vinculacion/seguimientoEstTecVinc_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/seguimiento-estadia-tecnica-vinculacion/seguimientoEstTecVinc_3.jpg`,
        ],
      },
      { id: "impresion-de-documentos", 
        titulo: "Impresión de Documentos",
        descripcion:"Por medio de esta herramienta, el Departamento de Servicios Escolares puede generar y descargar documentos de terminación de estudios (Acta de Exención de Examen Profesional, Constancia de Servicio Social y Certificado de Estudios) y documentos parciales (Constancia de Estudios, Boleta de Calificaciones, Certificado Parcial de Estudios y Constancia de Terminación de Estudios) según se requiera.",
        
        funciones: [
          "Terminación de estudios",
          "Documentos parciales",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/impresion-de-documentos/impresionDocumentos_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/impresion-de-documentos/impresionDocumentos_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/impresion-de-documentos/impresionDocumentos_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/impresion-de-documentos/impresionDocumentos_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/impresion-de-documentos/impresionDocumentos_5.jpg`, 
        ],
      },
      { id: "liberacion-de-no-adeudo", 
        titulo: "Liberación de no Adeudo",
        descripcion:"Este módulo permite obtener un listado de estudiantes que han acreditado su estadía con el objetivo de verificar que estos no tengan algún adeudo con las áreas correspondientes; de ser el caso, dichas áreas podrán acreditar al egresado para que pueda imprimir su carta de no adeudo.",
        
        funciones: [
          {
            title: "Liberación de carta de no adeudo para",
            items: [
              "Dirección de carrera",
              "Biblioteca",
              "Departamento de información y estadística",
              "Coordinación de estadías",
              "Seguimiento a egresados",
              "Coordinación de estadías institucional y dirección de extensión y vinculación",
              "Departamento de recursos materiales y servicios generales",
              "Departamento de servicios escolares",
              "Coordinación de titulación y dirección de finanzas.",
            ]
          },
          "Consulta de carta de no adeudo para el estudiante.",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/liberacion-de-no-adeudo/liberacionNoAdeudo_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/liberacion-de-no-adeudo/liberacionNoAdeudo_2.jpg`,
        ],
      },
      { id: "expediente-de-titulacion", 
        titulo: "Expediente de Titulación",
        descripcion:"Permite registrar los eventos de integración de expediente de titulación; el estudiante y/o egresado integrará su expediente mediante la carga de su fotografía, la actualización y validación de sus datos personales, académicos y de contacto. El área encargada de Titulación puede consultar y dar seguimiento a los expedientes registrados, cargar documentos, dar de alta expedientes, registrar fechas de terminación, consultar reportes y descargar la información para subirla en el portal de la DGP – SEP.",
        
        funciones: [
          "Registro de eventos",
          "Integración de expediente",
          "Expedientes por generación",
          "Expediente por matrícula",
          "Registrar expediente",
          "Fechas de terminación",
          "Reportes",
          "Nota: herramienta para descarga del listado en un archivo de excel y las fotografías cargadas en el sistema en un archivo .zip.",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-de-titulacion/expedienteTitulacion_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-de-titulacion/expedienteTitulacion_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-de-titulacion/expedienteTitulacion_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-de-titulacion/expedienteTitulacion_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-de-titulacion/expedienteTitulacion_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/expediente-de-titulacion/expedienteTitulacion_6.jpg`,
        ],
      },
      { id: "titulo-electronico", 
        titulo: "Título Electrónico",
        descripcion:"Permite dar seguimiento al proceso de titulación mediante la carga de los títulos electrónicos emitidos por DGP- SEP por parte de los egresados. El Área de Titulación puede consultar el listado de títulos registrados y cargar títulos de egresados, según se requiera.",
        
        funciones: [
          "Cargar archivos",
          "Descargar archivos",
          "Cargar título electrónico",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/titulo-electronico/tituloElectronico_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/titulo-electronico/tituloElectronico_2.jpg`,
        ],
      },
      { id: "servicio-social-terapia-fisica", 
        titulo: "Servicio Social Terapia Física",
        descripcion:"Permite a la Dirección del Área de Salud y al Coordinador de Servicio Social de Terapia Física registrar los ciclos de servicio social y sus eventos, validar fichas y dar seguimiento al servicio social del egresado, así como validar el proceso a la Dirección de Extensión y Vinculación para generar su Constancia de Acreditación de la Prestación de Servicio Social. Permite al egresado realizar su registro de ficha y cargar los archivos que integren su expediente, mismos que serán validados por las áreas correspondientes.",
        
        funciones: [
          "Administración ciclos",
          "Registro de eventos",
          "Validación fechas de registro",
          "Registro egresado de rezago",
          "Cambiar situación registro",
          "Aperturas extemporáneas",
          " Seguimiento de egresados para dirección de salud, coordinador de servicio social, dirección de extensión y vinculación, egresado.",
          "Reportes",
          "Formatos servicio social",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_5.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_6.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_7.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_8.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/servicio-social-terapia-fisica/servicioSocialTerapiaFisica_9.jpg`,
        ],
      },
      { id: "gestion-de-bolsa-de-trabajo", 
        titulo: "Gestión de Bolsa de Trabajo",
        descripcion:"A través de esta herramienta, los estudiantes próximos a egresar y egresados cargan su Curriculum Vitae, registrarán y actualizarán sus datos personales y medios de comunicación en las fechas previamente establecidas. La Coordinación de Seguimiento de Egresados y Bolsa de Trabajo de la universidad validará los registros y descargará los archivos cargados de manera individual o masiva para que los estudiantes apliquen a las vacantes de trabajo ofertadas que estén disponibles.",
        
        funciones: [
          "Seguimiento CV: Expedientes y eventos",
          "Expediente para seguimiento de egresados y bolsa de trabajo",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/gestion-de-bolsa-de-trabajo/gestionBolsaTrabajo_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/gestion-de-bolsa-de-trabajo/gestionBolsaTrabajo_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/gestion-de-bolsa-de-trabajo/gestionBolsaTrabajo_3.jpg`,
        ],
      },
      { id: "evaluaciones-docente", 
        titulo: "Evaluaciones Docente",
        descripcion:"A través de estas herramientas, las y los estudiantes realizan cuestionarios con el objetivo de evaluar el desempeño de su tutor de grupo y del personal docente que les imparte clase. Las evaluaciones son aplicadas cada cuatrimestre.",
        
        funciones: [
          "Evaluación a tutor",
          "Seguimiento de avance de la evaluación a tutor",
          "Evaluación al desempeño docente por materia",
          "Seguimiento de avance de la evaluación al desempeño docente",
          "Reportes",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/evaluaciones-docente/evaluacionDocente_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/evaluaciones-docente/evaluacionDocente_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/evaluaciones-docente/evaluacionDocente_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/evaluaciones-docente/evaluacionDocente_4.jpg`,
        ],
      },
      { id: "cuestionarios-estudiantes", 
        titulo: "Cuestionarios Estudiantes",
        descripcion:"La aplicación de diferentes cuestionarios a estudiantes permite conocer la situación actual de los estudiantes y egresados. Actualmente, se aplican cuatro tipos de cuestionarios, uno está enfocado a conocer psicológicamente a los estudiantes de nuevo ingreso y otro a egresados para conocer su situación laboral. Además de dos test que ayudan a conocer el porcentaje aproximado de sus preferencias profesionales y el estilo de aprendizaje de cada uno de ellos. El objetivo es brindar apoyo en caso de ser necesario y también para fines estadísticos.",
        
        funciones: [
          "Cuestionario psicopedagógico",
          "Consulta de resultados de cuestionario psicopedagógico",
          "Estudio de egresados",
          "Seguimiento de estudio de egresados",
          "Test vocacional",
          "Seguimiento test vocacional",
          "Test de diagnóstico de estilos de aprendizaje",
          "Seguimiento test de aprendizaje",
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_Escolar/cuestionarios-estudiantes/cuestionariosEstudiantes_1.jpg`, 
         `${import.meta.env.BASE_URL}Control_Escolar/cuestionarios-estudiantes/cuestionariosEstudiantes_2.jpg`,
        ],
      },
      { id: "encuestas", 
        titulo: "Encuestas",
        descripcion:"Permite la aplicación de diferentes encuestas para fines estadísticos, medir el grado de satisfacción de estudiantes y/o egresados sobre los servicios que brinda la universidad, así como el proceso de estadía. La cuarta encuesta a empleadores permite a la Coordinación de Seguimiento de Egresados conocer la opinión de los empleadores respecto a los egresados que laboran en sus empresas o negocios.",
        
        funciones: [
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
         `${import.meta.env.BASE_URL}Control_Escolar/encuestas/encuestas_1.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/encuestas/encuestas_2.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/encuestas/encuestas_3.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/encuestas/encuestas_4.jpg`,
         `${import.meta.env.BASE_URL}Control_Escolar/encuestas/encuestas_5.jpg`,
        ],
      }
    ]
  },
  {
    id: 5,
    nombre: "Programa Anual de Trabajo",
    background: "#2f7d6b",
    descripcion: "A través de este módulo, las áreas de la institución registran y evalúan el programa anual de trabajo que aplicarán durante el ejercicio fiscal, especificando las actividades y los recursos que emplearán para su cumplimiento. Proporciona a las áreas involucradas en el proceso las herramientas para dar seguimiento y validar, además de consultar el avance de cumplimiento de actividades institucionales y por área.",
    imagen:`${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/PAT.jpg`,
    herramientas: [
      {
        id: "pat-areas",
        titulo: "PAT Áreas",
        descripcion: "Este submódulo brinda las herramientas para que cada área de la institución calendarice y registre las actividades que realizará durante el ejercicio fiscal, asigne y justifique los recursos que empleará para la ejecución de cada una de ellas. Durante el ejercicio fiscal, evaluará las actividades que registró y subirá evidencias que demuestren su realización. También podrá consultar los programas de trabajo de otros ejercicios fiscales y el avance del cumplimiento de actividades institucionales y del área.",
        
        funciones: [
          "Registro",
          "Recurso",
          "Justificación",
          "Evaluación",
          "Consulta",
          "CMI áreas",
          "CMI institucional",
          "Estatus"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-areas/patAreas_1.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-areas/patAreas_2.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-areas/patAreas_3.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-areas/patAreas_4.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-areas/patAreas_5.jpg`,
        ]
      },
      {
        id: "pat-administrador",
        titulo: "PAT Administrador",
        descripcion: "A través de estas herramientas, la Dirección de Planeación y Evaluación valida el programa anual de trabajo de cada área. Durante el ejercicio fiscal, consulta las evidencias y la evaluación de cada actividad, asigna a los responsables del proceso por área y registra el calendario de evaluación. La Subdirección de Recursos Financieros asigna, valida y aplica cambios al presupuesto, además de consultar informes y la justificación de los recursos utilizados.",
        
        funciones: [
          "Validación programación",
          "Validación finanzas",
          "Evaluación",
          "Reportes",
          "CMI administrador",
          "Administrador DPYE",
          "Administrador SREFI"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_1.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_2.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_3.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_4.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_5.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_6.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_7.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_8.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_9.jpg`,
         `${import.meta.env.BASE_URL}Programa_Anual_de_Trabajo/pat-administrador/patAdministrador_10.jpg`,     
        ]
      }
    ]
  },
  {
    id: 6,
    nombre: "Módulos de Registro",
    background: "#2f7d6b",
    descripcion: "A través de este módulo se realiza el registro mensual de información de forma masiva de 45 diferentes tipos de formatos, utilizando una plantilla diseñada en Excel que cuenta con las validaciones pertinentes para disminuir la mayor cantidad de errores posibles en la captura. Los registros están relacionados con las actividades del Programa Operativo Anual. Además, brinda las herramientas para gestionar los módulos habilitados para las áreas y/o usuarios, y para cambiar de mes el registro en caso de ser requerido.",
    imagen:`${import.meta.env.BASE_URL}Modulos_de_Registro/mod-registro4.jpg`,
    herramientas: [
      {
        id: "eventos-de-registro",
        titulo: "Eventos de Registro",
        descripcion: "Esta herramienta permite que el área encargada de evaluar el Programa Anual de Trabajo administre los eventos de registro en los módulos de información. Puede dar de alta los eventos de cada ejercicio fiscal y actualizar las fechas de inicio y/o fin según se requiera.",
        
        funciones: [
          "Administración de eventos de registro"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Modulos_de_Registro/eventos-de-registro/eventosRegistro_1.jpg`,
         `${import.meta.env.BASE_URL}Modulos_de_Registro/eventos-de-registro/eventosRegistro_2.jpg`,
        ]
      },
      {
        id: "gestion-de-usuarios",
        titulo: "Gestión de Usuarios",
        descripcion: "A través de este submódulo, el área encargada de evaluar el Programa Operativo Anual y los usuarios administradores del sistema habilitan o deshabilitan el acceso de los usuarios a los módulos de información por tipo de registro y/o seguimiento. Además, pueden consultar la lista de módulos asignados a un usuario en específico.",
        
        funciones: [
          "Gestión de usuarios de módulos de registro"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Modulos_de_Registro/gestion-de-usuarios/gestionUsuarios.jpg`,
        ]
      },
      {
        id: "gestion-de-modulos",
        titulo: "Gestión de Módulos",
        descripcion: "Este submódulo permite que el área encargada de evaluar el Programa Operativo Anual y los usuarios administradores del sistema cambien de mes la información registrada en caso de haberse capturado en el mes incorrecto.",
        
        funciones: [
          "Gestión de módulos de registro"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Modulos_de_Registro/gestion-de-modulos/gestionModulos.jpg`,
        ]
      },
      {
        id: "modulos-de-registro",
        titulo: "Módulos de Registro",
        descripcion: "Este submódulo brinda las herramientas para el registro en los módulos de información: se descarga y llena una plantilla en Excel por registro, se carga el archivo a la plataforma para guardar los datos y, una vez guardados, se suben las evidencias correspondientes. Posteriormente, el registro se puede alinear a una actividad del Programa Operativo Anual, si así se desea. También es posible consultar información registrada en otros ejercicios fiscales y meses.",
        
        funciones: [
          "Descargar plantilla",
          "Cargar archivo",
          "Cargar evidencia",
          "Alineación con POA",
          "Consultar información"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Modulos_de_Registro/modulos-de-registro/modulosRegistro_1.jpg`,
         `${import.meta.env.BASE_URL}Modulos_de_Registro/modulos-de-registro/modulosRegistro_2.jpg`,
         `${import.meta.env.BASE_URL}Modulos_de_Registro/modulos-de-registro/modulosRegistro_3.jpg`,
         `${import.meta.env.BASE_URL}Modulos_de_Registro/modulos-de-registro/modulosRegistro_4.jpg`,
         `${import.meta.env.BASE_URL}Modulos_de_Registro/modulos-de-registro/modulosRegistro_5.jpg`,
         `${import.meta.env.BASE_URL}Modulos_de_Registro/modulos-de-registro/modulosRegistro_6.jpg`,
        ]
      },
      {
        id: "repositorio-de-archivos",
        titulo: "Repositorio de Archivos",
        descripcion: "Esta herramienta brinda a las áreas de la institución un respaldo de los archivos de Excel que cargan en los registros de información, los cuales están ordenados por ejercicio fiscal, mes y tipo de registro. Pueden descargar estos archivos en caso de extravío, eliminación accidental o fallos en su equipo de cómputo.",
        
        funciones: [
          "Descargar archivos"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Modulos_de_Registro/repositorio-de-archivos/repositorioArchivos.jpg`,
        ]
      }
    ]
  },
  {
    id: 7,
    nombre: "Tramites de Finanzas",
    background: "#2f7d6b",
    descripcion: "A través de este módulo, el personal de la institución registra de manera electrónica los trámites de pago de viáticos, lo que optimiza el proceso de revisión y autorización al realizar el llenado de los formatos requeridos.",
    imagen:`${import.meta.env.BASE_URL}Tramites_de_Finanzas/finanzas2.jpg`,
    herramientas: [
      {
        id: "tramites-de-finanzas",
        titulo: "Tramites de Finanzas",
        descripcion: "Este conjunto de herramientas permite el registro de trámites referentes a comisiones institucionales, así como la carga de evidencias que sustenten el desarrollo y aplicación de recursos. Los responsables de área y el Departamento de Programación y Contabilidad validarán los trámites, consultarán evidencias y registrarán los comentarios pertinentes.",
        
        funciones: [
          "Registro de trámites",
          "Validación de trámite",
          "Validación área presupuestaria",
          "Validación área de fiscalización y pagos"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Tramites_de_Finanzas/tramitesFinanzas_1.jpg`,
         `${import.meta.env.BASE_URL}Tramites_de_Finanzas/tramitesFinanzas_2.jpg`,
         `${import.meta.env.BASE_URL}Tramites_de_Finanzas/tramitesFinanzas_3.jpg`,
         `${import.meta.env.BASE_URL}Tramites_de_Finanzas/tramitesFinanzas_4.jpg`,
         `${import.meta.env.BASE_URL}Tramites_de_Finanzas/tramitesFinanzas_5.jpg`,
         `${import.meta.env.BASE_URL}Tramites_de_Finanzas/tramitesFinanzas_6.jpg`,
         `${import.meta.env.BASE_URL}Tramites_de_Finanzas/tramitesFinanzas_7.jpg`,
        ]
      }
    ]
  },
  {
    id: 8,
    nombre: "Sistema para Control de Ingresos Propios",
    background: "#2f7d6b",
    descripcion: "El sistema permite que el personal designado de ingresos propios registre y controle los pagos realizados por las y los estudiantes de la universidad.",
    imagen:`${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/finanzas3.jpg`,
    herramientas: [
      {
        id: "control-ingresos-propios",
        titulo: "Control Ingresos Propios",
        descripcion: "Esta herramienta permite la administración de conceptos de pago, el registro y la consulta de los pagos de los estudiantes y del personal externo que corresponden a ingresos propios de la universidad. Se generan y descargan reportes por tipo y categoría.",
        
        funciones: [
          "Registro de pagos de estudiantes",
          "Registro de pagos de aspirantes",
          "Registro de pagos de trabajadores y externos",
          "Registro de pagos referenciados",
          "Consulta de pagos registrados",
          "Administración de conceptos",
          "Reportes"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/controlngresosPropios_1.jpg`,
         `${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/controlngresosPropios_2.jpg`,
         `${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/controlngresosPropios_3.jpg`,
         `${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/controlngresosPropios_4.jpg`,
         `${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/controlngresosPropios_5.jpg`,
         `${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/controlngresosPropios_6.jpg`,
         `${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/controlngresosPropios_7.jpg`,
         `${import.meta.env.BASE_URL}Sistema_para_Control_de_Ingresos_Propios/controlngresosPropios_8.jpg`,
        ]
      }
    ]
  },
  {
    id: 9,
    nombre: "Prontuario Institucional",
    background: "#2f7d6b",
    descripcion: "El sistema permite la consulta histórica de los indicadores por eje de la institución, representados de forma tabular y gráfica. Los datos se pueden exportar en un archivo de Excel e imprimir.",
    imagen:`${import.meta.env.BASE_URL}Prontuario_Institucional/prontuario.jpg`,
    herramientas: [
      {
        id: "prontuario-institucional",
        titulo: "Prontuario Institucional",
        descripcion: "Esta herramienta permite la consulta histórica de los indicadores por eje de la universidad, representados de forma tabular y gráfica. Además, los indicadores se pueden exportar en un archivo de Excel e imprimir.",
        
        funciones: [
          "Estadística básica",
          "Capital humano",
          "Proceso administrativo",
          "Calidad académica",
          "Vinculación con enfoque global"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_1.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_2.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_3.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_4.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_5.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_6.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_7.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_8.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_9.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_10.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_11.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_12.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_13.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_14.jpg`,
         `${import.meta.env.BASE_URL}Prontuario_Institucional/prontuarioInstitucional_15.jpg`,
        ]
      }
    ]
  },
  {
    id: 10,
    nombre: "Distribución de Horas",
    background: "#2f7d6b",
    descripcion: "En este módulo, el Departamento de Personal autoriza la asignación de cargas horarias cuatrimestrales del personal docente y laboratorista por las Direcciones de Carrera, mismas que son validadas por la Secretaría Académica. Se realiza con base en las horas y el perfil de contratación.",
    imagen:`${import.meta.env.BASE_URL}distribucion_Horas.jpg`,
    herramientas: [
      {
        id: "planeacion-academica",
        titulo: "Planeación Académica",
        descripcion: "Este módulo permite que, cada cuatrimestre, las Direcciones de Carrera realicen una propuesta de asignación de carga horaria del personal docente y laboratorista a su cargo. La Secretaría Académica consulta y valida previamente la propuesta, y el Departamento de Personal aprueba la asignación definitiva para el período escolar correspondiente.",
        
        funciones: [
          "Registro de planeación cuatrimetral",
          "Validación de planeación de dirección de Carrera",
          "Validación de planeación final"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}SinImagen.jpg`,
        ]
      }
    ]
  },
  {
    id: 11,
    nombre: "Informes Globales",
    background: "#2f7d6b",
    descripcion: "Este módulo permite generar un informe de resultados e informe integral del personal docente, que incluye los resultados de su evaluación de desempeño personal, docente, tutor y entre pares académicos.",
    imagen:`${import.meta.env.BASE_URL}prontuario2.jpg`,
    herramientas: [
      {
        id: "informe-de-resultados",
        titulo: "Informe de Resultados",
        descripcion: "Esta herramienta genera un informe de resultados por período escolar y personal docente sobre sus evaluaciones de desempeño personal, docente y tutor. Cada evaluación se desglosa por apartado o pregunta y valor obtenido, y se representa de forma tabular y gráfica.",
        
        funciones: [
          "Consultar informe de resultados",
          "Imprimir informe de resultados"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}SinImagen.jpg`,
        ]
      },
      {
        id: "evaluacion-integral-del-docente",
        titulo: "Evaluación Integral del Docente",
        descripcion: "Esta herramienta genera un informe de evaluación integral del docente por período escolar y personal docente sobre sus evaluaciones de desempeño personal, docente, tutor y entre pares académicos. Cada evaluación se desglosa por apartado o pregunta y valor obtenido, y se representa de forma tabular y gráfica.",
        
        funciones: [
          "Consultar evaluación integral del docente",
          "Imprimir evaluación integral del docente"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}SinImagen.jpg`,
        ]
      }
    ]
  },
  {
    id: 12,
    nombre: "Comunicación Interna",
    background: "#2f7d6b",
    descripcion: "Con el objetivo de mantener una comunicación confiable y segura entre el personal de la institución, se generaron herramientas que permiten el intercambio de mensajes y la administración y visualización de eventos de interés para toda la comunidad universitaria.",
    imagen:`${import.meta.env.BASE_URL}Comunicacion_Interna/comunicacion-interna3.jpg`,
    herramientas: [
      {
        id: "comunicacion-interna",
        titulo: "Comunicación Interna",
        descripcion: "Permite al personal de la institución intercambiar mensajes entre sí a través de una herramienta de mensajería en la plataforma. También administra los eventos de la universidad, que los usuarios visualizan en la página principal de su sesión mostrando nombre, tipo, fecha, hora y lugar.",
        
        funciones: [
          "Mensajería",
          "Registro de notificaciones"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Comunicacion_Interna/comunicacion-interna/comunicacionInterna_1.jpg`,
         `${import.meta.env.BASE_URL}Comunicacion_Interna/comunicacion-interna/comunicacionInterna_2.jpg`,
         `${import.meta.env.BASE_URL}Comunicacion_Interna/comunicacion-interna/comunicacionInterna_3.jpg`,
         `${import.meta.env.BASE_URL}Comunicacion_Interna/comunicacion-interna/comunicacionInterna_4.jpg`,
         `${import.meta.env.BASE_URL}Comunicacion_Interna/comunicacion-interna/comunicacionInterna_5.jpg`,
        ]
      },
      {
        id: "desarrollo-de-software",
        titulo: "Desarrollo de Software",
        descripcion: "Permite informar a la comunidad universitaria sobre los proyectos de desarrollo de software que el equipo libera mensualmente y/o por integrante.",
        
        funciones: [
          "Registro de proyectos",
          "Consulta de liberaciones"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Comunicacion_Interna/desarrollo-de-software/desarrolloSoftware_1.jpg`,
         `${import.meta.env.BASE_URL}Comunicacion_Interna/desarrollo-de-software/desarrolloSoftware_2.jpg`,
        ]
      }
    ]
  },
  {
    id: 13,
    nombre: "Control de Documentos",
    background: "#2f7d6b",
    descripcion: "Este módulo brinda herramientas para la administración de los documentos y formatos que se suben a la plataforma, los cuales están disponibles para que todo el personal los consulte o descargue.",
    imagen:`${import.meta.env.BASE_URL}Control_de_Documentos/control-doc.jpg`,
    herramientas: [
      {
        id: "control-de-documentos",
        titulo: "Control de Documentos",
        descripcion: "A través de estas herramientas se registran los documentos y formatos de los procesos institucionales y del Sistema de Gestión Integral. Permite todo tipo de archivo; los documentos están disponibles para consulta o descarga y también se gestionan los que estarán habilitados durante el periodo de veda electoral.",
        
        funciones: [
          "Control de documentos"
        ],
        imagenes: [
         `${import.meta.env.BASE_URL}Control_de_Documentos/controlDocumentos_1.jpg`,
         `${import.meta.env.BASE_URL}Control_de_Documentos/controlDocumentos_2.jpg`,
        ]
      }
    ]
  }
];

export default modulos;
