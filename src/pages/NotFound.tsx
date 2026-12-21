import Nav from '../components/Nav'
import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <main>
      <Nav />
      <div className="wrap flex flex-col items-start gap-6 py-32">
        <p className="eyebrow text-sm tracking-[3px] text-accent">404</p>
        <h1 className="font-title text-5xl font-bold">Page not found</h1>
        <Button href="/" icon="arrowRight">Back home</Button>
      </div>
    </main>
  )
}
