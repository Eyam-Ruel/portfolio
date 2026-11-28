import { createInertiaApp } from '@inertiajs/react'
import AdminLayout from './layouts/AdminLayout'

/*
| Point d'entrée Inertia, client et SSR : le plugin @inertiajs/vite résout les pages depuis ./Pages.
| L'appel doit rester une instruction nue pour que le plugin le détecte.
| Admin/* utilise AdminLayout ; les pages publiques intègrent SiteLayout, qui a besoin de leurs props.
*/
createInertiaApp({
  title: (title) => title || 'Portfolio',
  layout: (name) => (name.startsWith('Admin/') ? AdminLayout : null),
  progress: { color: '#29d129' },
})
