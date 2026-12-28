function StatCard({ title, value, description, icon, color }) {
  const colorStyles = {
    indigo: "bg-indigo-50 text-indigo-600",
    amber: "bg-amber-50 text-amber-600",
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Card header */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            colorStyles[color] || colorStyles.indigo
          }`}
        >
          {icon}
        </div>
      </div>

      {/* Statistic */}
      <div className="mt-5">
        <h3 className="text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </h3>

        <p className="mt-2 text-xs text-slate-500">{description}</p>
      </div>
    </article>
  );
}

export default StatCard;
