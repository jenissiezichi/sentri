export type Txn = {
    id: string
    name: string
    date: string
    amount: number
}

export const transactions: Txn[] = [
    { id: 'T1', name: 'Chinedu Okafor', date: 'Today, 09:42', amount: -25000 },
    { id: 'T2', name: 'Salary: Northgate Ltd', date: 'Yesterday', amount: 280000 },
    { id: 'T3', name: 'Ada Nwosu', date: 'Mon, 14:10', amount: -8500 },
    { id: 'T4', name: 'Airtime top-up', date: 'Sun, 18:25', amount: -2000 },
    { id: 'T5', name: 'Amara Eze', date: 'Sat, 11:03', amount: 15000 },
]