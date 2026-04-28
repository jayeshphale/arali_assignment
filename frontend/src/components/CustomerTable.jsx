import { FiAlertTriangle, FiTrash2 } from 'react-icons/fi';

const CustomerTable = ({ customers, loading, status, onDelete }) => {
  return (
    <div className="space-y-4">
      {status.message && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm ${
            status.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : 'border-rose-200 bg-rose-50 text-rose-700'
          }`}
        >
          {status.message}
        </div>
      )}

      {loading ? (
        <div className="min-h-[220px] rounded-3xl border border-slate-200 bg-slate-50 px-6 py-10 text-center text-slate-500 shadow-sm">
          Loading customers…
        </div>
      ) : customers.length === 0 ? (
        <div className="min-h-[220px] rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center text-slate-500 shadow-sm">
          <FiAlertTriangle className="mx-auto mb-3 h-8 w-8 text-slate-400" />
          <p className="text-lg font-semibold text-slate-900">No customers found</p>
          <p className="mt-2 text-sm text-slate-500">Use the form above to add your first customer.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-slate-600">
              <tr>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em]">Name</th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em]">Email</th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em]">Phone</th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {customers.map((customer, index) => (
                <tr
                  key={customer.id}
                  className={`transition-colors duration-150 hover:bg-slate-50 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                >
                  <td className="px-4 py-4 text-slate-900">{customer.name}</td>
                  <td className="px-4 py-4 text-slate-700">{customer.email}</td>
                  <td className="px-4 py-4 text-slate-700">{customer.phone}</td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() => onDelete(customer.id)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition duration-150 hover:bg-red-100"
                    >
                      <FiTrash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CustomerTable;
