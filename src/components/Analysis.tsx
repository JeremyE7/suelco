import React, { useMemo } from 'react';
import { Expense } from '../expenses/domain/Expense';

interface AnalysisProps {
  expenses: Expense[];
}

const StatCard: React.FC<{ title: string; amount: number; index: number }> = ({ title, amount, index }) => (
  <div 
    className="bg-black/20 p-6 rounded-lg shadow-lg flex flex-col items-center justify-center space-y-2 transition-transform duration-300 hover:scale-105"
    style={{ animation: `fadeInUp 0.5s ease-out ${0.5 + index * 0.1}s both` }}
  >
    <span className="text-sm font-medium text-[--color-text]/60">{title}</span>
    <span className="text-3xl font-bold text-[--color-primary]">${amount.toFixed(2)}</span>
  </div>
);

export const Analysis: React.FC<AnalysisProps> = ({ expenses }) => {
  const { today, week, month, year } = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const yearStart = new Date(now.getFullYear(), 0, 1);

    let totals = { today: 0, week: 0, month: 0, year: 0 };

    for (const expense of expenses) {
      const expenseDate = new Date(expense.date);
      if (expenseDate >= todayStart) totals.today += expense.amount;
      if (expenseDate >= weekStart) totals.week += expense.amount;
      if (expenseDate >= monthStart) totals.month += expense.amount;
      if (expenseDate >= yearStart) totals.year += expense.amount;
    }

    return totals;
  }, [expenses]);

  return (
    <div className="w-full h-full flex flex-col justify-center p-4 space-y-6">
      <h2 className="text-2xl font-bold text-center text-[--color-primary]">Análisis de Gastos</h2>
      <div className="grid grid-cols-2 grid-rows-2 gap-4">
        <StatCard title="Hoy" amount={today} index={0} />
        <StatCard title="Semana" amount={week} index={1} />
        <StatCard title="Mes" amount={month} index={2} />
        <StatCard title="Año" amount={year} index={3} />
      </div>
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
    </div>
  );
};
