import { useMemo, useState } from 'react'

function Doctors({ doctors, onAdd, onDelete }) {
  const [form, setForm] = useState({ name: '', specialization: '' })
  const [filter, setFilter] = useState('')

  const filtered = useMemo(() => {
    const f = filter.trim().toLowerCase()
    if (!f) return doctors
    return doctors.filter(d => d.specialization.toLowerCase().includes(f))
  }, [doctors, filter])

  function submit(e) {
    e.preventDefault()
    if (!form.name || !form.specialization) return
    onAdd({ name: form.name, specialization: form.specialization })
    setForm({ name: '', specialization: '' })
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Doctors</h2>

      <div className="mb-4">
        <input
          className="w-full max-w-md rounded border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Filter by specialization"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <form onSubmit={submit} className="flex flex-wrap gap-2 mb-4">
        <input className="rounded border border-gray-300 bg-white px-3 py-2 text-sm" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="rounded border border-gray-300 bg-white px-3 py-2 text-sm" placeholder="Specialization" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
        <button type="submit" className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Add Doctor</button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2 font-medium">Name</th>
              <th className="px-4 py-2 font-medium">Specialization</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-gray-500" colSpan={3}>No doctors found.</td>
              </tr>
            ) : (
              filtered.map(d => (
                <tr key={d.id}>
                  <td className="px-4 py-2">{d.name}</td>
                  <td className="px-4 py-2">{d.specialization}</td>
                  <td className="px-4 py-2 text-right">
                    <button className="rounded border border-red-200 bg-red-50 px-3 py-1 text-red-700 hover:bg-red-100" onClick={() => onDelete(d.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Doctors


