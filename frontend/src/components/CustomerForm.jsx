const CustomerForm = ({ form, onChange, onSubmit, submitting, errors }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Add customer</h2>
        <p className="mt-1 text-sm text-slate-600">Enter customer details to add them to the dashboard.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Name</span>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="Jayesh Phale"
            autoComplete="off"
          />
          {errors.name && <p className="mt-2 text-xs text-rose-600">{errors.name}</p>}
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="jayeshphale5@gmail.com"
            autoComplete="off"
          />
          {errors.email && <p className="mt-2 text-xs text-rose-600">{errors.email}</p>}
        </label>

        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-slate-700">Phone</span>
          <input
            name="phone"
            value={form.phone}
            onChange={onChange}
            className="mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="(91) 8975142143"
            autoComplete="off"
          />
          {errors.phone && <p className="mt-2 text-xs text-rose-600">{errors.phone}</p>}
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition duration-150 hover:shadow-lg hover:from-indigo-700 hover:to-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Saving...' : 'Add Customer'}
      </button>
    </form>
  );
};

export default CustomerForm;
