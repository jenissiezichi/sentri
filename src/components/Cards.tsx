import {Check, Clock, ShieldX} from 'lucide-react'
const verdicts = [
    {label: 'Approved', text: 'Everything looks normal. The transfer goes through.', Icon:Check, color:'bg-approved', textColor:"text-white"},
    {label: 'Held', text: 'Something looks different. We pause it for a closer look.', Icon:Clock, color:'bg-held', textColor:"text-ink"},
    {label: 'Blocked', text : "This looks like it may not be you. We stop it to protect your account", Icon:ShieldX, color:'bg-blocked', textColor:"text-white"},
]

export default function Cards(){
    return(
        <section id="verdicts" className="mx-auto max-w-6xl px-6 py-16">
<p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
<span className="w-3 h-3 bg-accent"></span>
The Verdicts
</p>
<h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">
Every trasnfer gets a clear answer.
</h2>

<div className="mt-12 grid gap-8 md:grid-cols-3">
{verdicts.map(({label, text, Icon, color, textColor}, i)=>(
  <div key={label} className="card-lift border-2 border-ink bg-white shadow-hard">
  <div className={`${color} ${textColor} p-6`}>
      <p className="text-xs font-bold uppercase tracking-widest">0{i + 1} / 03</p>
<div className="mt-8 flex items-center gap-3">
<Icon size={40} strokeWidth={2.5}/>
    <span className="font-display text-4xl">{label}</span>
</div>
  </div>

      <div className="relative border-t-2 border-dashed border-ink">
          <span className="absolute -left-0.5 -top-[17px] h-8 w-4 rounded-r-full border-2 border-l-0 border-ink bg-paper"/>
          <span className="absolute -right-0.5 -top-[17px]  h-8 w-4 rounded-l-full border-2 border-r-0 border-ink bg-paper"/>

      </div>
      <p className="p-6">{text}</p>
  </div>
))}
</div>
        </section>
    )
}