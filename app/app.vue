<script setup lang="ts">
usePaletteSearch()

// Sidebar navigation: fixed entries plus every project, so it is fetched (the package's menu renders it).
const { data: projects } = await useAsyncData('sidebar-projects', () =>
  $fetch<Project[]>('/api/projects').then(list => [...list].sort((a, b) => a.title.localeCompare(b.title))),
)

const navigation = computed(() => [
  { label: 'Inbox', icon: 'i-lucide-inbox', to: '/inbox' },
  { label: 'Docs', icon: 'i-lucide-book-open', to: '/docs' },
  {
    label: 'Projects',
    icon: 'i-lucide-notebook',
    to: '/projects',
    ...(projects.value?.length
      ? {
          defaultOpen: true,
          children: projects.value.map(p => ({
            label: p.title,
            icon: p.icon || 'i-lucide-folder',
            to: `/projects/${slugFromPath(p.path)}`,
          })),
        }
      : {}),
  },
])
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator color="var(--ui-primary)" :height="2" :duration="8000" :throttle="0" />
    <NuxtRouteAnnouncer />
    <NuxtLayout name="dashboard">
      <template #sidebar="{ collapsed }">
        <AppSidebarMenu :collapsed="collapsed" :items="navigation" />
      </template>
      <template #sidebar-footer="{ collapsed }">
        <ExportMenu :collapsed="collapsed" />
        <AppSidebarFooter :collapsed="collapsed" />
      </template>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
