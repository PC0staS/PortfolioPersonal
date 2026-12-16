import { useState } from 'react'
import { useLocalizedText, type Locale } from '@/i18n/text'

const categories = [
  {
    label: { es: 'Frontend', en: 'Frontend' },
    techs: [
      {
        name: 'React',
        icon: '/svg/react.svg',
        description: { es: 'Interfaz y componentes', en: 'UI and components' },
      },
      {
        name: 'TypeScript',
        icon: '/svg/typescript.svg',
        description: { es: 'Tipado', en: 'Typing' },
      },
      {
        name: 'Expo',
        icon: '/svg/expo.webp',
        description: { es: 'Apps móviles (React Native)', en: 'Mobile apps (React Native)' },
      },
      {
        name: 'Tauri',
        icon: '/svg/tauri.webp',
        description: { es: 'Apps desktop y móviles', en: 'Desktop and mobile apps' },
      },
      {
        name: 'Angular',
        icon: '/svg/angular.svg',
        description: { es: 'Framework SPA', en: 'SPA framework' },
      },
      {
        name: 'Tailwind CSS',
        icon: '/svg/tailwindcss.webp',
        description: { es: 'Estilos utilitarios', en: 'Utility-first styling' },
      },
      {
        name: 'Astro',
        icon: '/svg/astro.svg',
        description: { es: 'Contenido estático', en: 'Static content' },
      },
      {
        name: 'GSAP',
        icon: '/svg/gsap.webp',
        description: { es: 'Animaciones avanzadas', en: 'Advanced animations' },
      },
    ],
  },
  {
    label: { es: 'Backend / CLI', en: 'Backend / CLI' },
    techs: [
      {
        name: 'Rust',
        icon: '/svg/rust.svg',
        description: { es: 'Rendimiento y seguridad', en: 'Performance and safety' },
      },
      {
        name: 'Python',
        icon: '/svg/python.svg',
        description: { es: 'Backend y herramientas', en: 'Backend and tooling' },
      },
      {
        name: 'Go',
        icon: '/svg/golang.svg',
        description: { es: 'Servicios concurrentes', en: 'Concurrent services' },
      },
      {
        name: 'Shell',
        icon: '/svg/bash-icon.svg',
        description: { es: 'Scripting y CLI', en: 'Scripting and CLI' },
      },
      {
        name: 'Docker',
        icon: '/svg/docker.svg',
        description: { es: 'Contenerización', en: 'Containerization' },
      },
      {
        name: 'PostgreSQL',
        icon: '/svg/postgres.svg',
        description: { es: 'Bases de datos', en: 'Databases' },
      },
      {
        name: 'Package Managers',
        icon: '/svg/package.webp',
        description: { es: 'Publicación de paquetes', en: 'Package publishing' },
      },
      {
        name: 'Auth / JWT',
        icon: '/svg/jwt.svg',
        description: { es: 'Autenticación', en: 'Authentication' },
      },
    ],
  },
  {
    label: { es: 'Sistemas / DevOps', en: 'Systems / DevOps' },
    techs: [
      {
        name: 'Linux',
        icon: '/svg/linux.svg',
        description: { es: 'Servidores y CLI', en: 'Servers and CLI' },
      },
      {
        name: 'n8n',
        icon: '/svg/n8n-color.svg',
        description: { es: 'Automatización de flujos', en: 'Workflow automation' },
      },
      {
        name: 'Grafana',
        icon: '/svg/grafana.svg',
        description: { es: 'Monitoreo y dashboards', en: 'Monitoring and dashboards' },
      },
      {
        name: 'Wazuh',
        icon: '/svg/wazuh.webp',
        description: { es: 'Seguridad y alertas', en: 'Security and alerts' },
      },
      {
        name: 'Ansible',
        icon: '/svg/ansible.webp',
        description: { es: 'Configuración de infra', en: 'Infrastructure configuration' },
      },
      {
        name: 'Prometheus',
        icon: '/svg/prometheus.webp',
        description: { es: 'Métricas y scraping', en: 'Metrics and scraping' },
      },
      {
        name: 'Active Directory',
        icon: '/svg/active-directory.svg',
        description: { es: 'IAM y post-explotación', en: 'IAM and post-exploitation' },
      },
      {
        name: 'GitHub',
        icon: '/svg/github.svg',
        description: { es: 'Repos, Actions y CI/CD', en: 'Repos, Actions and CI/CD' },
      },
    ],
  },
  {
    label: { es: 'Hardware / IoT', en: 'Hardware / IoT' },
    techs: [
      {
        name: 'Arduino',
        icon: '/svg/arduino.webp',
        description: { es: 'Microcontroladores', en: 'Microcontrollers' },
      },
      {
        name: 'ESP32',
        icon: '/svg/esp32.webp',
        description: { es: 'Microcontrolador WiFi/BLE', en: 'WiFi/BLE microcontroller' },
      },
      {
        name: 'PlatformIO',
        icon: '/svg/platformio.webp',
        description: { es: 'Toolchain de firmware', en: 'Firmware toolchain' },
      },
      {
        name: 'Raspberry Pi',
        icon: '/svg/raspberry-pi.webp',
        description: { es: 'SBC y servidores', en: 'SBCs and servers' },
      },
      {
        name: 'C++',
        icon: '/svg/cpp.webp',
        description: { es: 'Código embebido', en: 'Embedded code' },
      },
      {
        name: '3D Printing',
        icon: '/svg/3d-printing.webp',
        description: { es: 'Diseño e impresión 3D', en: '3D design and printing' },
      },
      {
        name: 'Redes IoT',
        icon: '/svg/networking.svg',
        description: { es: 'Dispositivos conectados', en: 'Connected devices' },
      },
      {
        name: 'Jetson / CUDA',
        icon: '/svg/gpu-ai.webp',
        description: { es: 'IA acelerada por GPU', en: 'GPU-accelerated AI' },
      },
    ],
  },
  {
    label: { es: 'Ciberseguridad', en: 'Cybersecurity' },
    techs: [
      {
        name: 'Kali Linux',
        icon: '/svg/kali-linux.webp',
        description: { es: 'Pentesting', en: 'Pentesting' },
      },
      {
        name: 'Nmap',
        icon: '/svg/nmap.webp',
        description: { es: 'Reconocimiento de red', en: 'Network reconnaissance' },
      },
      {
        name: 'Burp Suite',
        icon: '/svg/burp-suite.webp',
        description: { es: 'Proxy y análisis web', en: 'Proxy and web analysis' },
      },
      {
        name: 'Metasploit',
        icon: '/svg/metasploit.webp',
        description: { es: 'Explotación y pruebas', en: 'Exploitation and testing' },
      },
      {
        name: 'Wireshark',
        icon: '/svg/wireshark.webp',
        description: { es: 'Análisis de tráfico', en: 'Traffic analysis' },
      },
      {
        name: 'CAIDO',
        icon: '/svg/caido.webp',
        description: { es: 'Seguridad web', en: 'Web security' },
      },
      {
        name: 'bettercap',
        icon: '/svg/bettercap.webp',
        description: { es: 'Manipulación de tráfico', en: 'Traffic manipulation' },
      },
      {
        name: 'WireGuard',
        icon: '/svg/wireguard.webp',
        description: { es: 'VPN segura y ligera', en: 'Secure, lightweight VPN' },
      },
    ],
  },
]

export default function ExpWith({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  const switchCategory = (index: number) => {
    if (index === active) return
    setFadeOut(true)
    setTimeout(() => {
      setActive(index)
      setFadeOut(false)
    }, 150)
  }

  return (
    <section id="tecnologias" className="mt-20 px-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-2">
          {useLocalizedText(locale, 'tecnologiasTitulo')}
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
          {useLocalizedText(locale, 'tecnologiasSubtitulo')}
        </p>
      </div>

      {/* Pestañas de categorías */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat, i) => (
          <button
            data-umami-event={`switch-category-${cat.label.es.toLowerCase()}`}
            key={cat.label.es}
            onClick={() => switchCategory(i)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all cursor-pointer border ${
              active === i
                ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white'
                : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500'
            }`}
          >
            {cat.label[locale]}
            <span className="ml-1.5 text-xs opacity-60">{cat.techs.length}</span>
          </button>
        ))}
      </div>

      {/* Grid de tecnologías */}
      <div
        className={`grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto transition-opacity duration-150 ${
          fadeOut ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {categories[active].techs.map(tech => (
          <div
            key={tech.name}
            className="group flex flex-col items-center gap-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-sm transition-all"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <div className="text-center">
              <p className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {tech.name}
              </p>
              <p className="text-[10px] sm:text-xs text-zinc-400 dark:text-zinc-500 mt-0.5 line-clamp-1">
                {tech.description[locale]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
