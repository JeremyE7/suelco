import type { ExpenseRepository } from '../domain/ExpenseRepository'

export class DeleteExpense {
  constructor(private repo: ExpenseRepository) {}

  async execute(id: string) {
    await this.repo.delete(id)
  }
}
