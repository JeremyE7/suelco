import React from 'react';
import type { Expense } from '../expenses/domain/Expense';
import { Trash2 } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDeleteExpense }) => {
  return (
    <section className="w-full space-y-6">
      <h2 className="text-2xl font-bold text-center text-[--color-primary]">Historial de Gastos</h2>
      {expenses.length === 0 ? (
        <p className="text-center text-[--color-text]/60">No hay gastos registrados todavía.</p>
      ) : (
        <ul className="space-y-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {expenses.map((expense, index) => (
            <li
              key={expense.id}
              className="flex items-center justify-between p-4 bg-black/20 h-30 rounded-lg shadow-lg transition-transform duration-300 hover:scale-[1.02]"
              style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both` }}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 flex items-center justify-center bg-[--color-background] rounded-full">
                  <span className="text-xl font-bold text-[--color-primary]">{expense.category.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-[--color-text]">{expense.description}</p>
                  <p className="text-sm text-[--color-text]/60">
                    {expense.category} - {new Date(expense.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 flex-col ml-3">
                <p className="font-mono text-lg text-[--color-text]">${expense.amount.toFixed(2)}</p>
                <button
                  onClick={() => onDeleteExpense(expense.id)}
                  className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <style>
        {`@keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }`}
      </style>
    </section>
  );
};
