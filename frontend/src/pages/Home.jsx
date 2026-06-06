import { useState, useEffect } from "react";
import { expenseAPI } from "../api";

export default function Home({ navigateTo }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const response = await expenseAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error("Error loading stats:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl text-[#e0e1dd]">
          Manage your finances with ease
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
        <button
          onClick={() => navigateTo("add")}
          className="group relative p-8 rounded-xl bg-white border border-gray-200 hover:border-[#0d1b2a] shadow-sm hover:shadow-lg transition-all"
        >
          <div className="text-4xl mb-4">+</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Add Expense</h2>
          <p className="text-gray-600 text-sm">Create a new expense entry</p>
        </button>

        <button
          onClick={() => navigateTo("view")}
          className="group relative p-8 rounded-xl bg-white border border-gray-200 hover:border-[#0d1b2a] shadow-sm hover:shadow-lg transition-all"
        >
          <div className="text-4xl mb-4">View</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            View Expenses
          </h2>
          <p className="text-gray-600 text-sm">
            See all expenses and analytics
          </p>
        </button>
      </div>

      {!loading && stats && (
        <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Quick Summary
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-gray-600 text-sm font-medium mb-2">
                Total Spent
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {/* Fixed with fallback values to prevent crashing */}
                {(stats.total || 0).toFixed(2)} {stats.currency || "GEL"}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm font-medium mb-2">
                Transactions
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.count || 0}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm font-medium mb-2">Average</p>
              <p className="text-3xl font-bold text-gray-900">
                {/* Fixed with fallback values to prevent crashing */}
                {(stats.average || 0).toFixed(2)} {stats.currency || "GEL"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
