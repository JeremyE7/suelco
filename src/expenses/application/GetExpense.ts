import type { ExpenseRepository } from '../domain/ExpenseRepository'

export class GetExpense {
  constructor(repo: ExpenseRepository) {
    this.repo = repo
  }

  repo: ExpenseRepository

  async execute(id: string) {
    await this.repo.get(id)
  }
}
