import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import AddExpense from "./pages/AddExpense";
import ViewExpenses from "./pages/ViewExpenses";

export default function App() {
  const [currentView, setCurrentView] = useState("home");

  const navigateTo = (view) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#778da9] from-gray-50 to-gray-100">
      <Header currentView={currentView} navigateTo={navigateTo} />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentView === "home" && <Home navigateTo={navigateTo} />}
        {currentView === "add" && <AddExpense navigateTo={navigateTo} />}
        {currentView === "view" && <ViewExpenses />}
      </main>
    </div>
  );
}
