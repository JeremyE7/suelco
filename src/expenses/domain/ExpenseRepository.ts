
import type { Expense } from './Expense'

export interface ExpenseRepository {
  save(expense: Expense): Promise<void>
  findAll(): Promise<Expense[]>
  delete(id: string): Promise<void>
  get(id: string): Promise<Expense | null>
}
