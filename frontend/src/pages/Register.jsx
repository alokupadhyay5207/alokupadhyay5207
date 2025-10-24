import { useState } from 'react';
import api from '../services/api.js';

export default function Register() {
  const [form, setForm] = useState({ name: '', className: '', rollNo: '', dob: '', guardian: '', contact: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await api.post('/students', form);
      setMessage('Registration submitted successfully.');
      setForm({ name: '', className: '', rollNo: '', dob: '', guardian: '', contact: '', address: '' });
    } catch (e) {
      setMessage(e?.response?.data?.error || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Student Registration</h1>
      {message && <div className="mb-4 text-sm text-sky-700 bg-sky-50 border border-sky-200 p-3 rounded">{message}</div>}
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          ['name','Full Name'],
          ['className','Class'],
          ['rollNo','Roll No'],
          ['dob','DOB (DD-MM-YYYY)'],
          ['guardian','Guardian Name'],
          ['contact','Contact Number'],
        ].map(([key, label]) => (
          <div key={key} className="flex flex-col">
            <label className="text-sm text-gray-600">{label}</label>
            <input className="border rounded p-2" value={form[key]} onChange={(e)=>setForm({...form,[key]:e.target.value})} required />
          </div>
        ))}
        <div className="md:col-span-2 flex flex-col">
          <label className="text-sm text-gray-600">Address</label>
          <textarea className="border rounded p-2" value={form.address} onChange={(e)=>setForm({...form,address:e.target.value})} required />
        </div>
        <button disabled={loading} className="md:col-span-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded">
          {loading ? 'Submitting...' : 'Submit Registration'}
        </button>
      </form>
    </div>
  );
}
