import { Link } from 'react-router'
import { Send } from 'lucide-react'
import BankShell from '../components/BankShell'
import BalanceCard from '../components/BalanceCard'
import TransactionList from "../components/TransactionList.tsx";
import {transactions} from "../lib/mockData.ts";

export default function Home() {
    return (
        <BankShell>
            <div className="grid grid-cols-1 gap-8 p-5 md:grid-cols-2 md:p-8">
                <div>
                    <p className="text-sm font-bold uppercase tracking-widest">Welcome back</p>
                    <h1 className="mt-1 font-display text-4xl tracking-tight">Ngozi.</h1>

                    <div className="mt-6">
                        <BalanceCard balance={450000} />
                    </div>

                    <Link
                        to="/transfer"
                        className="mt-5 flex items-center justify-center gap-2 border-2 border-ink bg-accent px-6 py-3 font-bold text-white shadow-hard transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-hard-sm"
                    >
                        <Send size={20} />
                        Send money
                    </Link>
                </div>

                <TransactionList items={transactions} />
            </div>
        </BankShell>
    )
}
