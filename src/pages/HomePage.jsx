import { useState } from "react";
import { useExpenses } from "../context/ExpensesContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { Plus, DollarSign, FileText, Tag, TrendingUp, Wallet, Lock, LogIn } from "lucide-react";
import Expenses from "../components/Expenses";

const categoryOptions = [
  { value: "", label: "Select a category..." },
  { value: "housing", label: "🏠 Housing" },
  { value: "utilities", label: "💡 Utilities" },
  { value: "transportation", label: "🚗 Transportation" },
  { value: "food", label: "🍕 Food & Dining" },
  { value: "healthcare", label: "🏥 Healthcare" },
  { value: "entertainment", label: "🎬 Entertainment" },
  { value: "shopping", label: "🛍️ Shopping" },
  { value: "personal-care", label: "💅 Personal Care" },
  { value: "education", label: "📚 Education" },
  { value: "travel", label: "✈️ Travel" },
];

const HomePage = () => {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    description: "",
    category: "",
  });
  const [error, setError] = useState(null);
  const { expenses, addExpense } = useExpenses();
  const { currentUser } = useAuth();

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.title.trim()) {
      setError("Please enter a title");
      return;
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    if (!formData.category) {
      setError("Please select a category");
      return;
    }

    const expenseData = {
      ...formData,
      amount: parseFloat(formData.amount),
      id: Date.now(),
      date: new Date().toISOString(),
    };

    addExpense(expenseData);
    
    // Reset form
    setFormData({
      title: "",
      amount: "",
      description: "",
      category: "",
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (error) setError(null);
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Calculate total
  const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);

  return (
    <div className="flex-1 p-4 lg:p-8 bg-base-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-base-content mb-2 flex items-center gap-3">
            <Wallet className="w-10 h-10 text-primary" />
            Expense Tracker
          </h1>
          <p className="text-base-content/60">
            Track and manage your daily expenses
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Expense Form */}
          <div className="lg:col-span-1">
            {currentUser ? (
              <div className="card bg-gradient-to-br from-primary/10 to-secondary/10 shadow-xl sticky top-4">
                <div className="card-body">
                  <h2 className="card-title text-xl mb-4">
                    <Plus className="w-6 h-6" />
                    Add New Expense
                  </h2>

                  {error && (
                    <div className="alert alert-error mb-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="stroke-current shrink-0 h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-sm">{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Title */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          Title
                        </span>
                      </label>
                      <input
                        type="text"
                        name="title"
                        placeholder="e.g., Grocery shopping"
                        value={formData.title}
                        className="input input-bordered w-full focus:input-primary"
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Amount */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          Amount
                        </span>
                      </label>
                      <input
                        type="number"
                        name="amount"
                        placeholder="0.00"
                        value={formData.amount}
                        className="input input-bordered w-full focus:input-primary"
                        onChange={handleChange}
                        step="0.01"
                        min="0"
                        required
                      />
                    </div>

                    {/* Category */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium flex items-center gap-2">
                          <Tag className="w-4 h-4" />
                          Category
                        </span>
                      </label>
                      <select
                        onChange={handleChange}
                        value={formData.category}
                        className="select select-bordered w-full focus:select-primary"
                        name="category"
                        required
                      >
                        {categoryOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Description */}
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">
                          Description (Optional)
                        </span>
                      </label>
                      <textarea
                        name="description"
                        placeholder="Add any additional details..."
                        value={formData.description}
                        className="textarea textarea-bordered focus:textarea-primary h-20"
                        onChange={handleChange}
                      />
                    </div>

                    <button className="btn btn-primary w-full gap-2" type="submit">
                      <Plus className="w-5 h-5" />
                      Add Expense
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="card bg-base-200 shadow-xl sticky top-4">
                <div className="card-body text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-warning/20 rounded-full">
                      <Lock className="w-12 h-12 text-warning" />
                    </div>
                  </div>
                  <h2 className="card-title justify-center text-xl mb-2">
                    Login Required
                  </h2>
                  <p className="text-base-content/70 mb-6">
                    Please log in to start tracking your expenses and manage your finances.
                  </p>
                  <div className="space-y-3">
                    <Link to="/login" className="btn btn-primary w-full gap-2">
                      <LogIn className="w-5 h-5" />
                      Login to Your Account
                    </Link>
                    <Link to="/register" className="btn btn-outline w-full">
                      Create New Account
                    </Link>
                  </div>
                  <div className="mt-6 space-y-2">
                    <div className="flex items-start gap-3 text-left">
                      <div className="text-2xl">✨</div>
                      <div>
                        <h4 className="font-semibold text-sm">Track Expenses</h4>
                        <p className="text-xs text-base-content/60">
                          Keep all your expenses organized
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-left">
                      <div className="text-2xl">📊</div>
                      <div>
                        <h4 className="font-semibold text-sm">View Analytics</h4>
                        <p className="text-xs text-base-content/60">
                          See where your money goes
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-left">
                      <div className="text-2xl">🔒</div>
                      <div>
                        <h4 className="font-semibold text-sm">Secure & Private</h4>
                        <p className="text-xs text-base-content/60">
                          Your data is safe with us
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Expenses List */}
          <div className="lg:col-span-2">
            {currentUser ? (
              <>
                {/* Summary Card */}
                <div className="card bg-primary text-primary-content shadow-xl mb-6">
                  <div className="card-body">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm opacity-80">Total Expenses</p>
                        <h2 className="text-4xl font-bold">
                          ${totalExpenses.toFixed(2)}
                        </h2>
                      </div>
                      <div className="bg-primary-content/20 p-4 rounded-full">
                        <TrendingUp className="w-8 h-8" />
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-4">
                      <div className="badge badge-lg">{expenses.length} Expenses</div>
                    </div>
                  </div>
                </div>

                {/* Expenses Table */}
                <div className="card bg-base-100 shadow-xl">
                  <div className="card-body">
                    <h2 className="card-title text-xl mb-4">Recent Expenses</h2>
                    <Expenses />
                  </div>
                </div>
              </>
            ) : (
              <div className="card bg-base-100 shadow-xl">
                <div className="card-body text-center py-16">
                  <div className="text-8xl mb-6">💰</div>
                  <h2 className="text-3xl font-bold mb-4">
                    Welcome to Expense Tracker
                  </h2>
                  <p className="text-base-content/70 max-w-md mx-auto mb-8">
                    Take control of your finances! Sign in to start tracking your daily expenses 
                    and get insights into your spending habits.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
                    <div className="card bg-base-200">
                      <div className="card-body items-center p-6">
                        <div className="text-4xl mb-2">📝</div>
                        <h3 className="font-semibold mb-1">Easy Tracking</h3>
                        <p className="text-xs text-base-content/60">
                          Add expenses in seconds
                        </p>
                      </div>
                    </div>
                    <div className="card bg-base-200">
                      <div className="card-body items-center p-6">
                        <div className="text-4xl mb-2">📊</div>
                        <h3 className="font-semibold mb-1">Smart Insights</h3>
                        <p className="text-xs text-base-content/60">
                          Understand your spending
                        </p>
                      </div>
                    </div>
                    <div className="card bg-base-200">
                      <div className="card-body items-center p-6">
                        <div className="text-4xl mb-2">🎯</div>
                        <h3 className="font-semibold mb-1">Stay Organized</h3>
                        <p className="text-xs text-base-content/60">
                          Categories & filters
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 justify-center">
                    <Link to="/login" className="btn btn-primary btn-lg gap-2">
                      <LogIn className="w-5 h-5" />
                      Get Started
                    </Link>
                    <Link to="/register" className="btn btn-outline btn-lg">
                      Sign Up Free
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;


