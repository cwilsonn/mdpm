type DocResult = { slug: string; project: string | null; title: string; excerpt: string }

const SESSION_NOTES_RE = /-session-notes$/

/**
 * mdpm's groups in the package's command palette (⌘K): projects, tasks and docs. Call once, from app.vue.
 * The palette lives in the layout, so anything it awaited would delay every page and be serialised into every
 * page's payload: the lists load in the browser when it first opens and refresh on later opens. Docs are searched
 * on the server as the user types (full text, not just titles), so that group skips the palette's own filter.
 */
export function usePaletteSearch() {
  const { register, open, searchTerm } = useCommandPalette()

  const lazy = { server: false, immediate: false } as const
  const { data: tasks, execute: loadTasks } = useAsyncData('search-tasks', () => $fetch('/api/tasks'), lazy)
  const { data: projects, execute: loadProjects } = useAsyncData('search-projects', () => $fetch('/api/projects'), lazy)
  const { data: allDocs, execute: loadDocs } = useAsyncData('search-docs', () => $fetch<DocResult[]>('/api/docs'), lazy)

  watch(open, (isOpen) => {
    if (isOpen) void Promise.all([loadTasks(), loadProjects(), loadDocs()])
  })

  const docResults = ref<DocResult[]>([])
  const docsLoading = ref(false)
  let debounceTimer: ReturnType<typeof setTimeout> | null = null

  watch(searchTerm, (q) => {
    if (debounceTimer) clearTimeout(debounceTimer)
    if (!q.trim()) {
      docResults.value = []
      docsLoading.value = false
      return
    }
    docsLoading.value = true
    debounceTimer = setTimeout(async () => {
      try {
        docResults.value = await $fetch<DocResult[]>('/api/search/docs', { query: { q } })
      }
      finally {
        docsLoading.value = false
      }
    }, 200)
  })

  const projectTitleOfSlug = (slug: string) =>
    projects.value?.find(p => slugFromPath(p.path) === slug)?.title ?? slug

  const docRoute = (doc: DocResult) =>
    doc.project ? `/projects/${doc.project}/docs/${doc.slug}` : `/docs/${doc.slug}`

  const activeDocs = computed(() => searchTerm.value.trim()
    ? docResults.value
    : (allDocs.value ?? []).filter(d => !SESSION_NOTES_RE.test(d.slug)))

  register('mdpm', () => [
    {
      id: 'projects',
      label: 'Projects',
      items: (projects.value ?? []).map(p => ({
        id: p.path,
        label: p.title,
        icon: p.icon || 'i-lucide-folder',
        to: `/projects/${slugFromPath(p.path)}`,
      })),
    },
    {
      id: 'tasks',
      label: 'Tasks',
      items: (tasks.value ?? []).map(t => ({
        id: t.path,
        label: t.title,
        suffix: projectTitleOfSlug(projectSlugFromPath(t.path)),
        icon: 'i-lucide-check-square',
        to: `/projects/${projectSlugFromPath(t.path)}/tasks/${slugFromPath(t.path)}`,
      })),
    },
    {
      id: 'docs',
      label: 'Docs',
      ignoreFilter: true,
      items: activeDocs.value.map(d => ({
        id: `doc:${d.project}:${d.slug}`,
        label: d.title,
        description: d.excerpt,
        suffix: d.project ? projectTitleOfSlug(d.project) : undefined,
        icon: 'i-lucide-file-text',
        to: docRoute(d),
      })),
    },
  ], { loading: () => docsLoading.value })
}
