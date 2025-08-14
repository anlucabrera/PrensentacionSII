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
        imagen: String,       // imagen representativa de la herramienta
        features: Array,      // lista de funciones (pueden ser strings u objetos con subitems)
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
        imagen: "/Datos.png",
        features: [                                                  // lista de funciones (pueden ser strings u objetos con subitems)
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
        imagen:"/Datos.png",                                         // lista de funciones (pueden ser strings u objetos con subitems)                                                           
        features: [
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
