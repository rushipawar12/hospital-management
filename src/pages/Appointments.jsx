import { useMemo, useState } from 'react'

function Appointments({ patients, doctors, appointments, onAdd, onDelete }) {
  const [form, setForm] = useState({ patientId: '', doctorId: '', datetime: '' })

  const upcoming = useMemo(() => {
    return appointments
      .slice()
      .sort((a, b) => new Date(a.datetime) - new Date(b.datetime))
  }, [appointments])

  function submit(e) {
    e.preventDefault()
    if (!form.patientId || !form.doctorId || !form.datetime) return
    onAdd({
      patientId: Number(form.patientId),
      doctorId: Number(form.doctorId),
      datetime: form.datetime,
    })
    setForm({ patientId: '', doctorId: '', datetime: '' })
  }

  function nameById(list, id) {
    const item = list.find(x => x.id === id)
    return item ? item.name : 'Unknown'
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Appointments</h2>

      <form onSubmit={submit} className="flex flex-wrap gap-2 mb-4">
        <select className="rounded border border-gray-300 bg-white px-3 py-2 text-sm" value={form.patientId} onChange={(e) => setForm({ ...form, patientId: e.target.value })}>
          <option value="">Select Patient</option>
          {patients.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <select className="rounded border border-gray-300 bg-white px-3 py-2 text-sm" value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })}>
          <option value="">Select Doctor</option>
          {doctors.map(d => (
            <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>
          ))}
        </select>
        <input className="rounded border border-gray-300 bg-white px-3 py-2 text-sm" type="datetime-local" value={form.datetime} onChange={(e) => setForm({ ...form, datetime: e.target.value })} />
        <button type="submit" className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Schedule</button>
      </form>

      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2 font-medium">Date/Time</th>
              <th className="px-4 py-2 font-medium">Patient</th>
              <th className="px-4 py-2 font-medium">Doctor</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {upcoming.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-gray-500" colSpan={4}>No upcoming appointments.</td>
              </tr>
            ) : (
              upcoming.map(a => (
                <tr key={a.id}>
                  <td className="px-4 py-2">{new Date(a.datetime).toLocaleString()}</td>
                  <td className="px-4 py-2">{nameById(patients, a.patientId)}</td>
                  <td className="px-4 py-2">{nameById(doctors, a.doctorId)}</td>
                  <td className="px-4 py-2 text-right"><button className="rounded border border-red-200 bg-red-50 px-3 py-1 text-red-700 hover:bg-red-100" onClick={() => onDelete(a.id)}>Delete</button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Appointments


