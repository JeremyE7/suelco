import type { Expense } from "../domain/Expense"
import type { ExpenseRepository } from "../domain/ExpenseRepository"

export class ExpenseRepositoryLocal implements ExpenseRepository {
  private key = 'expenses'

  async save(expense: Expense) {
    const expenses = await this.findAll()
    expenses.push(expense)
    localStorage.setItem(this.key, JSON.stringify(expenses))
  }

  async findAll(): Promise<Expense[]> {
    const data = localStorage.getItem(this.key)
    return data ? JSON.parse(data) : []
  }

  async delete(id: string) {
    const expenses = await this.findAll()
    const updated = expenses.filter(e => e.id !== id)
    localStorage.setItem(this.key, JSON.stringify(updated))
  }

  async get(id: string): Promise<Expense | null> {
    const expenses = await this.findAll()
    return expenses.find(e => e.id === id) || null
  }
}
