import StatCard from '../components/StatCard'

function Dashboard({ counts }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <StatCard label="Patients" value={counts.patients} />
      <StatCard label="Doctors" value={counts.doctors} />
      <StatCard label="Appointments" value={counts.appointments} />
    </div>
  )
}

export default Dashboard


