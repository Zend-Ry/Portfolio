import { todaysTheme } from '../theme'

export default function Footer() {
  return (
    <footer className="wrap flex justify-between gap-2 pt-6 pb-12 font-mono text-[13px] leading-[1.35] text-muted max-lg:flex-col">
      <p>© {new Date().getFullYear()} Riley Daigle</p>
      <p>Today's colour: {todaysTheme().label} · changes daily</p>
    </footer>
  )
}
