import type {ReactNode} from "react";
import {AlertCircle} from "lucide-react";

export default  function FormAlert({children}: {children: ReactNode}) {
    return (
        <div
        role="alert"
        className="flex items-start gap-3 border-2 border-blocked/10 p-4 text-sm font-semibold"
        >
            <AlertCircle size={20} className="shrimk-0 text-blocked"/>
            {children}
        </div>
    )
}