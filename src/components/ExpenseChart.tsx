import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { Expense } from '../expenses/domain/Expense';

interface ExpenseChartProps {
  expenses: Expense[];
}

// Paleta de colores para el gráfico
const COLORS = [
  '#10b981', '#3b82f6', '#ef4444', '#f97316',
  '#8b5cf6', '#ec4899', '#14b8a6', '#eab308',
  '#64748b', '#d946ef', '#06b6d4'
];

export const ExpenseChart: React.FC<ExpenseChartProps> = ({ expenses }) => {
  const data = React.useMemo(() => {
    const categoryTotals = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  return (
    <section style={{ width: '100%', height: '100%' }}>
      <h2 className='text-2xl font-bold'>Distribución de Gastos</h2>
      {expenses.length === 0 ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <p>Añade un gasto para ver el gráfico.</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="90%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </section>
  );
};
