import {Link} from "react-router"
import type {ReactNode} from "react";
import {ShieldCheck, Clock} from "lucide-react";

type Props = {
    title: string
    subtitle: string
    children: ReactNode
    trustNote?: boolean
}

export default function AuthLayout({title, subtitle, children, trustNote= false}: Props) {
    return (
        <main className="grid min-h-screen md:grid-cols-2">
            <aside className="hidden flex-col justify-between border-r-2 border-ink bg-ink p-12 text-paper md:flex">
                <Link to="/" className="font-display text-3xl tracking-tight">
                    sentri<span className="text-accent">.</span>
                </Link>

                <div>
                    <h2 className="font-display text-5xl leading-[1.05] tracking-tight">
                        Fraud stops here. Your money moves forward.
                    </h2>

                    <div className="mt-8 max-w-xs border-2 border-paper bg-white p-5 text-ink shadow-[5px_5px_0_#F5F2E9]">
                        <p className="text-xs font-bold uppercase tracking-widest text-muted">Example</p>
                        <p className="mt-1 font-display text-2xl">₦480,000</p>
                        <div className="mt-3 inline-flex items-center gap-2 border-2 border-ink bg-held px-3 py-1 font-bold">
                            <Clock size={18} />
                            Held
                        </div>
                        <p className="mt-3 text-sm">New device and an unusually large amount.</p>
                    </div>
                </div>

                <p className="text-sm text-paper/70">
                    Every transfer checked. Every decision explained.
                </p>
            </aside>

            <div className="flex items-center justify-center bg-paper px-4 py-10">
                <div className="w-full max-w-md border-2 border-ink bg-white shadow-hard">
                    <div className="h-3 border-b-2 border-ink bg-accent" />

                    <div className="p-6 md:p-10">
                        <Link to="/" className="font-display text-3xl tracking-tight md:hidden">
                            sentri<span className="text-accent">.</span>
                        </Link>

                        <h1 className="mt-6 font-display text-4xl leading-tight tracking-tight md:mt-0">
                            {title}
                        </h1>
                        <p className="mt-2 text-lg">{subtitle}</p>

                        <div className="mt-6">{children}</div>

                        {trustNote && (
                            <p className="mt-2 flex items-start gap-3 border-t-2 border-line pt-5 text-sm">
                                <ShieldCheck size={20} className="shrink-0" />
                                We note the device and location you log in from, to help protect your account.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}