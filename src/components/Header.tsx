import{useState} from 'react'
import {Menu, X} from "lucide-react"
import {Link} from "react-router"
const links = [
    {label: "How it works", href:"#how-it-works"}, {label:"Checks", href: "#checks"},
    {label:"Purge", href:"#purge"}, {label:"For banks", href:"#api"}
]
export default function Header() {
    const [open, setOpen] = useState(false);
    return (
        <header className="relative flex items-center justify-between border-b-2 border-ink px-6 py-4">
            <a href="/" className="font-display text-3xl tracking-tight">
                sentri<span className="text-accent">.</span>
            </a>

            <nav className="hidden gap-8 font-semibold md:flex">
                {links.map((link) => (
                    <a key={link.label} href={link.href} className="hover:text-accent">
                        {link.label}
                    </a>
                ))}

            </nav>

            <div className="flex items-center gap-3">

               <Link to="/login">
                   <button
                       className="border-2 border-ink bg-accent px-5 py-2 font-bold text-white shadow-hard transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-hard-sm hidden md:block">
                       Get started
                   </button>
               </Link>
                <button
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    className="border-2 border-ink bg-white p-2 md:hidden"
                >
                    {open ? <X size={22}/> : <Menu size={22}/>}
                </button>
            </div>

            {open && (
                <nav
                    className="absolute left-0 right-0 top-full z-50 flex flex-col border-b-2 border-ink bg-paper md:hidden">
                    {links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="border-t-2 border-ink px-6 py-4 font-bold hover:bg-accent-tint"
                        >
                            {link.label}
                        </a>
                    ))}
                    <Link to="/login">
                        <button
                            className="border-2 border-ink bg-accent px-5 py-2 font-bold text-white shadow-hard transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-hard-sm">
                            Get started
                        </button>
                    </Link>
                </nav>
            )}
        </header>
    )
}