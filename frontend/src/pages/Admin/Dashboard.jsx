import { useEffect, useState } from 'react';
import api from '../../services/api.js';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export default function AdminDashboard() {
  const [tab, setTab] = useState('students');
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [payments, setPayments] = useState([]);
  const [resultForm, setResultForm] = useState({ name:'', rollNo:'', dob:'', subjects:[{subject:'English',marks:0,grade:'A'}], percentage:0 });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (tab === 'students') {
      api.get('/students', { headers: authHeaders() }).then(r=>setStudents(r.data)).catch(()=>{});
    } else if (tab === 'fees') {
      api.get('/fees/admin/payments', { headers: authHeaders() }).then(r=>setPayments(r.data)).catch(()=>{});
    }
  }, [tab]);

  const uploadResult = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/results', resultForm, { headers: authHeaders() });
      setMessage('Result uploaded');
    } catch (e) {
      setMessage(e?.response?.data?.error || 'Failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/admin/login';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <button onClick={logout} className="text-sm text-red-700 underline">Logout</button>
      </div>

      <div className="flex gap-2 mb-6">
        {['students','fees','results'].map(t => (
          <button key={t} onClick={()=>setTab(t)} className={`px-3 py-2 rounded border ${tab===t?'bg-sky-600 text-white border-sky-600':'bg-white'}`}>{t}</button>
        ))}
      </div>

      {tab === 'students' && (
        <div className="bg-white rounded border p-4">
          <h2 className="font-semibold mb-3">Students</h2>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Name</th>
                  <th className="p-2">Class</th>
                  <th className="p-2">Roll No</th>
                  <th className="p-2">Guardian</th>
                  <th className="p-2">Contact</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s._id} className="border-b align-top">
                    <td className="p-2">
                      {editingId===s._id ? (
                        <input className="border rounded p-1 w-40" value={editForm.name||''} onChange={(e)=>setEditForm({...editForm,name:e.target.value})} />
                      ) : s.name}
                    </td>
                    <td className="p-2">
                      {editingId===s._id ? (
                        <input className="border rounded p-1 w-24" value={editForm.className||''} onChange={(e)=>setEditForm({...editForm,className:e.target.value})} />
                      ) : s.className}
                    </td>
                    <td className="p-2">
                      {editingId===s._id ? (
                        <input className="border rounded p-1 w-24" value={editForm.rollNo||''} onChange={(e)=>setEditForm({...editForm,rollNo:e.target.value})} />
                      ) : s.rollNo}
                    </td>
                    <td className="p-2">
                      {editingId===s._id ? (
                        <input className="border rounded p-1 w-40" value={editForm.guardian||''} onChange={(e)=>setEditForm({...editForm,guardian:e.target.value})} />
                      ) : s.guardian}
                    </td>
                    <td className="p-2">
                      {editingId===s._id ? (
                        <input className="border rounded p-1 w-36" value={editForm.contact||''} onChange={(e)=>setEditForm({...editForm,contact:e.target.value})} />
                      ) : s.contact}
                    </td>
                    <td className="p-2 space-x-2">
                      {editingId===s._id ? (
                        <>
                          <button onClick={async()=>{const r=await api.put(`/students/${s._id}`,editForm,{ headers: authHeaders() }); setStudents(students.map(x=>x._id===s._id?r.data:x)); setEditingId(null); setEditForm({});}} className="text-sm text-emerald-700 underline">Save</button>
                          <button onClick={()=>{setEditingId(null); setEditForm({});}} className="text-sm text-gray-600 underline">Cancel</button>
                        </>
                      ) : (
                        <>
                          <button onClick={()=>{setEditingId(s._id); setEditForm({ name:s.name, className:s.className, rollNo:s.rollNo, guardian:s.guardian, contact:s.contact, address:s.address });}} className="text-sm text-sky-700 underline">Edit</button>
                          <button onClick={async()=>{await api.delete(`/students/${s._id}`,{ headers: authHeaders() }); setStudents(students.filter(x=>x._id!==s._id));}} className="text-sm text-red-700 underline">Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'fees' && (
        <div className="bg-white rounded border p-4">
          <h2 className="font-semibold mb-3">Recent Payments</h2>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="p-2">Roll No</th>
                  <th className="p-2">Amount</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p._id} className="border-b">
                    <td className="p-2">{p.rollNo}</td>
                    <td className="p-2">₹{p.amount}</td>
                    <td className="p-2">{p.status}</td>
                    <td className="p-2">{new Date(p.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'results' && (
        <div className="bg-white rounded border p-4">
          <h2 className="font-semibold mb-3">Upload Result</h2>
          {message && <div className="mb-4 text-sm text-sky-700 bg-sky-50 border border-sky-200 p-3 rounded">{message}</div>}
          <form onSubmit={uploadResult} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ['name','Name'],['rollNo','Roll No'],['dob','DOB (DD-MM-YYYY)'],['percentage','Percentage']
            ].map(([k,l]) => (
              <div key={k} className="flex flex-col">
                <label className="text-sm text-gray-600">{l}</label>
                <input className="border rounded p-2" value={resultForm[k]} onChange={(e)=>setResultForm({...resultForm,[k]:e.target.value})} required />
              </div>
            ))}
            <div className="md:col-span-2">
              <div className="text-sm text-gray-600 mb-2">Subjects</div>
              {resultForm.subjects.map((s, idx) => (
                <div key={idx} className="grid grid-cols-3 gap-2 mb-2">
                  <input className="border rounded p-2" placeholder="Subject" value={s.subject} onChange={(e)=>{
                    const arr=[...resultForm.subjects]; arr[idx].subject=e.target.value; setResultForm({...resultForm,subjects:arr});
                  }} />
                  <input className="border rounded p-2" placeholder="Marks" value={s.marks} onChange={(e)=>{
                    const arr=[...resultForm.subjects]; arr[idx].marks=Number(e.target.value)||0; setResultForm({...resultForm,subjects:arr});
                  }} />
                  <input className="border rounded p-2" placeholder="Grade" value={s.grade} onChange={(e)=>{
                    const arr=[...resultForm.subjects]; arr[idx].grade=e.target.value; setResultForm({...resultForm,subjects:arr});
                  }} />
                </div>
              ))}
              <button type="button" onClick={()=>setResultForm({...resultForm,subjects:[...resultForm.subjects,{subject:'',marks:0,grade:'A'}]})} className="text-sm text-sky-700 underline">Add Subject</button>
            </div>
            <button className="md:col-span-2 bg-sky-600 text-white px-4 py-2 rounded">Upload</button>
          </form>
        </div>
      )}
    </div>
  );
}
