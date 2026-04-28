import { useEffect, useRef, useState } from 'react';
import { FiPlus, FiUsers } from 'react-icons/fi';
import CustomerForm from './components/CustomerForm';
import CustomerTable from './components/CustomerTable';
import { addCustomer, fetchCustomers, removeCustomer } from './api';

const initialForm = { name: '', email: '', phone: '' };

const validate = (form) => {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.phone.trim()) errors.phone = 'Phone is required.';
  return errors;
};

function App() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [showForm, setShowForm] = useState(false);
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openForm = () => {
    if (showForm) {
      scrollToForm();
    } else {
      setShowForm(true);
    }
  };

  useEffect(() => {
    if (showForm) {
      scrollToForm();
    }
  }, [showForm]);

  const loadCustomers = async () => {
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetchCustomers();
      setCustomers(response.data.customers);
    } catch (error) {
      setStatus({ type: 'error', message: 'Unable to load customers. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);

    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await addCustomer(form);
      setCustomers((prev) => [response.data.customer, ...prev]);
      setForm(initialForm);
      setStatus({ type: 'success', message: 'Customer added successfully.' });
    } catch (error) {
      setStatus({ type: 'error', message: error.response?.data?.error || 'Failed to add customer.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setStatus({ type: '', message: '' });

    try {
      await removeCustomer(id);
      setCustomers((prev) => prev.filter((customer) => customer.id !== id));
      setStatus({ type: 'success', message: 'Customer removed successfully.' });
    } catch (error) {
      setStatus({ type: 'error', message: 'Unable to delete customer. Try again.' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <header className="mb-8 rounded-3xl bg-white p-6 shadow-md ring-1 ring-slate-200">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 shadow-sm">
                <FiUsers className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Customer Management
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
                  Customer Management
                </h1>
                <p className="mt-2 text-sm text-slate-600">{customers.length} total customers</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={openForm}
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700"
              >
                <FiPlus className="mr-2 h-4 w-4" />
                Add Customer
              </button>
              <button
                type="button"
                onClick={loadCustomers}
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
              >
                Refresh
              </button>
            </div>
          </div>
        </header>

        {showForm && (
          <section ref={formRef} className="mb-8 rounded-3xl bg-white p-6 shadow-md ring-1 ring-slate-200">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-slate-900">Add new customer</h2>
              <p className="mt-1 text-sm text-slate-600">Fill in customer details to add a new contact to the dashboard.</p>
            </div>
            <CustomerForm
              form={form}
              onChange={handleChange}
              onSubmit={handleSubmit}
              submitting={submitting}
              errors={errors}
            />
          </section>
        )}

        <section className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-slate-200">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Customer list</h2>
              <p className="mt-1 text-sm text-slate-600">A clean customer table for quick review and management.</p>
            </div>
            <div className="rounded-full bg-slate-50 px-4 py-2 text-sm text-slate-700">
              {customers.length} customers
            </div>
          </div>

          <CustomerTable customers={customers} loading={loading} status={status} onDelete={handleDelete} />
        </section>
      </div>
    </div>
  );
}

export default App;
