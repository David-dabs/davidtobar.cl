import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-xs text-mist sm:flex-row sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="font-mono">davidtobar.cl</p>
      </div>
    </footer>
  )
}
