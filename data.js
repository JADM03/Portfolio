// Todo el contenido del portfolio. Cambia los textos aquí, sin tocar el diseño.
window.PORTFOLIO = {
  profile: {
    name: 'Joaquín Alejandro Duboscq Martínez',
    shortName: 'Joaquín Duboscq',
    role: 'Desarrollador Web Junior',
    city: 'Madrid',
    portrait: 'retrato.jpg',
    intro: 'Estudiante de 2.º de DAW que complementa el ciclo construyendo por su cuenta una aplicación completa con TypeScript, React Native y Firebase. Busco prácticas o un primer puesto donde seguir subiendo de nivel en un equipo real.',
  },

  // Filas de la ficha de personaje. "bar" (0–100) dibuja una barra de ámbar.
  attributes: [
    { label: 'Clase', value: 'Desarrollador Web' },
    { label: 'Origen', value: 'Actor de Buenos Aires' },
    { label: 'Nivel', value: '2.º de DAW' },
    { label: 'Reino', value: 'Madrid' },
    { label: 'Español', value: 'Nativo', bar: 100 },
    { label: 'Inglés', value: 'C2', bar: 95 },
  ],

  skills: [
    {
      group: 'Frontend', slot: 'Arma principal',
      items: [
        { name: 'HTML5', icon: 'blade', note: 'Maquetación semántica en el ciclo, en este portfolio y en mi CV.' },
        { name: 'CSS3', icon: 'shield', note: 'Flexbox, Grid, animaciones y diseño responsive. Todo este portfolio está hecho a mano.' },
        { name: 'JavaScript', icon: 'rune', note: 'Interactividad sin frameworks: la intro, las brasas y las animaciones de esta página.' },
        { name: 'TypeScript', icon: 'rune', note: 'Lenguaje principal de GameFeed, tanto en la app como en la ingesta de datos.' },
        { name: 'React / React Native (Expo)', icon: 'blade', note: 'Componentes, hooks y estado en la app móvil de GameFeed.' },
      ],
    },
    {
      group: 'Backend', slot: 'Arma secundaria',
      items: [
        { name: 'Node.js', icon: 'gear', note: 'Pipeline de GameFeed que importa datos de Steam cada 6 horas.' },
        { name: 'PHP', icon: 'gear', note: 'Desarrollo en entorno servidor en el ciclo de DAW.' },
        { name: 'Java', icon: 'gear', note: 'Programación orientada a objetos en el ciclo de DAW.' },
      ],
    },
    {
      group: 'Bases de datos', slot: 'Reliquias',
      items: [
        { name: 'SQL / MySQL', icon: 'gem', note: 'Diseño de bases de datos y consultas en el ciclo de DAW.' },
        { name: 'Firebase', icon: 'gem', note: 'Cuentas de usuario y carrito sincronizado en GameFeed.' },
      ],
    },
    {
      group: 'Herramientas', slot: 'Inventario',
      items: [
        { name: 'Git y GitHub', icon: 'scroll', note: 'Control de versiones de GameFeed, trabajo con ramas.' },
        { name: 'GitHub Actions', icon: 'scroll', note: 'Tarea automática que ejecuta la ingesta de GameFeed y publica en GitHub Pages.' },
        { name: 'Linux', icon: 'scroll', note: 'Terminal y administración básica en el ciclo de DAW.' },
        { name: 'VS Code', icon: 'scroll', note: 'Mi editor de cada día.' },
        { name: 'Figma', icon: 'scroll', note: 'Bocetos e interfaces antes de programar.' },
        { name: 'Herramientas de IA', icon: 'scroll', note: 'Asistentes de código para planificar, aprender y revisar más rápido.' },
      ],
    },
  ],

  project: {
    name: 'GameFeed',
    tagline: 'App tipo TikTok de tráilers de videojuegos',
    meta: 'Proyecto personal · 2026 · en desarrollo',
    repo: 'https://github.com/JADM03/GameFeed',
    achievements: [
      'Pipeline en Node.js + GitHub Actions que importa datos de Steam cada 6 horas y los publica como JSON en GitHub Pages, sin coste de servidor.',
      'Catálogo de hasta 5.000 juegos con precios por región, etiquetas de la comunidad y búsqueda en vivo en la tienda de Steam.',
      'Cuentas de usuario y carrito sincronizado con Firebase; feed personalizado según lo que ve cada usuario.',
      'Más de 1.300 tests automáticos que se ejecutan en cada push, con el diseño documentado por fases.',
    ],
    tags: ['TypeScript', 'React Native', 'Expo', 'Firebase', 'Node.js', 'GitHub Actions'],
    // Añade capturas así: { src: 'capturas/feed.jpg', alt: 'Feed de tráilers' }
    media: [],
  },

  // Línea de tiempo, de lo más reciente a lo más antiguo.
  lore: [
    { title: 'CFGS Desarrollo de Aplicaciones Web', place: 'DigitechFP · Madrid', years: '2025 – 2027',
      text: 'Donde el actor empezó a forjar código: frontend, backend, bases de datos y despliegue.' },
    { title: 'Atención al público', place: 'Tienda de aeropuerto · Madrid', years: '2026 – actualidad',
      text: 'Clientes de todo el mundo, en español y en inglés, y calma en las horas punta.' },
    { title: 'Artes Dramáticas', place: 'Universidad de Palermo · Buenos Aires', years: '2022 – 2025',
      text: 'Tres años aprendiendo a comunicar, escuchar y presentar ante un público.' },
    { title: 'THAIMUN y PANAMUN', place: 'Modelos de Naciones Unidas', years: '',
      text: 'Debate, negociación y discursos en inglés con delegaciones de muchos países.' },
    { title: 'Voluntariado', place: 'Comunidades indígenas · Ecuador', years: '',
      text: 'Trabajo en comunidad, adaptación y otra forma de ver el mundo.' },
  ],

  contact: {
    email: 'jduboscq03@gmail.com',
    phone: '+34 664 394 378',
    github: 'https://github.com/JADM03',
    linkedin: 'https://www.linkedin.com/in/joaquinduboscq',
    cv: 'Joaquin-Duboscq-CV.pdf',
  },
};
