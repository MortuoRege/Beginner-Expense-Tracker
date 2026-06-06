export default function Header({ currentView, navigateTo }) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "add", label: "Add Expense" },
    { id: "view", label: "View Expenses" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#415a77]">
      <div className="max-w-6xl mx-auto px-4 py-5">
        <div className="flex items-center justify-between h-16">
          <div
            className="text-4xl font-bold text-[#0d1b2a] cursor-pointer"
            onClick={() => navigateTo("home")}
          >
            EXPENSE TRACKER
          </div>
          <nav className="flex gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  currentView === item.id
                    ? "bg-[#1b263b] text-[#e0e1dd]"
                    : "bg-[#e0e1dd] text-[#415a77]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
