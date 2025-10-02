
import type { Expense } from '../domain/Expense'
import type { ExpenseRepository } from '../domain/ExpenseRepository'

export class AddExpense {
  constructor(repo: ExpenseRepository) {
    this.repo = repo
  }

  repo: ExpenseRepository

  async execute(expense: Expense) {
    await this.repo.save(expense)
  }
}
