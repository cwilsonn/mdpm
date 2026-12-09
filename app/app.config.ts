export default defineAppConfig({
  brand: { name: '.mdpm', icon: 'i-lucide-square-check-big', to: '/projects', ui: { name: 'font-mono' } },
  commandPalette: { placeholder: 'Search projects, tasks, and docs…' },
  ui: {
    colors: {
      primary: 'emerald',
      secondary: 'indigo',
      neutral: 'mist',
    },
  }
})
