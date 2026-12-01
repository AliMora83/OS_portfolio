import { ComponentType } from 'react'
import About from './windows/About'
import Projects, { Clients } from './windows/Projects'
import Services from './windows/Services'
import Skills from './windows/Skills'
import Contact from './windows/Contact'
import { paths } from './icons'

export type App = {
  id: string
  title: string
  label: string
  glyph: string
  // Tile background and glyph colour
  tile: string
  ink: string
  Body: ComponentType
}

export const apps: App[] = [
  { id: 'projects', title: 'Projects', label: 'Projects', glyph: paths.folder, tile: 'linear-gradient(160deg,#8b5cf6,#5b21b6)', ink: '#fff', Body: Projects },
  { id: 'clients', title: 'Clients', label: 'Clients', glyph: paths.users, tile: 'linear-gradient(160deg,#a78bfa,#6d28d9)', ink: '#fff', Body: Clients },
  { id: 'about', title: 'About Ali', label: 'About', glyph: paths.person, tile: 'linear-gradient(160deg,#ffffff,#ece8f5)', ink: '#5b21b6', Body: About },
  { id: 'services', title: 'Services', label: 'Services', glyph: paths.briefcase, tile: 'linear-gradient(160deg,#f6c45e,#e3a22b)', ink: '#3b2a06', Body: Services },
  { id: 'toolkit', title: 'Toolkit', label: 'Toolkit', glyph: paths.pencil, tile: 'linear-gradient(160deg,#4c1d95,#2e1065)', ink: '#c4b5fd', Body: Skills },
  { id: 'contact', title: 'Contact', label: 'Mail', glyph: paths.mail, tile: 'linear-gradient(160deg,#c4b5fd,#8b5cf6)', ink: '#fff', Body: Contact },
]

export const findApp = (id?: string) => apps.find((a) => a.id === id)

