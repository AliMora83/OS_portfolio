// Desktop furniture: wallpaper, menu bar, desktop icons, widgets and Dock.
import { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { App, apps } from './apps'
import { github, linkedin, profile } from '../data/profile'
import { dateFmt, timeFmt, useNow, useRotate } from '../hooks'
import Avatar from './Avatar'
import GridCanvas from './GridCanvas'
import { FileIcon, FolderIcon, Glyph, GitHubMark, LinkedInMark, paths } from './icons'

export function Wallpaper() {
  return (
    <div aria-hidden className="wallpaper absolute inset-0 overflow-hidden">
      <GridCanvas />
    </div>
  )
}

export function MenuBar() {
  const now = useNow()
  const item = 'rounded px-2 py-0.5 hover:bg-brand/10'
  return (
    <header className="absolute inset-x-0 top-0 z-40 flex h-7 items-center gap-1 border-b border-brand/10 bg-paper/75 px-3 text-[13px] text-ink backdrop-blur-xl">
      <Link to="/" aria-label="Home" className="mr-1 grid h-5 w-6 place-items-center rounded bg-brand text-[10px] font-extrabold text-ochre">
        {profile.initials}
      </Link>
      <Link to="/about" className={`${item} font-bold`}>
        {profile.name}
      </Link>
      <nav aria-label="Menu" className="flex">
        <Link to="/projects" className={item}>Projects</Link>
        <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className={item}>Résumé</a>
        <Link to="/contact" className={item}>Contact</Link>
        <Link to="/plain" className={item}>Plain view</Link>
      </nav>
      <div className="ml-auto flex items-center gap-3">
        {profile.availability && (
          <span className="hidden items-center gap-1.5 lg:flex">
            <span className="h-2 w-2 rounded-full bg-ochre shadow-[0_0_0_3px_rgba(227,162,43,.25)]" />
            {profile.availability}
          </span>
        )}
        <time className="tabular-nums" dateTime={now.toISOString()}>
          {dateFmt.format(now)} {timeFmt.format(now)}
        </time>
      </div>
    </header>
  )
}

function DeskIcon({ children, label, to, href }: { children: ReactNode; label: string; to?: string; href?: string }) {
  const cls =
    'group flex w-[92px] flex-col items-center gap-1 rounded-lg p-1.5 text-center outline-none focus-visible:bg-brand/10'
  const inner = (
    <>
      <span className="grid h-16 place-items-center drop-shadow-[0_4px_8px_rgba(46,16,101,.18)] transition-transform group-hover:-translate-y-0.5">
        {children}
      </span>
      <span className="rounded px-1 text-[12.5px] font-medium leading-tight text-ink group-hover:bg-brand/10 group-focus-visible:bg-brand group-focus-visible:text-paper">
        {label}
      </span>
    </>
  )
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link to={to!} className={cls}>
      {inner}
    </Link>
  )
}

export function DesktopIcons() {
  return (
    <nav aria-label="Desktop" className="absolute right-4 top-10 z-10">
      <ul className="flex flex-col gap-2">
        <li>
          <DeskIcon label="Résumé.pdf" href={profile.resumeUrl}>
            <FileIcon size={60} band="#e3a22b" label="PDF" sub="CV" />
          </DeskIcon>
        </li>
        <li>
          <DeskIcon label="Projects" to="/projects">
            <FolderIcon size={64} glyph={paths.doc} />
          </DeskIcon>
        </li>
        <li>
          <DeskIcon label="About Me" to="/about">
            <FolderIcon size={64} glyph={paths.person} />
          </DeskIcon>
        </li>
        <li>
          <DeskIcon label="Toolkit" to="/toolkit">
            <FolderIcon size={64} glyph={paths.pencil} />
          </DeskIcon>
        </li>
      </ul>
    </nav>
  )
}

function Widget({ children, label, className = '' }: { children: ReactNode; label: string; className?: string }) {
  return (
    <section
      aria-label={label}
      className={`rounded-[20px] border border-brand/10 bg-paper/85 p-4 text-ink shadow-[0_10px_30px_-14px_rgba(46,16,101,.35)] backdrop-blur-xl ${className}`}
    >
      {children}
    </section>
  )
}

export function ProfileWidget() {
  return (
    <Widget label="About Ali">
      <div className="flex items-center gap-3">
        <Avatar size={52} />
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold leading-tight tracking-tight">{profile.name}</h1>
          <p className="text-[13px] text-muted">Johannesburg · SAST, UTC+2</p>
        </div>
      </div>
      <p className="mt-3 text-[15px] font-medium leading-snug">{profile.tagline}</p>
      {profile.availability && (
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ochre/15 px-2.5 py-1 text-[12.5px] font-semibold text-[#7a4f08]">
          <span className="h-1.5 w-1.5 rounded-full bg-ochre" />
          {profile.availability}
        </p>
      )}
      <div className="mt-3 flex gap-2">
        <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="rounded-lg bg-ochre px-3 py-1.5 text-sm font-semibold text-ink hover:brightness-105">
          Résumé
        </a>
        {profile.email && (
          <a href={`mailto:${profile.email}`} className="rounded-lg bg-brand/10 px-3 py-1.5 text-sm font-semibold text-brand hover:bg-brand/15">
            Email me
          </a>
        )}
      </div>
    </Widget>
  )
}

export function NowBuildingWidget() {
  const i = useRotate(profile.nowBuilding.length)
  return (
    <Widget label="Now building">
      <p className="text-[11px] font-bold uppercase tracking-wider text-brand">Now building</p>
      <p className="mt-1 min-h-[2.6em] text-[17px] font-semibold leading-snug" aria-live="polite">
        {profile.nowBuilding[i]}
      </p>
      <div className="mt-2 flex gap-1" aria-hidden>
        {profile.nowBuilding.map((_, n) => (
          <span key={n} className={`h-1 rounded-full transition-all ${n === i ? 'w-5 bg-brand' : 'w-1.5 bg-brand/20'}`} />
        ))}
      </div>
    </Widget>
  )
}

export function GitHubWidget() {
  if (!github) return null
  return (
    <Widget label="GitHub">
      <a href={github.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-paper">
          <GitHubMark size={22} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">GitHub</span>
          <span className="block font-semibold">@{github.handle}</span>
        </span>
        <Glyph d={paths.external} size={16} stroke={2.2} />
      </a>
    </Widget>
  )
}

export function Widgets() {
  return (
    <aside aria-label="Widgets" className="absolute left-4 top-10 z-10 hidden w-[284px] flex-col gap-3 xl:flex">
      <ProfileWidget />
      <NowBuildingWidget />
      <GitHubWidget />
    </aside>
  )
}

export function AppTile({ glyph, tile, color, size = 52, children }: { glyph?: string; tile: string; color: string; size?: number; children?: ReactNode }) {
  return (
    <span
      className="grid place-items-center rounded-[24%] border border-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_4px_10px_-2px_rgba(46,16,101,.5)]"
      style={{ width: size, height: size, background: tile, color }}
    >
      {children ?? (glyph && <Glyph d={glyph} size={size * 0.55} stroke={2} />)}
    </span>
  )
}

export const AppIcon = ({ app, size }: { app: App; size?: number }) => (
  <AppTile glyph={app.glyph} tile={app.tile} color={app.ink} size={size} />
)

export const CvTile = ({ size = 52 }: { size?: number }) => (
  <AppTile tile="linear-gradient(160deg,#fff,#e9ecf5)" color="#b7791f" size={size}>
    <span className="font-extrabold" style={{ fontSize: size * 0.29 }}>CV</span>
  </AppTile>
)

export const GitHubTile = ({ size = 52 }: { size?: number }) => (
  <AppTile tile="linear-gradient(160deg,#4c1d95,#2e1065)" color="#fff" size={size}>
    <GitHubMark size={size * 0.52} />
  </AppTile>
)

export const LinkedInTile = ({ size = 52 }: { size?: number }) => (
  <AppTile tile="linear-gradient(160deg,#2d7fd3,#0a5bb0)" color="#fff" size={size}>
    <LinkedInMark size={size * 0.48} />
  </AppTile>
)

function DockItem({ label, active, onClick, href, children }: { label: string; active?: boolean; onClick?: () => void; href?: string; children: ReactNode }) {
  const cls = 'group relative flex flex-col items-center outline-none'
  const body = (
    <>
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-ink/90 px-2 py-0.5 text-xs text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {label}
      </span>
      <span className="transition-transform duration-150 group-hover:-translate-y-1.5 group-hover:scale-110 group-focus-visible:-translate-y-1.5 group-focus-visible:scale-110">
        {children}
      </span>
      <span aria-hidden className={`mt-1 h-1 w-1 rounded-full ${active ? 'bg-ink/60' : 'bg-transparent'}`} />
    </>
  )
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={cls}>
      {body}
    </a>
  ) : (
    <button onClick={onClick} aria-label={label} aria-current={active ? 'page' : undefined} className={cls}>
      {body}
    </button>
  )
}

export function Dock({ activeId }: { activeId?: string }) {
  const navigate = useNavigate()
  return (
    <nav aria-label="Dock" className="absolute inset-x-0 bottom-2 z-40 flex justify-center">
      <ul className="flex items-end gap-2 rounded-[24px] border border-brand/10 bg-paper/70 px-2.5 pb-1 pt-2.5 shadow-[0_20px_50px_-16px_rgba(46,16,101,.4)] backdrop-blur-xl">
        {apps.map((a) => (
          <li key={a.id}>
            <DockItem label={a.label} active={activeId === a.id} onClick={() => navigate(activeId === a.id ? '/desktop' : `/${a.id}`)}>
              <AppIcon app={a} />
            </DockItem>
          </li>
        ))}
        <li>
          <DockItem label="Résumé.pdf" href={profile.resumeUrl}>
            <CvTile />
          </DockItem>
        </li>
        <li aria-hidden className="mx-1 mb-3 h-10 w-px self-center bg-brand/15" />
        {github && (
          <li>
            <DockItem label="GitHub" href={github.url}>
              <GitHubTile />
            </DockItem>
          </li>
        )}
        {linkedin && (
          <li>
            <DockItem label="LinkedIn" href={linkedin.url}>
              <LinkedInTile />
            </DockItem>
          </li>
        )}
      </ul>
    </nav>
  )
}
