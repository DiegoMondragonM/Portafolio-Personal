export const projects = [
  {
    id: 'app-avisos-isc',
    title: 'App de avisos - ISC',
    stack: ['Flutter', 'Node.js', 'Express', 'PostgreSQL', 'Firebase FCM', 'Oracle Cloud'],
    description:
      'Aplicacion movil y un panel de administracion de avisos para el departamento de ISC del Tecnologico de Tehuacan, con autenticacion JWT, segmentacion por intereses, notificaciones push, Nginx y SSL.',
    fullDescription:
      'Aplicacion movil y un panel de administracion de avisos para el departamento de ISC del Tecnologico de Tehuacan. Integra Flutter, Node.js, Express, PostgreSQL y Firebase Cloud Messaging. Incluye autenticacion JWT, segmentacion por intereses, envio de notificaciones push y despliegue del backend en Oracle Cloud con Nginx y SSL.',
    images: [
      {
        src: '/projects/app-avisos/1.jpg',
        alt: 'Primera captura movil de la app de avisos ISC',
      },
      {
        src: '/projects/app-avisos/2.jpeg',
        alt: 'Segunda captura movil de la app de avisos ISC',
      },
      {
        src: '/projects/app-avisos/2.jpg',
        alt: 'Tercera captura movil de la app de avisos ISC',
      },
      {
        src: '/projects/app-avisos/3.jpg',
        alt: 'Cuarta captura movil de la app de avisos ISC',
      },
      {
        src: '/projects/app-avisos/panel.jpg',
        alt: 'Primera captura del panel administrativo de avisos ISC',
      },
      {
        src: '/projects/app-avisos/panel2.jpg',
        alt: 'Segunda captura del panel administrativo de avisos ISC',
      },
      {
        src: '/projects/app-avisos/panel3.jpg',
        alt: 'Tercera captura del panel administrativo de avisos ISC',
      },
    ],
    repoUrl: 'https://github.com/DiegoMondragonM',
    repoLinks: [
      {
        label: 'Backend',
        url: 'https://github.com/DiegoMondragonM/avisos_isc.git',
      },
      {
        label: 'Frontend',
        url: 'https://github.com/DiegoMondragonM/panelAdmin_avisos_isc.git',
      },
      {
        label: 'App movil',
        url: 'https://github.com/DiegoMondragonM/app_avisos_isc.git',
      },
    ],
  },
  {
    id: 'api-rest-linux',
    title: 'API REST en servidor Linux',
    stack: ['Node.js', 'Express', 'Nginx', 'PM2', 'Linux'],
    description:
      'API de gestion de productos desplegada en servidor Linux propio con Nginx como reverse proxy y PM2 en produccion.',
    fullDescription:
      'API REST para gestion de productos disenada con Node.js y Express, desplegada en un servidor Linux propio. Usa Nginx como reverse proxy y PM2 para administrar el proceso en produccion, con una estructura orientada a despliegue real y mantenimiento sencillo.',
    images: [
      {
        src: '/projects/api-rest/1.jpg',
        alt: 'Captura de la API REST desplegada en servidor Linux',
      },
    ],
    repoUrl: 'https://github.com/DiegoMondragonM/apiEnserverLinux.git',
  },
  {
    id: 'app-gestion-tareas',
    title: 'App de gestion de tareas',
    stack: ['Flutter', 'Dart', 'SQLite'],
    description:
      'App movil con almacenamiento local y notificaciones por proximidad de fecha limite.',
    fullDescription:
      'Aplicacion movil desarrollada con Flutter y Dart para gestionar tareas. Utiliza SQLite para almacenamiento local y un sistema de notificaciones que recuerda actividades conforme se aproxima su fecha limite.',
    images: [
      {
        src: '/projects/app-tareas/1.jpg',
        alt: 'Pantalla principal de la app de gestion de tareas',
      },
      {
        src: '/projects/app-tareas/2.jpg',
        alt: 'Vista de tareas registradas en la app movil',
      },
      {
        src: '/projects/app-tareas/3.jpg',
        alt: 'Formulario de tarea en la app movil',
      },
      {
        src: '/projects/app-tareas/4.jpg',
        alt: 'Detalle o recordatorio de tarea en la app movil',
      },
    ],
    repoUrl: 'https://github.com/DiegoMondragonM/APP_tareas.git',
  },
  {
    id: 'frontend-api',
    title: 'Frontend integrado con API',
    stack: ['HTML', 'CSS', 'JavaScript', 'Nginx', 'Linux'],
    description:
      'Interfaz web consumiendo una API REST propia, servida desde /var/www mediante Nginx con integracion cliente-servidor en infraestructura propia.',
    fullDescription:
      'Interfaz web desarrollada con HTML, CSS y JavaScript para consumir una API REST propia. Fue servida desde /var/www mediante Nginx, completando una integracion cliente-servidor sobre infraestructura Linux propia.',
    images: [
      {
        src: '/projects/frontend-api/1.jpg',
        alt: 'Pantalla del frontend integrado con API propia',
      },
      {
        src: '/projects/frontend-api/2.jpg',
        alt: 'Vista de datos consumidos desde la API REST',
      },
      {
        src: '/projects/frontend-api/3.jpg',
        alt: 'Interfaz web servida con Nginx',
      },
    ],
    repoUrl: 'https://github.com/DiegoMondragonM',
  },
  {
    id: 'iot-esp32',
    title: 'Proyectos IoT con ESP32',
    stack: ['C++', 'IDE Arduino', 'AWS', 'IoT Core', 'MQTT'],
    description:
      'Practicas IoT con ESP32, MQTT y sensores para comunicacion entre dispositivos, monitoreo de datos y control basico de actuadores en tiempo real.',
    fullDescription:
      'Conjunto de practicas IoT con ESP32, sensores y actuadores, usando C++, IDE Arduino, AWS IoT Core y MQTT. Los proyectos exploran comunicacion en tiempo real entre dispositivos, monitoreo de datos y control basico de actuadores.',
    images: [
      {
        src: '/projects/iot_proyects/1.jpg',
        alt: 'Practica IoT con ESP32 y sensores',
      },
      {
        src: '/projects/iot_proyects/2.jpg',
        alt: 'Conexion de componentes para proyecto IoT con ESP32',
      },
      {
        src: '/projects/iot_proyects/3.jpg',
        alt: 'Monitoreo de datos en practica IoT',
      },
      {
        src: '/projects/iot_proyects/4.jpg',
        alt: 'Configuracion de comunicacion MQTT en proyecto IoT',
      },
      {
        src: '/projects/iot_proyects/5.jpg',
        alt: 'Prueba de actuadores con ESP32',
      },
    ],
    repoUrl: 'https://github.com/DiegoMondragonM/internet-of-things.git',
    repoNote: 'La mayoria de los proyectos de este repositorio se encuentran en la rama master.',
  },
  {
    id: 'docker-crud',
    title: 'Contenerizacion con Docker',
    stack: ['Node.js', 'Express', 'MySQL', 'Docker'],
    description:
      'CRUD con Node.js, Express y MySQL containerizado mediante Docker, con variables de entorno, redes internas y despliegue local de servicios.',
    fullDescription:
      'CRUD construido con Node.js, Express y MySQL, containerizado con Docker. Incluye configuracion de variables de entorno, comunicacion por redes internas y despliegue local de servicios para simular un entorno reproducible.',
    images: [
      {
        src: '/projects/docker-mysql/1.jpg',
        alt: 'Configuracion del CRUD containerizado con Docker',
      },
      {
        src: '/projects/docker-mysql/2.jpg',
        alt: 'Servicios Docker para Node.js y MySQL',
      },
      {
        src: '/projects/docker-mysql/3.jpg',
        alt: 'Prueba del CRUD con contenedores Docker',
      },
    ],
    repoUrl: 'https://github.com/DiegoMondragonM/Contenerizacion_backend_frontend_Docker.git',
  },
  {
    id: 'aviren-prototipo-iot',
    title: 'AVIREN - Prototipo IoT con dron',
    stack: ['IoT', 'Dron', 'MQTT', 'Geolocalizacion'],
    description:
      'Diseno conceptual de sistema de entrega y monitoreo con dron, comunicacion MQTT, geolocalizacion y arquitectura IoT. Proyecto reconocido en InnovaTecNM.',
    fullDescription:
      'Diseno conceptual de un sistema de entrega y monitoreo con dron, comunicacion MQTT, geolocalizacion y arquitectura IoT. Se uso IA generativa como apoyo para documentacion tecnica, analisis de componentes, flujo de comunicacion y organizacion del proyecto. Participacion reconocida en InnovaTecNM.',
    images: [
      {
        src: '/projects/Aviren/1.jpg',
        alt: 'Vista conceptual del proyecto AVIREN',
      },
      {
        src: '/projects/Aviren/2.jpg',
        alt: 'Arquitectura o presentacion del prototipo AVIREN',
      },
      {
        type: 'video',
        src: '/projects/Aviren/3.mp4',
        alt: 'Video demostrativo del prototipo AVIREN',
      },
      {
        src: '/projects/Aviren/4.jpg',
        alt: 'Evidencia visual del proyecto AVIREN',
      },
      {
        src: '/projects/Aviren/5.jpg',
        alt: 'Detalle del prototipo IoT con dron AVIREN',
      },
      {
        src: '/projects/Aviren/6.jpg',
        alt: 'Captura adicional del proyecto AVIREN',
      },
    ],
    repoUrl: 'https://github.com/DiegoMondragonM',
  },
];

export const skills = [
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'JWT', 'PM2'],
  },
  {
    category: 'Bases de datos',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'SQLite'],
  },
  {
    category: 'Infraestructura',
    items: ['Linux', 'Nginx', 'Docker', 'SSH'],
  },
  {
    category: 'Cloud',
    items: ['AWS IoT Core', 'AWS EC2', 'Microsoft Azure', 'Oracle Cloud'],
  },
  {
    category: 'IoT / Embebidos',
    items: ['ESP32', 'MQTT', 'C++', 'MicroPython', 'Arduino'],
  },
  {
    category: 'Movil',
    items: ['Flutter', 'Dart'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Vite', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Redes / Soporte',
    items: ['Cableado estructurado', 'LAN', 'Soporte tecnico'],
  },
  {
    category: 'Control de versiones',
    items: ['Git', 'GitHub'],
  },
  {
    category: 'AI Tools',
    items: ['ChatGPT', 'Codex', 'Cursor AI', 'Claude', 'Gemini'],
  },
];
