import { FiMenu, FiPlus } from "react-icons/fi";

function Header({ onMenuClick, onAddTask }) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        >
          <FiMenu size={22} />
        </button>

        {/* Page title */}
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
            Dashboard
          </h1>

          <p className="hidden text-xs text-slate-500 sm:block">
            Manage your tasks and stay productive.
          </p>
        </div>
      </div>

      {/* Right section */}
      <button
        type="button"
        onClick={onAddTask}
        className="flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95 sm:px-4"
      >
        <FiPlus size={18} />

        <span className="hidden sm:inline">Add New Task</span>

        <span className="sm:hidden">Add Task</span>
      </button>
    </header>
  );
}

export default Header;
