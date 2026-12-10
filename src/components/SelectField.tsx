import { useId } from 'react'
import type { SelectHTMLAttributes } from 'react'
import { AlertCircle, ChevronDown } from 'lucide-react'

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
    label: string
    placeholder: string
    options: string[]
    error?: string
}

export default function SelectField({ label, placeholder, options, error, ...rest }: Props) {
    const id = useId()

    return (
        <div>
            <label htmlFor={id} className="flex items-center gap-2 text-sm font-bold">
                <span className="h-2 w-2 shrink-0 bg-ink" />
                {label}
            </label>

            <div className="relative mt-2">
                <select
                    {...rest}
                    id={id}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className={`w-full appearance-none border-2 bg-white px-4 py-3 pr-12 outline-none focus:border-accent focus:shadow-hard-sm ${
                        error ? 'border-blocked' : 'border-ink'
                    } ${rest.value === '' ? 'text-muted/60' : ''}`}
                >
                    <option value="">{placeholder}</option>
                    {options.map((o) => (
                        <option key={o} value={o}>
                            {o}
                        </option>
                    ))}
                </select>
                <ChevronDown size={20} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>

            {error && (
                <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-sm font-semibold text-blocked">
                    <AlertCircle size={16} />
                    {error}
                </p>
            )}
        </div>
    )
}
