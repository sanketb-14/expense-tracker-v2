import {Trash2, Edit } from "lucide-react"

function Expense({ expense }) {
  const { deleteExpense } = useExpenses();
  
  const categoryEmoji = categoryOptions.find(
    (opt) => opt.value === expense.category
  )?.label || expense.category;

  const formattedDate = expense.date
    ? new Date(expense.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'N/A';

  return (
    <tr className="hover">
      <td>
        <div className="font-semibold">{expense.title}</div>
      </td>
      <td>
        <div className="badge badge-outline">{categoryEmoji}</div>
      </td>
      <td>
        <div className="font-bold text-primary">
          ${parseFloat(expense.amount).toFixed(2)}
        </div>
      </td>
      <td>
        <div className="text-sm text-base-content/70 max-w-xs truncate">
          {expense.description || "—"}
        </div>
      </td>
      <td>
        <div className="text-sm text-base-content/60">{formattedDate}</div>
      </td>
      <td>
        <div className="flex gap-2">
          <button className="btn btn-ghost btn-xs" title="Edit">
            <Edit className="w-4 h-4" />
          </button>
          <button 
            className="btn btn-ghost btn-xs text-error" 
            title="Delete"
            onClick={() => deleteExpense?.(expense.id)}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default Expense