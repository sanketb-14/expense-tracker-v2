import { createContext, useContext, useState } from "react";

const ExpensesContext = createContext();

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useState([]);

  function addExpense(data) {
    setExpenses((prev) => [...prev, data]);
  }
  function deleteExpense(id) {
  setExpenses((prev) => prev.filter((exp) => exp.id !== id));
}

  const value = {
    expenses,
    addExpense,
    deleteExpense
  };

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
}

export const useExpenses = () => {
  const context = useContext(ExpensesContext);

  return context;
};
