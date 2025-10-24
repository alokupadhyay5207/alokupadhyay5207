import { useState } from 'react';
import api from '../../services/api.js';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      window.location.href = '/admin';
    } catch (e) {
      setMessage(e?.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Admin Login</h1>
      {message && <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 p-3 rounded">{message}</div>}
      <form onSubmit={submit} className="space-y-4">
        <div className="flex flex-col">
          <label className="text-sm text-gray-600">Email</label>
          <input className="border rounded p-2" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div className="flex flex-col">
          <label className="text-sm text-gray-600">Password</label>
          <input type="password" className="border rounded p-2" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        <button className="bg-sky-600 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  );
}
