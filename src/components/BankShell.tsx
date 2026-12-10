import type { ReactNode } from 'react'
import { NavLink } from 'react-router'

const links = [
    { label: 'Home', to: '/home' },
    { label: 'Transfer', to: '/transfer' },
]

export default function BankShell({ children }: { children: ReactNode }) {
    return (
        <main className="min-h-screen bg-paper">
            <header className="border-b-2 border-ink">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="font-display text-2xl tracking-tight">
            sentri<span className="text-accent">.</span>
          </span>

                    <nav className="hidden gap-6 font-semibold md:flex">
                        {links.map(({ label, to }) => (
                            <NavLink
                                key={to}
                                to={to}
                                className={({ isActive }) =>
                                    isActive ? 'border-b-2 border-accent text-accent' : 'hover:text-accent'
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <span className="hidden text-sm font-semibold md:inline">Ngozi</span>
                        <span className="text-sm font-bold uppercase tracking-widest">Northgate Bank</span>
                    </div>
                </div>
            </header>

            <div className="mx-auto max-w-md md:max-w-6xl">{children}</div>
        </main>
    )
}