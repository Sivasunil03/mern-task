import {
  FiSearch,
  FiCalendar,
  FiEdit2,
  FiTrash2,
  FiChevronLeft,
  FiChevronRight,
  FiList,
  FiX,
} from "react-icons/fi";

const STATUS_STYLES = {
  Pending: "bg-amber-50 text-amber-700",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

const PRIORITY_STYLES = {
  High: "text-rose-600",
  Medium: "text-amber-600",
  Low: "text-slate-500",
};

function formatDate(date) {
  if (!date) return "No due date";

  const value = String(date).slice(0, 10);
  const [year, month, day] = value.split("-");

  if (!year || !month || !day) return "Invalid date";

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function TaskList({
  tasks = [],
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  sortOrder,
  onSortChange,
  onEdit,
  onDelete,
  page,
  totalPages,
  totalItems,
  onPageChange,
  loading = false,
}) {
  const hasFilters =
    search || statusFilter !== "All" || priorityFilter !== "All";

  const clearFilters = () => {
    onSearchChange("");
    onStatusChange("All");
    onPriorityChange("All");
  };

  return (
    <section
      id="tasks"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      {/* Section heading */}
      <div className="border-b border-slate-100 p-4 sm:p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">My Tasks</h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage your tasks.
            </p>
          </div>

          {/* Search and filters */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:flex">
            {/* Search */}
            <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
              <FiSearch className="shrink-0 text-slate-400" />

              <input
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search tasks..."
                aria-label="Search tasks by title"
                className="min-w-0 w-full text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              aria-label="Filter by status"
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-indigo-500"
            >
              <option value="All">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            {/* Priority filter */}
            <select
              value={priorityFilter}
              onChange={(e) => onPriorityChange(e.target.value)}
              aria-label="Filter by priority"
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-indigo-500"
            >
              <option value="All">All priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            {/* Sort */}
            <select
              value={sortOrder}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort by due date"
              className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 outline-none focus:border-indigo-500"
            >
              <option value="asc">Due date: Earliest</option>
              <option value="desc">Due date: Latest</option>
            </select>
          </div>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
          >
            <FiX size={14} />
            Clear filters
          </button>
        )}
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="text-sm text-slate-500">Loading tasks...</p>
        </div>
      ) : tasks.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <FiList size={26} />
          </div>

          <h3 className="mt-4 font-semibold text-slate-800">No tasks found</h3>

          <p className="mt-2 max-w-xs text-sm text-slate-500">
            {hasFilters
              ? "Try changing your search or filters."
              : "You haven't created any tasks yet."}
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Task</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Priority</th>
                  <th className="px-6 py-4 font-semibold">Due date</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {tasks.map((task) => (
                  <tr
                    key={task._id || task.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="max-w-xs px-6 py-5">
                      <p className="truncate font-semibold text-slate-800">
                        {task.title}
                      </p>

                      <p className="mt-1 truncate text-xs text-slate-500">
                        {task.description || "No description"}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                          STATUS_STYLES[task.status] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`font-semibold ${
                          PRIORITY_STYLES[task.priority] || "text-slate-500"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-5 text-slate-600">
                      {formatDate(task.dueDate)}
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(task)}
                          aria-label={`Edit ${task.title}`}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                        >
                          <FiEdit2 size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(task)}
                          aria-label={`Delete ${task.title}`}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <FiTrash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile task cards */}
          <div className="space-y-3 p-4 md:hidden">
            {tasks.map((task) => (
              <article
                key={task._id || task.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 text-sm font-semibold text-slate-900">
                    {task.title}
                  </h3>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      STATUS_STYLES[task.status] ||
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>

                <p className="mt-2 break-words text-xs leading-5 text-slate-500">
                  {task.description || "No description"}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <div className="space-y-1">
                    <p
                      className={`text-xs font-semibold ${
                        PRIORITY_STYLES[task.priority] || "text-slate-500"
                      }`}
                    >
                      {task.priority} priority
                    </p>

                    <p className="flex items-center gap-1 text-xs text-slate-500">
                      <FiCalendar size={13} />
                      {formatDate(task.dueDate)}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(task)}
                      aria-label={`Edit ${task.title}`}
                      className="rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      <FiEdit2 size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(task)}
                      aria-label={`Delete ${task.title}`}
                      className="rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {/* Pagination */}
      {!loading && totalItems > 0 && (
        <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs text-slate-500">
            {totalItems} {totalItems === 1 ? "task" : "tasks"} found
            {totalPages > 0 && (
              <span>
                {" "}
                · Page {page} of {totalPages}
              </span>
            )}
          </p>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiChevronLeft size={15} />
              Previous
            </button>

            <button
              type="button"
              disabled={page >= totalPages || totalPages === 0}
              onClick={() => onPageChange(page + 1)}
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <FiChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default TaskList;
