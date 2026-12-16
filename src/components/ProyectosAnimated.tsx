import { useState, useCallback, useMemo } from 'react'
import ProyectoCard from '@/components/proyectoCards'
import { useLocalizedText, type Locale } from '@/i18n/text'

interface Proyecto {
  slug: string
  title: string
  description: string
  heroImage?: string
  githubRepo?: string
  demoLink?: string
  route?: string
  tags: string[]
  pubDate: Date
}

interface Props {
  proyectos: Proyecto[]
  allTags: string[]
  locale: Locale
}

export default function ProyectosAnimated({ proyectos, allTags, locale }: Props) {
  const [activeTags, setActiveTags] = useState<string[]>([])

  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    allTags.forEach(tag => {
      counts[tag] = proyectos.filter(p => p.tags.includes(tag)).length
    })
    return counts
  }, [proyectos, allTags])

  const toggleTag = useCallback((tag: string) => {
    setActiveTags(prev => (prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]))
  }, [])

  const filtered = useMemo(() => {
    if (activeTags.length === 0) return proyectos
    return proyectos.filter(p => p.tags.some(t => activeTags.includes(t)))
  }, [proyectos, activeTags])

  return (
    <section id="proyectos" className="mt-20 px-4">
      {/* Encabezado */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-2">
          {useLocalizedText(locale, 'proyectosTitulo')}
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
          {useLocalizedText(locale, 'proyectosSubtitulo')}
        </p>
      </div>

      {/* Filtros por tag */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        <button
          onClick={() => setActiveTags([])}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all cursor-pointer border ${
            activeTags.length === 0
              ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white'
              : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500'
          }`}
        >
          {useLocalizedText(locale, 'todos')}
          <span className="ml-1.5 text-xs opacity-60">{proyectos.length}</span>
        </button>
        {allTags.map(tag => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all cursor-pointer border ${
              activeTags.includes(tag)
                ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white'
                : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500'
            }`}
          >
            {tag}
            <span className="ml-1.5 text-xs opacity-60">{tagCounts[tag]}</span>
          </button>
        ))}
      </div>

      {/* Grid de proyectos */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-zinc-400 dark:text-zinc-500 text-lg font-medium">
            {useLocalizedText(locale, 'sinProyectos')}
          </p>
          <p className="text-zinc-400/70 dark:text-zinc-500/70 text-sm mt-1">
            {useLocalizedText(locale, 'pruebaFiltros')}
          </p>
          <button
            onClick={() => setActiveTags([])}
            className="mt-4 text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white underline cursor-pointer transition-colors"
          >
            {useLocalizedText(locale, 'limpiarFiltros')}
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">
            {useLocalizedText(locale, 'mostrando', {
              shown: filtered.length,
              total: proyectos.length,
            })}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-6xl mx-auto">
            {filtered.map(proyecto => (
              <ProyectoCard
                key={proyecto.slug}
                title={proyecto.title}
                photo={proyecto.heroImage ?? ''}
                repo={proyecto.githubRepo ?? ''}
                demolink={proyecto.demoLink ?? ''}
                route={proyecto.route ?? ''}
                tags={proyecto.tags}
                pubDate={proyecto.pubDate}
                description={proyecto.description}
                locale={locale}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
