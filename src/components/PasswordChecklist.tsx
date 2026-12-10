import {Check, Circle } from "lucide-react";
import {rules, strength} from "../lib/passwordRules.ts";

export default function PasswordChecklist({password}: {password: string}) {
    const level = strength(password)

    return (
        <div className="border-2 border-ink p-4">
            <ul className="space-y-1 text-sm">
                {rules.map((rule)=>{
                    const ok = password.length > 0 && rule.test(password);
                    return(
                        <li className="text-approved" id={rule.id}>
                            {ok ?(
                                <Check size={16} className="text-approved"/>
                            ):(
                                <Circle size={16} className="text-muted"/>
                            )}
<span className={ok ? 'font-semibold':'text-muted'}>
    <span className="sr-only">{ok ? 'Met: ': 'Not met: '}
    </span>
    {rule.label}
</span>
                        </li>
                    )
                })}
            </ul>
            {level && <p className="mt-3 text-sm font-bold">Strength: {level}</p> }
        </div>
    )
}