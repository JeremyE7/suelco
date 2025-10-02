import { useEffect, useMemo, useState } from 'react';
import { BentoGrid } from "./shared/componentes/BentoGrid";
import type { Expense } from './expenses/domain/Expense';
import { ExpenseRepositoryLocal } from './expenses/infrastructure/LocalStorageRepo';
import { AddExpense } from './expenses/application/AddExpense';
import { FindAllExpense } from './expenses/application/FindAllExpense';
import { DeleteExpense } from './expenses/application/DeleteExpense';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseChart } from './components/ExpenseChart';
import { Analysis } from './components/Analysis';

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const { addExpense, findAllExpenses, deleteExpense } = useMemo(() => {
    const repo = new ExpenseRepositoryLocal();
    return {
      addExpense: new AddExpense(repo),
      findAllExpenses: new FindAllExpense(repo),
      deleteExpense: new DeleteExpense(repo),
    };
  }, []);

  const loadExpenses = async () => {
    const allExpenses = await findAllExpenses.execute();
    setExpenses(allExpenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  useEffect(() => {
    loadExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddExpense = async (expenseData: Omit<Expense, 'id' | 'date'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: crypto.randomUUID(),
      date: new Date(),
    };
    await addExpense.execute(newExpense);
    loadExpenses();
  };

  const handleDeleteExpense = async (id: string) => {
    await deleteExpense.execute(id);
    loadExpenses();
  };

  return (
    <main className="w-full h-screen p-10">
      <header className='flex items-center gap-3 text-6xl font-extrabold'>
        <strong className='text-emerald-500 text-9xl' >
          $
        </strong>uelco
      </header>
      <h2 className='-mt-7 text-lg text-zinc-400 ml-40'>
        Your personal finance manager
      </h2>

      <BentoGrid
        chart={<ExpenseChart expenses={expenses} />}
        form={<ExpenseForm onAddExpense={handleAddExpense} />}
        analysis={<Analysis expenses={expenses} />}
      />

      <div className="p-20 pt-0">
        <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
      </div>
    </main>
  );
}

export default App;
