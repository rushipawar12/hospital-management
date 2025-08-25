function StatCard({ label, value, icon }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="text-3xl font-semibold text-gray-900">{value}</p>
        </div>
        {icon ? (
          <div className="h-10 w-10 flex items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
            {icon}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default StatCard


