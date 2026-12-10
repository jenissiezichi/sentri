import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Link } from 'react-router'
import { AlertCircle } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Filed.tsx'
import PasswordChecklist from '../components/PasswordChecklist'
import { rules } from '../lib/passwordRules'

type Values = {
    name: string
    email: string
    phone: string
    password: string
    confirm: string
    terms: boolean
}
type Errors = Partial<Record<keyof Values, string>>

function validate(v: Values): Errors {
    const e: Errors = {}
    if (v.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!v.email.trim()) e.email = 'Enter your email address.'
    else if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.'
    if (!/^(\+234|0)[789]\d{9}$/.test(v.phone.replace(/\s/g, '')))
        e.phone = 'Enter a Nigerian number, like +234 801 234 5678.'
    if (!rules.every((rule) => rule.test(v.password)))
        e.password = 'Your password needs to meet all the rules below.'
    if (!v.confirm) e.confirm = 'Confirm your password.'
    else if (v.confirm !== v.password) e.confirm = "Passwords don't match."
    if (!v.terms) e.terms = 'You need to agree to continue.'
    return e
}

export default function Register() {
    const [values, setValues] = useState<Values>({
        name: '', email: '', phone: '', password: '', confirm: '', terms: false,
    })
    const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
    const [submitted, setSubmitted] = useState(false)

    const errors = validate(values)

    function set<K extends keyof Values>(field: K, value: Values[K]) {
        setValues({ ...values, [field]: value })
    }
    function touch(field: keyof Values) {
        setTouched({ ...touched, [field]: true })
    }
    const show = (field: keyof Values) =>
        touched[field] || submitted ? errors[field] : undefined

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault()
        setSubmitted(true)
        if (Object.keys(errors).length > 0) return
        console.log('Valid form for', values.email)
    }

    return (
        <AuthLayout title="Create an account." subtitle="Join Sentri in just a few steps.">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <Field
                    label="Full name"
                    placeholder="e.g. Adaeze Okafor"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => set('name', e.target.value)}
                    onBlur={() => touch('name')}
                    error={show('name')}
                />
                <Field
                    label="Email address"
                    type="email"
                    placeholder="you@domain.com"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => set('email', e.target.value)}
                    onBlur={() => touch('email')}
                    error={show('email')}
                />
                <Field
                    label="Phone number"
                    type="tel"
                    placeholder="+234 801 234 5678"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    onBlur={() => touch('phone')}
                    error={show('phone')}
                />
                <Field
                    label="Password"
                    type="password"
                    placeholder="Create a password"
                    autoComplete="new-password"
                    value={values.password}
                    onChange={(e) => set('password', e.target.value)}
                    onBlur={() => touch('password')}
                    error={show('password')}
                />
                <PasswordChecklist password={values.password} />
                <Field
                    label="Confirm password"
                    type="password"
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    value={values.confirm}
                    onChange={(e) => set('confirm', e.target.value)}
                    onBlur={() => touch('confirm')}
                    error={show('confirm')}
                />
                <div>
                    <label className="flex items-start gap-3 text-sm">
                        <input
                            type="checkbox"
                            checked={values.terms}
                            onChange={(e) => set('terms', e.target.checked)}
                            onBlur={() => touch('terms')}
                            className="mt-0.5 h-5 w-5 shrink-0 accent-accent"
                        />
                        <span>I agree to the Terms of Service and Privacy Policy.</span>
                    </label>
                    {show('terms') && (
                        <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-blocked">
                            <AlertCircle size={16} />
                            {show('terms')}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full border-2 border-ink bg-accent px-6 py-3 font-bold text-white shadow-hard transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-hard-sm"
                >
                    Create account
                </button>

                <p className="text-center">
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-accent underline">
                        Log in
                    </Link>
                </p>
            </form>
        </AuthLayout>
    )
}