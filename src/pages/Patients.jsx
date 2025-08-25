import { useMemo, useState } from 'react'

function Patients({ patients, onAdd, onDelete }) {
  const [form, setForm] = useState({ name: '', age: '', disease: '' })
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return patients
    return patients.filter(p =>
      p.name.toLowerCase().includes(q) || p.disease.toLowerCase().includes(q)
    )
  }, [patients, query])

  function submit(e) {
    e.preventDefault()
    if (!form.name || !form.age || !form.disease) return
    onAdd({ name: form.name, age: Number(form.age), disease: form.disease })
    setForm({ name: '', age: '', disease: '' })
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Patients</h2>

      <div className="mb-4">
        <input
          className="w-full max-w-md rounded border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Search by name or disease"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <form onSubmit={submit} className="flex flex-wrap gap-2 mb-4">
        <input className="rounded border border-gray-300 bg-white px-3 py-2 text-sm" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="rounded border border-gray-300 bg-white px-3 py-2 text-sm" type="number" placeholder="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
        <input className="rounded border border-gray-300 bg-white px-3 py-2 text-sm" placeholder="Disease" value={form.disease} onChange={(e) => setForm({ ...form, disease: e.target.value })} />
        <button type="submit" className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Add Patient</button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2 font-medium">Name</th>
              <th className="px-4 py-2 font-medium">Age</th>
              <th className="px-4 py-2 font-medium">Disease</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-gray-500" colSpan={4}>No patients found.</td>
              </tr>
            ) : (
              filtered.map(p => (
                <tr key={p.id}>
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">{p.age}</td>
                  <td className="px-4 py-2">{p.disease}</td>
                  <td className="px-4 py-2 text-right">
                    <button className="rounded border border-red-200 bg-red-50 px-3 py-1 text-red-700 hover:bg-red-100" onClick={() => onDelete(p.id)}>Delete</button>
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

export default Patients


