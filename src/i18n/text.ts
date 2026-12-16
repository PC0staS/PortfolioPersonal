export type Locale = 'es' | 'en'

export const defaultLocale: Locale = 'es'

const translations = {
  Hola: {
    es: '¡Hola! Soy Pablo Costas',
    en: 'Hello! I am Pablo Costas',
  },
  'Sobre mí': {
    es: 'Técnico Superior en ASIR con perfil en ciberseguridad. En Adealoxica Ingeniería soy desarrollador, administrador de sistemas y especialista en ciberseguridad; curso DAM y sigo formándome en seguridad ofensiva.',
    en: 'ASIR Higher Technician specializing in cybersecurity. Developer, system administrator, and cybersecurity specialist at Adealoxica Ingeniería; currently studying DAM and advancing my skills in offensive security.',
  },
  Contacto: {
    es: 'Contacta conmigo',
    en: 'Contact me',
  },
  CV: {
    es: 'Descarga mi CV',
    en: 'Download my CV',
  },
  formacionTitulo: {
    es: 'Formación y certificaciones',
    en: 'Education and certifications',
  },
  formacionSubtitulo: {
    es: 'Titulaciones oficiales y certificaciones técnicas, con su estado actual.',
    en: 'Academic degrees and technical certifications, with their current status.',
  },
  titulaciones: {
    es: 'Titulaciones oficiales',
    en: 'Official degrees',
  },
  certificaciones: {
    es: 'Certificaciones de ciberseguridad',
    en: 'Cybersecurity certifications',
  },
  completado: {
    es: 'Completado',
    en: 'Completed',
  },
  enCurso: {
    es: 'En curso',
    en: 'In progress',
  },
  enPreparacion: {
    es: 'En preparación',
    en: 'In preparation',
  },
  objetivo: {
    es: 'Objetivo',
    en: 'Target',
  },
  tecnologiasTitulo: {
    es: 'Tecnologías',
    en: 'Technologies',
  },
  tecnologiasSubtitulo: {
    es: 'Con lo que trabajo en el día a día, organizado por disciplinas.',
    en: 'What I work with day to day, organized by discipline.',
  },
  proyectosTitulo: {
    es: 'Proyectos',
    en: 'Projects',
  },
  proyectosSubtitulo: {
    es: 'Una selección de lo que he construido. Usa los filtros para encontrar algo concreto.',
    en: 'A selection of what I have built. Use the filters to find something specific.',
  },
  todos: {
    es: 'Todos',
    en: 'All',
  },
  sinProyectos: {
    es: 'No se encontraron proyectos',
    en: 'No projects found',
  },
  pruebaFiltros: {
    es: 'Prueba con otros filtros',
    en: 'Try different filters',
  },
  limpiarFiltros: {
    es: 'Limpiar filtros',
    en: 'Clear filters',
  },
  mostrando: {
    es: 'Mostrando {shown} de {total} proyectos',
    en: 'Showing {shown} of {total} projects',
  },
  sinImagen: {
    es: 'Sin imagen',
    en: 'No image',
  },
  volver: {
    es: 'Volver',
    en: 'Back',
  },
  fecha: {
    es: 'Fecha',
    en: 'Date',
  },
  enlaces: {
    es: 'Enlaces',
    en: 'Links',
  },
  demoEnVivo: {
    es: 'Demo en vivo',
    en: 'Live demo',
  },
  hablemos: {
    es: '¡Hablemos!',
    en: "Let's talk!",
  },
  contactoSubtitulo: {
    es: '¿Te gustaría colaborar, tienes alguna pregunta o solo quieres saludar? ¡Estoy disponible!',
    en: 'Would you like to collaborate, do you have a question, or just want to say hi? I am available!',
  },
  enviarEmail: {
    es: 'Enviar email',
    en: 'Send email',
  },
  abrirLinkedin: {
    es: 'Abrir LinkedIn',
    en: 'Open LinkedIn',
  },
  abrirGithub: {
    es: 'Abrir GitHub',
    en: 'Open GitHub',
  },
  siteTitle: {
    es: 'Pablo Costas - Desarrollador, Sistemas y Ciberseguridad',
    en: 'Pablo Costas - Developer, Systems and Cybersecurity',
  },
  siteDescription: {
    es: 'Portfolio de Pablo Costas — Técnico Superior en ASIR y especialista en ciberseguridad. Desarrollador y administrador de sistemas en Adealoxica Ingeniería, estudiante de DAM y formación en seguridad ofensiva.',
    en: 'Pablo Costas portfolio — ASIR Higher Technician and cybersecurity specialist. Developer and system administrator at Adealoxica Ingeniería, DAM student and offensive security training.',
  },
  jobTitle: {
    es: 'Desarrollador, Administrador de Sistemas y Especialista en Ciberseguridad',
    en: 'Developer, Systems Administrator and Cybersecurity Specialist',
  },
  notFoundTitulo: {
    es: 'Página no encontrada',
    en: 'Page not found',
  },
  notFoundDescripcion: {
    es: 'La página que buscas no existe o ha cambiado de sitio.',
    en: 'The page you are looking for does not exist or has moved.',
  },
  volverInicio: {
    es: 'Volver al inicio',
    en: 'Back to home',
  },
} as const

export type TextKey = keyof typeof translations

export function useLocalizedText(
  locale: Locale,
  key: TextKey,
  params?: Record<string, string | number>,
): string {
  let text: string = translations[key][locale] ?? key
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value))
    }
  }
  return text
}

export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`
}
