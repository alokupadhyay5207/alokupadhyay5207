import { useState, useEffect } from 'react';
import api from '../services/api.js';

export default function Fees() {
  const [rollNo, setRollNo] = useState('');
  const [amount, setAmount] = useState(50000); // amount in paise (₹500)
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const createOrder = async (e) => {
    e.preventDefault();
    setStatus('');
    try {
      const res = await api.post('/fees/order', { amount, rollNo });
      setOrder(res.data);
      setStatus('Order created. Proceed to pay.');
    } catch (e) {
      setStatus(e?.response?.data?.error || 'Failed to create order');
    }
  };

  const pay = async () => {
    if (!order) return;
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: 'INR',
      name: 'SRMPS Fees',
      description: `Fees for ${rollNo}`,
      order_id: order.orderId,
      handler: async function (response) {
        try {
          const verifyRes = await api.post('/fees/verify', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            paymentId: order.paymentId,
          });
          setStatus('Payment successful');
          window.open(`${api.defaults.baseURL}/fees/receipt/${order.paymentId}.pdf`, '_blank');
        } catch (err) {
          setStatus('Verification failed');
        }
      },
      prefill: { name: 'SRMPS Student', email: 'student@example.com', contact: '9999999999' },
      theme: { color: '#0ea5e9' },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Fee Submission</h1>
      {status && <div className="mb-4 text-sm text-sky-700 bg-sky-50 border border-sky-200 p-3 rounded">{status}</div>}
      <form onSubmit={createOrder} className="space-y-4">
        <div className="flex flex-col">
          <label className="text-sm text-gray-600">Roll No</label>
          <input className="border rounded p-2" value={rollNo} onChange={(e)=>setRollNo(e.target.value)} required />
        </div>
        <div className="flex flex-col">
          <label className="text-sm text-gray-600">Amount (in paise)</label>
          <input type="number" className="border rounded p-2" value={amount} onChange={(e)=>setAmount(parseInt(e.target.value)||0)} required />
        </div>
        <button className="bg-sky-600 text-white px-4 py-2 rounded">Create Order</button>
      </form>
      {order && (
        <div className="mt-6">
          <button onClick={pay} className="bg-emerald-600 text-white px-4 py-2 rounded">Pay Now</button>
        </div>
      )}
    </div>
  );
}
