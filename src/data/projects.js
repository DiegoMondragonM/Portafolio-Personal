const github = (name) => `https://github.com/DiegoMondragonM/${name}`;
export const portfolioUrl = 'https://portafolio-personal-umber-gamma.vercel.app/';
const avisosApi = github('avisos_isc');
const avisosPanel = github('panelAdmin_avisos_isc');
const avisosApp = github('app_avisos_isc');
const productosApi = github('apiEnserverLinux');
const iotRepo = github('internet-of-things');

function capture(folder, file, alt) {
  return { src: `/projects/${folder}/${file}`, alt };
}

const mobile = [
  capture('app-avisos', '1.jpg', 'Inicio de Avisos ISC'),
  capture('app-avisos', '2.jpeg', 'Notificación de un aviso en Android'),
  capture('app-avisos', '2.jpg', 'Publicaciones en el feed móvil'),
  capture('app-avisos', '3.jpg', 'Avisos académicos en la app'),
];
const panel = [
  capture('app-avisos', 'panel.jpg', 'Resumen de actividad en el panel de Avisos ISC'),
  capture('app-avisos', 'panel2.jpg', 'Listado de publicaciones del panel'),
  capture('app-avisos', 'panel3.jpg', 'Formulario de publicación'),
];
const server = capture('api-rest', '1.jpg', 'Consola de la API en el servidor Linux');
const tracker = [
  capture('iot_proyects', '3.jpg', 'Placa LilyGO del rastreador'),
  capture('Aviren', '1.jpg', 'Última posición del dispositivo LilyGO en el mapa'),
  capture('Aviren', '2.jpg', 'Historial de posiciones del rastreador'),
];

export const categories = ['Backend / Full Stack', 'Frontend', 'Aplicaciones móviles', 'Automatización e infraestructura', 'IoT / Electrónica'];
const [backend, frontend, moviles, infra, iot] = categories;

export const projects = [
  {
    id: 'app-avisos-isc', title: 'Avisos ISC', category: backend, status: 'Terminado',
    description: 'Plataforma que reúne los avisos académicos del TecNM Tehuacán y los distribuye según los intereses de cada estudiante.',
    stack: ['Node.js', 'PostgreSQL', 'React', 'Flutter', 'FCM'],
    features: ['Publicaciones por intereses', 'Acceso por roles con JWT', 'Notificaciones push y sincronización de contenido'],
    contribution: 'Diseñé la base de datos, desarrollé la API e integré el panel web y la app móvil.',
    challenge: 'Para que cada estudiante recibiera avisos relevantes, vinculé las publicaciones con intereses académicos y conecté ese flujo con Firebase Cloud Messaging.',
    images: [...mobile, ...panel], cover: panel[0],
    repoLinks: [{ label: 'Backend', url: avisosApi }, { label: 'Frontend', url: avisosPanel }, { label: 'App móvil', url: avisosApp }],
  },
  {
    id: 'api-rest-linux', title: 'API REST de productos', category: backend, status: 'Terminado',
    description: 'Servicio para consultar y mantener un catálogo de productos y categorías en un servidor Linux.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Linux'], images: [server], repoUrl: productosApi,
    features: ['Altas, consultas, cambios y bajas', 'Filtros y ordenamiento', 'Carga de imágenes'],
    contribution: 'Implementé las rutas de Express, las consultas SQL y el despliegue con Nginx y PM2.',
    challenge: 'Para mantener disponible la API después de cerrar la terminal, configuré PM2 como gestor del proceso y Nginx como proxy inverso.',
  },
  {
    id: 'docker-crud', title: 'Catálogo con Docker', category: backend, status: 'Terminado',
    description: 'Aplicación de inventario con interfaz web, API y base de datos que se levantan juntas en un entorno local.',
    stack: ['Docker Compose', 'React', 'Express', 'MySQL'],
    features: ['Gestión de productos', 'Inicialización de la base de datos', 'Red interna de servicios'],
    contribution: 'Preparé los contenedores del cliente y del backend y conecté la API con MySQL mediante Compose.',
    challenge: 'Para reproducir el entorno, declaré los servicios y su red en Compose y versioné la inicialización SQL.',
    images: [1, 2, 3].map((n, i) => capture('docker-mysql', n + '.jpg', ['Inventario de productos', 'Servicios en Docker', 'Configuración de los contenedores'][i])),
    repoUrl: github('Contenerizacion_backend_frontend_Docker'),
  },
  {
    id: 'sistema-spring-boot', title: 'Sistema Full Stack — Java y Spring Boot', category: backend, status: 'En desarrollo',
    description: 'Proyecto de aprendizaje práctico con Java, Spring Boot y SQL Server.',
    stack: ['Java', 'Spring Boot', 'SQL Server'], images: [],
    features: ['Controladores web y REST de práctica', 'Modelo y repositorio de empleados'],
    contribution: 'Estoy trabajando en el acceso a datos y en los controladores de una aplicación Spring.',
    repoUrl: github('skilljavaspringboot'),
  },
  {
    id: 'panel-avisos-isc', title: 'Panel administrativo de Avisos ISC', category: frontend, status: 'Terminado',
    description: 'Interfaz de administración para preparar publicaciones académicas y consultar su actividad.',
    stack: ['React', 'Vite', 'JavaScript'], images: panel, repoUrl: avisosPanel, demoUrl: 'https://adminavisos.vercel.app/',
    features: ['Rutas protegidas', 'Edición y vista previa de publicaciones', 'Dashboard de actividad'],
    contribution: 'Construí las vistas de administración en React y las conecté a la API de Avisos ISC.',
  },
  {
    id: 'frontend-api', title: 'Frontend de gestión de productos', category: frontend, status: 'Terminado',
    description: 'Catálogo web para buscar productos, consultar su detalle y actualizar la información desde el navegador.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Nginx'],
    features: ['Listado y detalle', 'Formularios de alta y edición'],
    contribution: 'Implementé las vistas y las peticiones a la API propia y serví la interfaz con Nginx.',
    images: [1, 2, 3].map((n, i) => capture('frontend-api', n + '.jpg', ['Inicio del catálogo', 'Listado de productos', 'Alta de producto'][i])),
    repoUrl: github('frontend-apiServerLinux'),
  },
  {
    id: 'portafolio-personal', title: 'Portafolio personal', category: frontend, status: 'Terminado',
    description: 'Sitio para explorar mis proyectos, consultar su implementación y acceder a mi CV.',
    stack: ['React', 'Vite', 'React Router'], images: [capture('portafolio', 'inicio.webp', 'Página de inicio del portafolio')],
    features: ['Navegación por categorías', 'Galerías de imágenes y video', 'Analítica de visitas'],
    contribution: 'Organicé la colección de proyectos en React y publiqué el sitio en Vercel.',
    repoUrl: github('Portafolio-Personal'), demoUrl: portfolioUrl,
  },
  {
    id: 'app-gestion-tareas', title: 'APTAR', category: moviles, status: 'Terminado',
    description: 'Agenda académica que permite organizar tareas, horarios y semestres desde el teléfono, incluso sin conexión.',
    stack: ['Flutter', 'Dart', 'SQLite'],
    features: ['Gestión de tareas y materias', 'Horarios por semestre', 'Recordatorios locales'],
    contribution: 'Implementé la persistencia local y las notificaciones de vencimiento en Flutter.',
    images: [1, 2, 3, 4].map((n, i) => capture('app-tareas', n + '.jpg', ['Inicio de APTAR', 'Lista de tareas', 'Vista de horario', 'Formulario de tarea'][i])),
    repoUrl: github('APP_tareas'),
  },
  {
    id: 'avisos-isc-movil', title: 'Avisos ISC móvil', category: moviles, status: 'Terminado',
    description: 'Aplicación para consultar avisos desde el teléfono y recibir notificaciones según los temas seleccionados.',
    stack: ['Flutter', 'Dart', 'Firebase FCM'], images: mobile, repoUrl: avisosApp,
    features: ['Selección de intereses', 'Detalle de publicaciones', 'Notificaciones push'],
    contribution: 'Conecté las pantallas de Flutter con la API y el servicio de notificaciones.',
  },
  {
    id: 'despliegue-linux', title: 'Despliegue en Ubuntu Server', category: infra, status: 'Terminado',
    description: 'Entorno personal que sirve la interfaz de productos y su API desde un servidor Linux.',
    stack: ['Ubuntu Server', 'Nginx', 'PM2', 'SSH'], images: [server],
    features: ['Proxy inverso', 'Gestión del proceso Node.js', 'Servicio de archivos estáticos'],
    contribution: 'Configuré Nginx y PM2 para publicar y mantener el cliente y su servicio de datos.',
    repoUrl: productosApi,
  },
  {
    id: 'sincronizacion-avisos', title: 'Sincronización de avisos académicos', category: infra, status: 'Terminado',
    description: 'Proceso programado que incorpora contenido académico al catálogo de Avisos ISC.',
    stack: ['Node.js', 'PostgreSQL', 'Cron'], images: [],
    features: ['Consulta periódica de contenido', 'Inserción con manejo de conflictos'],
    contribution: 'Integré el proceso de sincronización con la base de datos de la plataforma.',
    repoUrl: avisosApi + '/tree/master/worker',
  },
  {
    id: 'iot-esp32', title: 'Proyectos IoT con ESP32', category: iot, status: 'Prototipo',
    description: 'Prácticas de lectura de sensores y control de actuadores con ESP32 y mensajería MQTT.',
    stack: ['C++', 'Arduino IDE', 'MQTT', 'AWS IoT Core'],
    features: ['Lectura de sensores', 'Mensajería entre dispositivos', 'Visualización de datos'],
    contribution: 'Conecté sensores y actuadores y probé el intercambio de mensajes con el ESP32.',
    images: [1, 2, 3, 4, 5, 6, 7, 8].map(n => capture('iot_proyects', n + '.jpg', 'Práctica de electrónica con ESP32, vista ' + n)),
    repoUrl: iotRepo, repoNote: 'La mayoría de las prácticas están en la rama master.',
  },
  {
    id: 'lilygo-gps', title: 'Rastreador LilyGO con GPS', category: iot, status: 'Prototipo',
    description: 'Prototipo para obtener la ubicación de una placa LilyGO y transmitir las lecturas por MQTT.',
    stack: ['ESP32', 'C++', 'GPS', 'MQTT'], images: tracker,
    features: ['Lectura de coordenadas GPS', 'Publicación de ubicación por MQTT'],
    contribution: 'Integré la lectura GPS y la comunicación del rastreador en el firmware.',
  },
  {
    id: 'aviren-prototipo-iot', title: 'AVIREN', category: iot, status: 'Prototipo',
    description: 'Prototipo presentado en InnovaTecNM para explorar el monitoreo y la geolocalización de un dron.',
    stack: ['IoT', 'MQTT', 'Geolocalización'],
    features: ['Visualización de ubicación', 'Demostración del prototipo'],
    contribution: 'Participé en el diseño conceptual de la arquitectura IoT y la documentación del flujo de comunicación.',
    images: [capture('Aviren', '1.jpg', 'Mapa del prototipo AVIREN'), capture('Aviren', '2.jpg', 'Consulta de ubicación'),
      { ...capture('Aviren', '3.mp4', 'Demostración de AVIREN'), type: 'video' },
      capture('Aviren', '4.jpg', 'Vista del prototipo físico'), capture('Aviren', '5.jpg', 'Detalle del dron'), capture('Aviren', '6.jpg', 'Equipo de AVIREN en InnovaTecNM')],
  },
];

export const skills = [
  { category: 'Backend', items: ['Node.js', 'Express', 'APIs REST', 'Python', 'Java', 'JWT'] },
  { category: 'Frontend', items: ['React', 'Vite', 'JavaScript ES6', 'HTML5', 'CSS3', 'React Router', 'Responsive Design'] },
  { category: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'SQL Server', 'SQLite'] },
  { category: 'Infraestructura y cloud', items: ['Ubuntu Server', 'Linux', 'Nginx', 'Docker', 'Docker Compose', 'Oracle Cloud', 'AWS', 'SSH'] },
  { category: 'Automatización', items: ['Python', 'Netmiko', 'Workflows', 'Integración de servicios'] },
  { category: 'Herramientas', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
  { category: 'Desarrollo móvil', items: ['Flutter', 'Dart'] },
  { category: 'Aprendizaje práctico', items: ['Java con Spring Boot y SQL Server en un proyecto en desarrollo'] },
];
