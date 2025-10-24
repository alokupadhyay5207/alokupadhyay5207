import { Routes, Route } from 'react-router-dom';
import Home from './Home.jsx';
import Register from './Register.jsx';
import Fees from './Fees.jsx';
import Results from './Results.jsx';
import AdminLogin from './Admin/Login.jsx';
import AdminDashboard from './Admin/Dashboard.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admissions" element={<Register />} />
          <Route path="/fees" element={<Fees />} />
          <Route path="/results" element={<Results />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
