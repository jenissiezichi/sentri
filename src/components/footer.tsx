const columns = [
    {title: "Products",
    links: [{label: "How it works", href:"#how-it-works"}, {label:"The verdicts", href:"#checks"}, {label:"Meet Purge", href:"#purge"}
    ]}
    ,{
    title: "For",
        links: [{label:"Customers", href:"#"}, {label:"Banks", href:"#"}, {label:"Fintech", href:"#"}]
    },
    {
        title:"Developers",
        links: [
            {label:"Docs", href:"#"}, {label:"API",href:"#api"}, {label:"Status", href:"#"}
        ]
    }
]
export default function footer(){
    return (
        <footer className="mt-16 border-t-2 border-ink bg-ink text-paper">
            <div className="mx-auto max-w-6xl px-6 py-12">

                <div className="gap-19 md:grid-cols-4 grid">
<div>
    <a href="/" className="font-display text-3xl tracking-tight">sentri<span className="text-accent">.</span></a>
    <p className="mt-3 max-w-xs text-paper/70">Fraud stops here. Every transfer checked, every decision explained in plain English</p>
</div>

                {columns.map((col) => (
                    <div key={col.title}>
                        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                            <span className="h-3 w-3 bg-accent"/>
                                {col.title}
                        </p>
                        <ul className="mt-4 space-y-3">
                        {col.links.map((link) => (
                            <li key={link.label}>
                                <a href={link.href} className="block text-paper/80 hover:text-accent">{link.label}</a>
                            </li>
                        ))}
                        </ul>
                    </div>
                ))}
            </div>
                <div className="mt-12 flex flex-col gap-2 border-t-2 border-paper/20 pt-6 text-sm text-paper/60 md:flex-row md:justify-between">
                    <p>&copy; 2026 sentri. All rights reserved.</p>
                    <p>Built by Ezichi Jenissi</p>

                </div>
            </div>
        </footer>
    )
}