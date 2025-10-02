import type { ExpenseRepository } from '../domain/ExpenseRepository'
import type { Expense } from '../domain/Expense'

export class FindAllExpense {
  constructor(private repo: ExpenseRepository) {}

  async execute(): Promise<Expense[]> {
    return await this.repo.findAll()
  }
}
