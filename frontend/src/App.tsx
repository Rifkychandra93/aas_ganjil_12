import { Routes, Route } from 'react-router-dom'
import Landing from './pages/landing/Landing'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import PembeliLayout from './layouts/PembeliLayout'
import AdminLayout from './layouts/AdminLayout'
import PenjagaLayout from './layouts/PenjagaLayout'
import PembeliDashboard from './pages/pembeli/Dashboard'
import TicketDetail from './pages/pembeli/TicketDetail'
import Checkout from './pages/pembeli/Checkout'
import MyTickets from './pages/pembeli/MyTicket'
import AdminDashboard from './pages/admin/Dashboard'
import AdminEvents from './pages/admin/Events'
import AdminArtist from './pages/admin/Artist'
import AdminTicket from './pages/admin/Ticket'
import SuperadminDashboard from './pages/superadmin/Dashboard'
import SuperadminEvents from './pages/superadmin/Events'
import SuperadminArtist from './pages/superadmin/Artist'
import SuperadminTicket from './pages/superadmin/Ticket'
import SuperadminLogs from './pages/superadmin/Logs'
import SuperadminUsers from './pages/superadmin/Users'
import PenjagaDashboard from './pages/penjaga/Dashboard'
import Scanner from './pages/penjaga/Scanner'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route element={<PembeliLayout />}>
        <Route path="/dashboard" element={<PembeliDashboard />} />
        <Route path="/ticket/:id" element={<TicketDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/my-tickets" element={<MyTickets />} />
      </Route>

      <Route element={<AdminLayout role="ADMIN" />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/artist" element={<AdminArtist />} />
        <Route path="/admin/ticket" element={<AdminTicket />} />
      </Route>

      <Route element={<AdminLayout role="SUPERADMIN" />}>
        <Route path="/superadmin" element={<SuperadminDashboard />} />
        <Route path="/superadmin/events" element={<SuperadminEvents />} />
        <Route path="/superadmin/artist" element={<SuperadminArtist />} />
        <Route path="/superadmin/ticket" element={<SuperadminTicket />} />
        <Route path="/superadmin/logs" element={<SuperadminLogs />} />
        <Route path="/superadmin/users" element={<SuperadminUsers />} />
      </Route>

      <Route element={<PenjagaLayout />}>
        <Route path="/penjaga" element={<PenjagaDashboard />} />
        <Route path="/penjaga/scanner" element={<Scanner embedded />} />
      </Route>

      <Route path="/scanner" element={<Scanner />} />
    </Routes>
  )
}

export default App
