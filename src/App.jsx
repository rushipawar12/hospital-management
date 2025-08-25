import { useMemo, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import Doctors from './pages/Doctors'
import Appointments from './pages/Appointments'
import Layout from './components/Layout'

function App() {
  const [patients, setPatients] = useState([
    { id: 1, name: 'John Doe', age: 30, disease: 'Flu' },
    { id: 2, name: 'Jane Smith', age: 45, disease: 'Diabetes' },
    { id: 3, name: 'Amit Patel', age: 52, disease: 'Hypertension' },
  ])
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Brown', specialization: 'Cardiology' },
    { id: 2, name: 'Dr. Green', specialization: 'Neurology' },
    { id: 3, name: 'Dr. Lee', specialization: 'General' },
  ])
  const [appointments, setAppointments] = useState([
    { id: 1, patientId: 1, doctorId: 3, datetime: '2025-09-01T10:00' },
  ])

  const counts = useMemo(() => ({
    patients: patients.length,
    doctors: doctors.length,
    appointments: appointments.length,
  }), [patients.length, doctors.length, appointments.length])

  function addPatient(newPatient) {
    setPatients((prev) => [
      ...prev,
      { ...newPatient, id: prev.length ? Math.max(...prev.map(p => p.id)) + 1 : 1 },
    ])
  }

  function deletePatient(id) {
    setPatients((prev) => prev.filter(p => p.id !== id))
    setAppointments((prev) => prev.filter(a => a.patientId !== id))
  }

  function addDoctor(newDoctor) {
    setDoctors((prev) => [
      ...prev,
      { ...newDoctor, id: prev.length ? Math.max(...prev.map(d => d.id)) + 1 : 1 },
    ])
  }

  function deleteDoctor(id) {
    setDoctors((prev) => prev.filter(d => d.id !== id))
    setAppointments((prev) => prev.filter(a => a.doctorId !== id))
  }

  function addAppointment(newAppointment) {
    setAppointments((prev) => [
      ...prev,
      { ...newAppointment, id: prev.length ? Math.max(...prev.map(a => a.id)) + 1 : 1 },
    ])
  }

  function deleteAppointment(id) {
    setAppointments((prev) => prev.filter(a => a.id !== id))
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard counts={counts} />} />
        <Route path="/patients" element={
          <Patients
            patients={patients}
            onAdd={addPatient}
            onDelete={deletePatient}
          />
        } />
        <Route path="/doctors" element={
          <Doctors
            doctors={doctors}
            onAdd={addDoctor}
            onDelete={deleteDoctor}
          />
        } />
        <Route path="/appointments" element={
          <Appointments
            patients={patients}
            doctors={doctors}
            appointments={appointments}
            onAdd={addAppointment}
            onDelete={deleteAppointment}
          />
        } />
      </Routes>
    </Layout>
  )
}

export default App
