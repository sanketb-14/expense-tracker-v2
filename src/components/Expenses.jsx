import { useExpenses } from "../context/ExpensesContext";
import Expense from "./Expense";


function Expenses() {
  const { expenses } = useExpenses();

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📊</div>
        <h3 className="text-xl font-semibold mb-2">No expenses yet</h3>
        <p className="text-base-content/60">
          Start by adding your first expense!
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table table-zebra">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Description</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <Expense key={expense.id} expense={expense} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Expenses