import { useState, useEffect } from "react";
import { expenseAPI } from "../api";
import Toast from "../components/Toast";
import Modal from "../components/Modal";

const CATEGORIES = [
  "Food",
  "Transport",
  "Utilities",
  "Entertainment",
  "Health",
  "Shopping",
  "Other",
];

export default function ViewExpenses() {
  const [view, setView] = useState("stats");
  const [stats, setStats] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const [filters, setFilters] = useState({
    category: "",
    search: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [statsRes, expensesRes] = await Promise.all([
        expenseAPI.getStats(),
        expenseAPI.getExpenses(),
      ]);
      setStats(statsRes.data);
      setExpenses(expensesRes.data);
    } catch (error) {
      setToast({ type: "error", message: "Failed to load data" });
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    try {
      setLoading(true);
      const response = await expenseAPI.getExpenses(
        filters.category,
        filters.search,
      );
      setExpenses(response.data);
    } catch (error) {
      setToast({ type: "error", message: "Failed to apply filters" });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setFilters({ category: "", search: "" });
    await loadData();
  };

  const openEdit = (expense) => {
    setEditingId(expense.id);
    setEditForm(expense);
  };

  const handleUpdateExpense = async () => {
    try {
      await expenseAPI.updateExpense(editingId, editForm);
      setToast({ type: "success", message: "Expense updated" });
      setEditingId(null);
      await loadData();
    } catch (error) {
      setToast({ type: "error", message: "Failed to update expense" });
    }
  };

  const handleDeleteExpense = async () => {
    try {
      await expenseAPI.deleteExpense(deletingId);
      setToast({ type: "success", message: "Expense deleted" });
      setDeletingId(null);
      await loadData();
    } catch (error) {
      setToast({ type: "error", message: "Failed to delete expense" });
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: name === "amount" ? parseFloat(value) : value,
    }));
  };

  if (loading && !expenses.length && !stats) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <button
          onClick={() => setView("stats")}
          className={`px-6 py-2 rounded-lg font-medium ${
            view === "stats"
              ? "bg-[#415a77] text-white"
              : "bg-white text-gray-900 border border-gray-300"
          }`}
        >
          Stats Dashboard
        </button>
        <button
          onClick={() => setView("list")}
          className={`px-6 py-2 rounded-lg font-medium ${
            view === "list"
              ? "bg-[#415a77] text-white"
              : "bg-white text-gray-900 border border-gray-300"
          }`}
        >
          Expense List
        </button>
      </div>

      {view === "stats" && stats && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <p className="text-gray-600 text-sm mb-2">Total Spent</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.total.toFixed(2)} {stats.currency}
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <p className="text-gray-600 text-sm mb-2">Transactions</p>
              <p className="text-3xl font-bold text-gray-900">{stats.count}</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <p className="text-gray-600 text-sm mb-2">Average</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.average.toFixed(2)} {stats.currency}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              By Category
            </h3>
            <div className="space-y-3">
              {stats.byCategory?.map((cat) => (
                <div
                  key={cat.category}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{cat.category}</p>
                    <p className="text-sm text-gray-600">
                      {cat.count} transactions
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      {cat.total.toFixed(2)} {stats.currency}
                    </p>
                    <p className="text-sm text-gray-600">{cat.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === "list" && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Filters</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Search by title..."
                value={filters.search}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, search: e.target.value }))
                }
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white"
              />
              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, category: e.target.value }))
                }
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <button
                  onClick={handleFilter}
                  className="flex-1 bg-[#415a77] text-white rounded-lg font-medium"
                >
                  Apply
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 bg-gray-200 text-gray-900 rounded-lg font-medium hover:bg-gray-300"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {expenses.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-gray-600">No expenses found</p>
              </div>
            ) : (
              expenses.map((expense) => (
                <div
                  key={expense.id}
                  className="bg-white rounded-lg p-4 shadow-sm flex justify-between items-center"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">
                      {expense.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {expense.category} •{" "}
                      {new Date(expense.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right mr-4">
                    <p className="font-bold text-gray-900">
                      {expense.amount.toFixed(2)} {expense.currency}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEdit(expense)}
                      className="px-3 py-2 bg-[#778da9] text-[#e0e1dd] rounded-lg hover:bg-[#415a77] text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeletingId(expense.id)}
                      className="px-3 py-2 bg-[#c1121f] text-[#e0e1dd] rounded-lg hover:bg-[#780000] text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <Modal
        isOpen={editingId !== null}
        title="Edit Expense"
        onClose={() => setEditingId(null)}
        actions={[
          {
            label: "Cancel",
            onClick: () => setEditingId(null),
          },
          {
            label: "Update",
            onClick: handleUpdateExpense,
            variant: "primary",
          },
        ]}
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={editForm.title || ""}
              onChange={handleEditChange}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Amount
            </label>
            <input
              type="number"
              name="amount"
              value={editForm.amount || ""}
              onChange={handleEditChange}
              step="0.01"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Category
            </label>
            <select
              name="category"
              value={editForm.category || ""}
              onChange={handleEditChange}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={deletingId !== null}
        title="Delete Expense?"
        onClose={() => setDeletingId(null)}
        actions={[
          {
            label: "Cancel",
            onClick: () => setDeletingId(null),
          },
          {
            label: "Delete",
            onClick: handleDeleteExpense,
            variant: "danger",
          },
        ]}
      >
        <p className="text-gray-600">
          Are you sure you want to delete this expense? This action cannot be
          undone.
        </p>
      </Modal>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
