import {useId, useState} from 'react'
import type {InputHTMLAttributes} from "react";
import {AlertCircle, Eye, EyeOff} from "lucide-react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
    label:string
    error?: string,
    hint?: string,
}

export default function Filed({label, error, hint, type = 'text', ...rest}: Props) {
    const id =useId()
    const [show, setShow] = useState(false)
    const isPassword = type === 'password'

    return(
        <div>
            <label htmlFor={id} className="flex items-center gap-2 text-sm font-bold">
<span className="h-2 w-2 shrink-0 bg-ink"/>
                {label}
            </label>
            <div className="relative mt-2">
<input
    {...rest}
    id={id}
    type={isPassword && show ? "text" : type}
    aria-invalid={!!error}
    aria-describedby={error ? `${id}-error`: hint ? `${id}-hint`: undefined}
    className={`w-full border-2 bg-white px-4 py-3 outline-none placeholder:text-muted/60 focus:border-accent 
    focus:shadow-hard-sm ${error ? 'border-blocked' :' border-ink'} ${isPassword ? 'pr-12' : ''}`}
/>
                {isPassword && (
                    <button type="button" onClick={()=>setShow(!show)}
                    aria-label={show ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2">
                        {show ? <Eye size={20}/> : <EyeOff size={20} />}
                    </button>
                )}
            </div>

            {error ? (
                <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-sm font-semibold
                 text-blocked">{error} <AlertCircle size={16}/></p>
            ) : hint ? (
                <p id={`${id}-hint`} className="mt-t text-sm text-muted">{hint}</p>
            ) : null
            }
        </div>
    )
}