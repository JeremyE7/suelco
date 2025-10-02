
export interface Expense {
  id: string
  description: string
  amount: number
  date: Date
  category: string
}

export type ExpenseCategory =
  | 'Comida'
  | 'Transporte'
  | 'Utilidades'
  | 'Entretenimiento'
  | 'Salud'
  | 'Educación'
  | 'Viajes'
  | 'Cuidado Personal'
  | 'Regalos y donaciones'
  | 'Hogar'
  | 'Otros'
