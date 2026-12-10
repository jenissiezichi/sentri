import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import BankShell from '../components/BankShell'
import BalanceCard from '../components/BalanceCard'
import Field from '../components/Filed.tsx'
import SelectField from '../components/SelectField'
import { Loader2 } from 'lucide-react'
import ProtectedPanel from '../components/ProtectedPanel'
import { wait } from '../lib/Testapi.ts'

const BALANCE = 450000
const banks = ['Northgate Bank', 'Harbor Trust Bank', 'Lagoon Microfinance', 'Savannah Bank', 'Crestline Bank']

type Values = { bank: string; account: string; amount: string; narration: string }
type Errors = Partial<Record<keyof Values, string>>

function validate(v: Values): Errors {
    const e: Errors = {}
    if (!v.bank) e.bank = 'Choose a bank.'
    if (!/^\d{10}$/.test(v.account)) e.account = 'Enter a valid 10-digit account number.'

    const amount = Number(v.amount.replace(/,/g, ''))
    if (!v.amount) e.amount = 'Enter an amount.'
    else if (!Number.isFinite(amount) || amount <= 0) e.amount = 'Enter an amount above zero.'
    else if (amount > BALANCE) e.amount = 'That is more than your balance.'

    if (v.narration.length > 60) e.narration = 'Keep it under 60 characters.'
    return e
}

export default function Transfer() {
    const [values, setValues] = useState<Values>({ bank: '', account: '', amount: '', narration: '' })
    const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
    const [submitted, setSubmitted] = useState(false)
    const [checking, setChecking] = useState(false)

    const errors = validate(values)

    function set(field: keyof Values, value: string) {
        setValues({ ...values, [field]: value })
    }
    function touch(field: keyof Values) {
        setTouched({ ...touched, [field]: true })
    }
    const show = (field: keyof Values) => (touched[field] || submitted ? errors[field] : undefined)

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        if (checking) return
        setSubmitted(true)
        if (Object.keys(errors).length > 0) return

        setChecking(true)
        await wait(2000)
        setChecking(false)
        console.log('Transfer checked:', values.bank, values.account, values.amount)
    }
    return (
        <BankShell>
            <div className="p-5 md:mx-auto md:max-w-xl md:p-8">
                <Link to="/home" className="inline-flex items-center gap-2 font-semibold">
                    <ArrowLeft size={20} />
                    Transfer money
                </Link>

                <h1 className="mt-6 font-display text-4xl tracking-tight">Send money.</h1>
                <p className="mt-2 text-lg">Make a transfer with confidence.</p>

                <div className="mt-6">
                    <BalanceCard balance={BALANCE} />
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <SelectField
                        label="Recipient bank"
                        placeholder="Select bank"
                        options={banks}
                        value={values.bank}
                        onChange={(e) => set('bank', e.target.value)}
                        onBlur={() => touch('bank')}
                        error={show('bank')}
                    />
                    <Field
                        label="Account number"
                        inputMode="numeric"
                        placeholder="Enter 10-digit account number"
                        value={values.account}
                        onChange={(e) => set('account', e.target.value.replace(/\D/g, '').slice(0, 10))}
                        onBlur={() => touch('account')}
                        error={show('account')}
                    />
                    <Field
                        label="Amount (₦)"
                        inputMode="decimal"
                        placeholder="Enter amount"
                        value={values.amount}
                        onChange={(e) => set('amount', e.target.value.replace(/[^\d.,]/g, ''))}
                        onBlur={() => touch('amount')}
                        error={show('amount')}
                    />
                    <Field
                        label="Narration (optional)"
                        placeholder="What's this payment for?"
                        value={values.narration}
                        onChange={(e) => set('narration', e.target.value)}
                        onBlur={() => touch('narration')}
                        error={show('narration')}
                    />

                    <ProtectedPanel checking={checking} />

                    <button
                        type="submit"
                        disabled={checking}
                        className="flex w-full items-center justify-center gap-2 border-2 border-ink bg-accent px-6 py-3 font-bold text-white shadow-hard transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-hard-sm disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {checking ? (
                            <>
                                <Loader2 size={20} className="animate-spin motion-reduce:animate-none" />
                                Processing...
                            </>
                        ) : (
                            <>
                                Continue to transfer
                                <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </form>
            </div>
        </BankShell>
    )
}
