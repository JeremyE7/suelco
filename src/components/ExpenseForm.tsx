import React, { useState } from 'react';
import { Expense, ExpenseCategory } from '../expenses/domain/Expense';

const expenseCategories: ExpenseCategory[] = [
  'Comida',
  'Transporte',
  'Utilidades',
  'Entretenimiento',
  'Salud',
  'Educación',
  'Viajes',
  'Cuidado Personal',
  'Regalos y donaciones',
  'Hogar',
  'Otros',
];

interface ExpenseFormProps {
  onAddExpense: (expense: Omit<Expense, 'id' | 'date'>) => void;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAddExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Comida');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !category) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('El monto debe ser un número positivo.');
      return;
    }

    onAddExpense({
      description,
      amount: numericAmount,
      category,
    });

    setDescription('');
    setAmount('');
    setCategory('Comida');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="w-full h-full flex flex-col justify-center p-4 space-y-6">
      <h2 className="text-2xl font-bold text-center text-[--color-primary]">Añadir Nuevo Gasto</h2>
      
      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium text-[--color-text]/80">Descripción</label>
        <input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ej: Café con amigos"
          className="w-full p-2 bg-black/20 rounded-md border-b-2 border-[--color-primary] focus:outline-none focus:ring-1 focus:ring-[--color-primary]"
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="amount" className="text-sm font-medium text-[--color-text]/80">Monto</label>
        <input
          id="amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Ej: 5.50"
          className="w-full p-2 bg-black/20 rounded-md border-b-2 border-[--color-primary] focus:outline-none focus:ring-1 focus:ring-[--color-primary]"
        />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="category" className="text-sm font-medium text-[--color-text]/80">Categoría</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
          className="w-full p-2 bg-black/20 rounded-md border-b-2 border-[--color-primary] focus:outline-none focus:ring-1 focus:ring-[--color-primary]"
        >
          {expenseCategories.map((cat) => (
            <option key={cat} value={cat} className="bg-[--color-background] text-[--color-text]">
              {cat}
            </option>
          ))}
        </select>
      </div>
      
      {error && <p className="text-sm text-red-500 text-center">{error}</p>}
      
      <button 
        type="submit"
        className="w-full p-3 bg-[--color-primary] text-[--color-background] font-bold rounded-lg shadow-lg hover:scale-105 transition-transform duration-200"
      >
        Añadir Gasto
      </button>
    </form>
  );
};