import { useState } from 'react';
import api from '../services/api.js';

export default function Results() {
  const [rollNo, setRollNo] = useState('');
  const [dob, setDob] = useState('');
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    setResult(null);
    try {
      const res = await api.post('/results/view', { rollNo, dob });
      setResult(res.data);
    } catch (e) {
      setMessage(e?.response?.data?.error || 'Result not found');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">View Result</h1>
      {message && <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 p-3 rounded">{message}</div>}
      <form onSubmit={submit} className="space-y-4">
        <div className="flex flex-col">
          <label className="text-sm text-gray-600">Roll No</label>
          <input className="border rounded p-2" value={rollNo} onChange={(e)=>setRollNo(e.target.value)} required />
        </div>
        <div className="flex flex-col">
          <label className="text-sm text-gray-600">DOB (DD-MM-YYYY)</label>
          <input className="border rounded p-2" value={dob} onChange={(e)=>setDob(e.target.value)} required />
        </div>
        <button className="bg-sky-600 text-white px-4 py-2 rounded">Search</button>
      </form>

      {result && (
        <div className="mt-6 border rounded p-4 bg-white">
          <div className="font-semibold">{result.name}</div>
          <div className="text-sm text-gray-600">Roll No: {result.rollNo} | DOB: {result.dob}</div>
          <div className="mt-3">
            <div className="font-medium">Subjects</div>
            <ul className="list-disc ml-5">
              {result.subjects.map((s, idx) => (
                <li key={idx}>{s.subject}: {s.marks} ({s.grade})</li>
              ))}
            </ul>
          </div>
          <div className="mt-2">Percentage: <span className="font-semibold">{result.percentage}%</span></div>
          <div className="mt-4">
            <a className="text-sky-700 underline" href={`${api.defaults.baseURL}/results/${result._id}.pdf`} target="_blank" rel="noreferrer">Download Result as PDF</a>
          </div>
        </div>
      )}
    </div>
  );
}
