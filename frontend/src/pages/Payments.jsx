import { useEffect, useState } from 'react';
import api from '../api';
import { toast } from 'react-toastify';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [form, setForm] = useState({
    patient: '',
    doctor: '',
    service_name: '',
    amount: '',
    discount_percent: '',
    payment_type: 'Card',
  });

  useEffect(() => {
    api
      .get('/api/payments/')
      .then((res) => setPayments(res.data))
      .catch(() => toast.error('Failed to load payments'));

    api
      .get('/api/patients/')
      .then((res) => setPatients(res.data))
      .catch(() => {});

    api
      .get('/api/doctors/')
      .then((res) => setDoctors(res.data))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  function loadRazorpayScript(src) {
    return new Promise((resolve) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const rupees = Number(form.amount || 0);
    if (!rupees || !form.patient || !form.doctor) {
      toast.error('Enter amount, patient and doctor');
      return;
    }

    let orderRes;
    try {
      // 1) ask backend to create Razorpay order + Payment row
      orderRes = await api.post('/create-payment-order/', {
        amount: rupees,
        patient: Number(form.patient),
        doctor: Number(form.doctor),
        service_name: form.service_name,
        discount_percent: Number(form.discount_percent || 0),
        payment_type: form.payment_type,
      });
    } catch (err) {
      toast.error('Failed to create payment order');
      return;
    }

    const { razorpay_key, order_id, amount, currency, payment_id } = orderRes.data;

    // 2) load Razorpay checkout script
    const ok = await loadRazorpayScript('https://checkout.razorpay.com/v1/checkout.js');
    if (!ok) {
      toast.error('Razorpay SDK failed to load');
      return;
    }

    // 3) open Razorpay checkout
    const options = {
      key: razorpay_key,
      amount,
      currency,
      name: 'ProClinic',
      description: form.service_name || 'Healthcare Payment',
      order_id,
      handler: async function (response) {
        try {
          await api.patch(`/api/payments/${payment_id}/`, {
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            status: 'Paid',
          });

          const listRes = await api.get('/api/payments/');
          setPayments(listRes.data);

          toast.success('Payment successful');
          setForm({
            patient: '',
            doctor: '',
            service_name: '',
            amount: '',
            discount_percent: '',
            payment_type: 'Card',
          });
        } catch {
          toast.error('Payment verification failed');
        }
      },
      theme: { color: '#3399cc' },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div>
      {/* Blue title bar */}
      <h2
        style={{
          margin: '0 0 12px',
          color: '#fff',
          background: '#23527c',
          padding: '10px 16px',
          borderRadius: 3,
        }}
      >
        Payments
      </h2>

      {/* Add Payment form card */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 3,
          border: '1px solid #e3e3e3',
          padding: 16,
          boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
          marginBottom: 16,
        }}
      >
        <h3
          style={{
            marginTop: 0,
            marginBottom: 16,
            color: '#28a745',
            fontSize: 18,
          }}
        >
          Add Payment
        </h3>

        <form onSubmit={handleSubmit}>
          {/* Row 1: patient / department (department is just display for now) */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Patient</label>
              <select
                name="patient"
                value={form.patient}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              >
                <option value="">Select Patient</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.user?.username}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Department</label>
              <select
                disabled
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              >
                <option>—</option>
              </select>
            </div>
          </div>

          {/* Row 2: doctor / admission date (admission date is UI-only) */}
          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Doctor Name</label>
              <select
                name="doctor"
                value={form.doctor}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              >
                <option value="">Select Doctor</option>
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.user?.username} {d.specialization ? `(${d.specialization})` : ''}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Admission Date</label>
              <input
                type="date"
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
          </div>

          {/* Row 3: discharge date */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Discharge Date</label>
            <input
              type="date"
              style={{ width: '50%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
            />
          </div>

          {/* Services section */}
          <h4 style={{ margin: '16px 0 8px', color: '#23527c' }}>Services</h4>
          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Service Name</label>
              <input
                type="text"
                name="service_name"
                value={form.service_name}
                onChange={handleChange}
                placeholder="Service Name"
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Cost of Treatment (₹)</label>
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                placeholder="Amount in rupees"
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
          </div>

          {/* Payment section */}
          <h4 style={{ margin: '16px 0 8px', color: '#23527c' }}>Payment</h4>
          <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Discount (%)</label>
              <input
                type="number"
                name="discount_percent"
                value={form.discount_percent}
                onChange={handleChange}
                placeholder="Discount"
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Advance Paid</label>
              <input
                type="text"
                placeholder="Advance Paid (UI only)"
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Payment Type</label>
              <select
                name="payment_type"
                value={form.payment_type}
                onChange={handleChange}
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              >
                <option value="Check">Check</option>
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Card/Check No</label>
              <input
                type="text"
                placeholder="Card/Check No (UI only)"
                style={{ width: '100%', padding: 8, borderRadius: 3, border: '1px solid #ccc' }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{
              padding: '8px 20px',
              backgroundColor: '#28a745',
              color: '#fff',
              border: 'none',
              borderRadius: 3,
              cursor: 'pointer',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Submit
          </button>
        </form>
      </div>

      {/* Transactions table card */}
           <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 3,
          border: '1px solid #e3e3e3',
          padding: 16,
          boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
        }}
      >

        <h3
          style={{
            marginTop: 0,
            marginBottom: 12,
            color: '#28a745',
            fontSize: 18,
          }}
        >
          Patient Payment Transactions
        </h3>

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: 14,
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Service</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Patient ID</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Amount (₹)</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Discount (%)</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Payment Type</th>
              <th style={{ padding: 8, border: '1px solid #e3e3e3', textAlign: 'left' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{p.service_name}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{p.patient}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  {p.amount != null ? (p.amount / 100).toFixed(2) : '-'}
                </td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{p.discount_percent}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>{p.payment_type}</td>
                <td style={{ padding: 8, border: '1px solid #e3e3e3' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '3px 8px',
                      borderRadius: 12,
                      backgroundColor:
                        p.status === 'Paid'
                          ? '#28a745'
                          : p.status === 'Failed'
                          ? '#dc3545'
                          : '#ffc107',
                      color: '#fff',
                      fontSize: 12,
                    }}
                  >
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}

            {payments.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    padding: 12,
                    textAlign: 'center',
                    color: '#777',
                  }}
                >
                  No payments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payments;
