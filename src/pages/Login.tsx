import AuthLayout from "../components/AuthLayout.tsx";
import Field from '../components/Filed.tsx'
import { useState} from 'react'
import type {FormEvent} from 'react'
import {Link} from 'react-router'

type Errors = {email?: string; password?: string}

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState<Errors>({})

    function validate(): Errors{
      const found: Errors = {}
        if (!email.trim()) found.email = 'Enter your email address.'
        else if (!/^\S+@\S+\.\S+$/.test(email)) found.email = "Enter valid email address."
        if (!password) found.password = 'Enter your password'
        return found
    }

    function handleSubmit(e:FormEvent){
        e.preventDefault()
        const found = validate()
        setErrors(found)
        if (Object.keys(found).length > 0) return
        console.log('Valid form for', email)
    }

    return(
        <AuthLayout title="Welcome Back." subtitle="Sign in to continue." trustNote>
           <form onSubmit={handleSubmit} noValidate className="space-y-5">
                   <Field label="Email Address" type="email" placeholder="jenissi@gmail.com"
                          autoComplete="email" value={email} onChange={(e => setEmail(e.target.value))}
                   error={errors.password}
                   />
               <Field label="Password" type="password" placeholder="Enter your password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      error={errors.password} />

               <Link to='/forgot-password' className="block font-semibold text-accent underline">Forgot your password?
               </Link>

               <button type="submit" className="w-full border-2 border-ink bg-accent px-6 py-3 font-bold text-white
               shadow-hard transition active:translate-x-0.75 active:shadow-hard-sm hover:bg-white hover:text-accent active:bg-accent active:text-white
               ">Log in
               </button>

               <p className="text-center">
                   New here?{' '}
                   <Link to='/register' className='font-semibold text-accent underline'>

                   </Link>
               </p>
           </form>
        </AuthLayout>
    )
}