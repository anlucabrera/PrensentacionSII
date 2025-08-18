const modulos = [
  {
    id: Number,               // Identificador del módulo (0 = portada SII)
    nombre: String,           // Nombre del módulo
    background: String,       // Valor de estilo (color/gradiente)
    descripcion: String,      // Descripción breve del módulo
    imagen: String,           // Ruta de imagen representativa (public/)
    herramientas: [           // Array de herramientas/submódulos
        {
        id: String,           // Id único dentro del módulo (slug)
        titulo: String,       // Título de la herramienta
        descripcion: String,  // Descripción breve de la herramienta
        funciones: Array,      // lista de funciones (pueden ser strings u objetos con subitems)
        imagenes: [String]    // galería de imágenes para el carrusel
        },
    ]
  },
  {
    id: 1,                                                           // Identificador del módulo (0 = portada SII)
    nombre: "Capital Humano",                                        // Nombre del módulo
    background: "#2f7d6b",                                         // Valor de estilo (color/gradiente)
    descripcion: "Este módulo permite al Departamento",              // Descripción breve del módulo
    imagen: "/Capital_Humano/Cap-Humano(1).jpg",                     // Ruta de imagen representativa (public/)                           
    herramientas: [                                                  // Array de herramientas/submódulos                         
      {
        id: "plantilla-personal",                                    // Id único dentro del módulo (slug)
        titulo: "Plantilla Personal",                                // Título de la herramienta
        descripcion: "Este conjunto de herramientas permite",        // Descripción breve de la herramienta
        funciones: [                                                 // lista de funciones con solo strings
          "Activo",
          "Altas y bajas",
          "Configuración",
          "Administración de incidencias",
        ],
        imagenes: [                                                  // galería de imágenes para el carrusel
          "/Capital_Humano/plantilla-personal/plantillaPersonal_1.jpg",
          "/Capital_Humano/plantilla-personal/plantillaPersonal_2.jpg"
        ]
      },
      { id: "seguimiento-estadía-técnica-academia",                  // Id único dentro del módulo (slug)
        titulo: "Seguimiento Estadía Técnica - Academia",            // Título de la herramienta
        descripcion:"El Departamento de Servicios Escolares",        // Descripción breve de la herramienta                                                                                                     
        funciones: [                                                // lista de funciones con subitems)                         
          "Catálogos – Departamento de servicios escolares",
          "Gestor plantilla - Departamento de servicios escolares",
          {
            title: "Seguimiento de estadía técnica para",             // lista de funciones (pueden ser strings u objetos con subitems)                                   // subitems es un array de strings
            items: [                                                                                                    
              "Asesor académico",
              "Estudiante",
              "Coordinador de estadía del área académica",
            ]
          },
          "Reportes",
        ],
        imagenes: [
          "/Datos.png", "/image.png"
        ],
      },
    ]
  }
]






const Comas = [
  {
    id: 1,
    nombre: "Capital Humano",   // <-- Propiedades del módulo
    background: "#2f7d6b",
    descripcion: "Recursos humanos y personal",
    imagen: "/Capital_Humano/Imagenmodulo.jpg",
    herramientas: [
      {
        id: "plantilla-personal",  // <-- Herramienta 1
        titulo: "Plantilla Personal",
        descripcion: "Gestión del personal activo",
        funciones: ["Altas", "Bajas"],
        imagenes: [
          "/Capital_Humano/plantilla-personal/plantillaPersonal_1.jpg"
        ]
      }, // <-- coma porque habrá otra herramienta
      {
        id: "evaluaciones",       // <-- Herramienta 2
        titulo: "Evaluaciones",
        descripcion: "Seguimiento de desempeño",
        funciones: ["Evaluación anual", "Reportes"],
        imagenes: [
          "/Capital_Humano/evaluaciones/evaluaciones_1.jpg"
        ]
      } // <-- sin coma, porque ya es la última
    ]
  } // <-- sin coma si es el último módulo
];








const ejemplo = [
  //Modulo completo
  //Copia desde el parentesis de abajo hasta el final
  {
    id: 1,                                                           
    nombre: "Capital Humano",                                        
    background: "#2f7d6b",                                         
    descripcion: "Este módulo permite al Departamento",              
    imagen: "/Capital_Humano/Cap-Humano(1).jpg",                                              
    herramientas: [                                                                          
      {
        id: "plantilla-personal",                                    
        titulo: "Plantilla Personal",                                
        descripcion: "Este conjunto de herramientas permite",        
        funciones: [                                                 
          "Activo",
          "Altas y bajas",
          "Configuración",
          "Administración de incidencias",
        ],
        imagenes: [                                                 
          "/Capital_Humano/plantilla-personal/plantillaPersonal_1.jpg",
          "/Capital_Humano/plantilla-personal/plantillaPersonal_2.jpg"
        ]
      },
    ]
  } // Pon una coma en este parentesis si habra más módulos despues de este
  //Aqui termina
]
 





    herramientas: [   
      // Ejemplo de herramienta
      // Copia desde el parentesis de abajo hasta el final                                                                       
      {
        id: "plantilla-personal",                                    
        titulo: "Plantilla Personal",                                
        descripcion: "Este conjunto de herramientas permite",        
        funciones: [
          "Activo",
          "Altas y bajas",
          "Configuración",
          "Administración de incidencias",  
        ],
        imagenes: [                                                 
          "/Capital_Humano/plantilla-personal/plantillaPersonal_1.jpg",
          "/Capital_Humano/plantilla-personal/plantillaPersonal_2.jpg"
        ]
      }, //Pon una coma en este parentesis si habra más herramientas despues de esta
      //Aqui termina
    ]







       //Ejemplo de herramienta con funciones con objetos
       funciones: [
        //Pudes agregar mas string u objetos antes y después de este 
        //Aqui empieza
          {
            title: "Seguimiento de estadía técnica para",   
            items: [                                       
              "Asesor académico",
              "Estudiante",
              "Coordinador de estadía",
              "Dirección de área académica",
              "Secretaría académica"
            ]
          },
        //Aqui termina
        ]
