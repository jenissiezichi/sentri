import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import type { Txn } from '../lib/mockData'

const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' })

export default function TransactionList({ items }: { items: Txn[] }) {
    return (
        <section className="border-2 border-ink bg-white shadow-hard">
            <h2 className="border-b-2 border-ink px-5 py-4 text-xs font-bold uppercase tracking-widest">
                Recent activity
            </h2>

            <ul>
                {items.map((t) => {
                    const incoming = t.amount > 0
                    return (
                        <li
                            key={t.id}
                            className="flex items-center gap-4 border-b border-line px-5 py-4 last:border-b-0"
                        >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-accent-tint">
                {incoming ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
              </span>

                            <div className="min-w-0 flex-1">
                                <p className="truncate font-bold">{t.name}</p>
                                <p className="text-sm text-muted">{t.date}</p>
                            </div>

                            <p className="font-bold">
                                {incoming ? '+' : '-'}
                                {naira.format(Math.abs(t.amount))}
                            </p>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}