import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' })

export default function BalanceCard({ balance }: { balance: number }) {
    const [hidden, setHidden] = useState(false)

    return (
        <div className="border-2 border-ink bg-white p-4 shadow-hard">
            <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-widest">Available balance</p>
                <button
                    type="button"
                    onClick={() => setHidden(!hidden)}
                    aria-label={hidden ? 'Show balance' : 'Hide balance'}
                >
                    {hidden ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
            </div>
            <p className="mt-1 font-display text-3xl">{hidden ? '₦ ••••••' : naira.format(balance)}</p>
        </div>
    )
}
