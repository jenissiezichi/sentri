import { Loader2, ShieldCheck } from 'lucide-react'

export default function ProtectedPanel({ checking }: { checking: boolean }) {
    return (
        <div role="status" className="flex items-start gap-3 border-2 border-ink bg-accent-tint p-4">
            {checking ? (
                <Loader2 size={24} className="shrink-0 animate-spin motion-reduce:animate-none" />
            ) : (
                <ShieldCheck size={24} className="shrink-0" />
            )}
            <div>
                <p className="font-bold">
                    {checking ? 'Checking transaction...' : 'Protected by Sentri'}
                </p>
                <p className="text-sm">
                    {checking
                        ? 'This should only take a few seconds.'
                        : "We'll check this transaction for unusual activity before it's processed."}
                </p>
            </div>
        </div>
    )
}