export const rules = [
    {id: 'length', label: "At least 8 characters", test: (p:string) =>p.length>= 8 ,},
    {id: 'letter', label: "At least one letter", test: (p:string) => /[A-Za-z]/.test(p)},
    {id: 'number', label: "At least one number" , test: (p:string) => /\d/.test(p) },
    {id: 'spaces', label: "No spaces at the start or end", test: (p:string)=> p === p.trim(),},
]

export function strength(p:string) {
    if (!p) return null
    if(!rules.every((rule) => rule.test(p))) return 'weak'
    return p.length >= 12 ? 'Strong' : 'Okay'
}