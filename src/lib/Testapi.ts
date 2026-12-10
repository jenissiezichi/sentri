export function fakeLogin(email:string, password:string) {
    return new Promise<boolean>((resolve) =>
    setTimeout(() => resolve(email === 'demo@sentri.com' && password === 'demo1234'), 1000)
    )
}
export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))