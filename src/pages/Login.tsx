import AuthLayout from "../components/AuthLayout.tsx";
import Field from '../components/Filed.tsx'
import { useState} from 'react'
import type {SubmitEvent} from 'react'
import {Link} from 'react-router'
import {Loader2} from "lucide-react";
import FormAlert from "../components/FormAlert.tsx";
import {fakeLogin} from "../lib/Testapi.ts";

type Errors = {email?: string; password?: string}

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [touched, setTouched] = useState({email: false, password: false})
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [formErrors, setFormErrors] = useState('')

    function validate(): Errors{
      const found: Errors = {}
        if (!email.trim()) found.email = 'Enter your email address.'
        else if (!/^\S+@\S+\.\S+$/.test(email)) found.email = "Enter valid email address."
        if (!password) found.password = 'Enter your password'
        return found
    }
    const errors = validate()
    const show = (field:keyof Errors)=> (touched[field] || submitted ? errors[field] : undefined)

  async function handleSubmit(e:SubmitEvent) {
        e.preventDefault()
      setSubmitted(true)
      setFormErrors('')
      if (Object.keys(errors).length > 0) return

      setLoading(true)
      const ok = await fakeLogin(email, password)
      setLoading(false)

      if (!ok) {
          setFormErrors('Email or password is incorrect.')
      }
      console.log("Logged in as", email)

  }
    return(
        <AuthLayout title="Welcome Back." subtitle="Sign in to continue." trustNote>
           <form onSubmit={handleSubmit} noValidate className="space-y-5">
                   <Field label="Email Address" type="email" placeholder="jenissi@gmail.com"
                          autoComplete="email" value={email} onChange={(e => setEmail(e.target.value))}
                   error={show('email')}
                          onBlur={() => setTouched({...touched, email: true})}
                   />
               <Field label="Password" type="password" placeholder="Enter your password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      error={show('password')}
                      onBlur={() => setTouched({...touched, password: true})}/>


               <Link to='/forgot-password' className="block font-semibold text-accent underline">Forgot your password?
               </Link>

               {formErrors && <FormAlert>{formErrors}</FormAlert>}

               <button
                   type="submit"
                   disabled={loading}
                   className="flex w-full items-center justify-center gap-2 border-2 border-ink bg-accent px-6 py-3 font-bold text-white shadow-hard transition active:translate-x-[3px] active:translate-y-[3px] active:shadow-hard-sm disabled:cursor-not-allowed disabled:opacity-70"
               >
                   {loading ? (
                       <>
                           <Loader2 size={20} className="animate-spin motion-reduce:animate-none" />
                           Checking...
                       </>
                   ) : (
                       'Log in'
                   )}
               </button>

               <p className="text-center">
                   New here?{' '}
                   <Link to='/register' className='font-semibold text-accent underline'>
Create an account
                   </Link>
               </p>
           </form>
        </AuthLayout>
    )
}