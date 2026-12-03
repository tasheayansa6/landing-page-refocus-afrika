export default function RegistrationsTable({ rows, loading }) {
  return (
    <div className="bg-white border border-[#e2e2e7] rounded-2xl overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-[#f3f3f8] text-left">
          <tr>
            <th className="px-4 py-3 font-bold">ID</th>
            <th className="px-4 py-3 font-bold">Name</th>
            <th className="px-4 py-3 font-bold">Age</th>
            <th className="px-4 py-3 font-bold">Email</th>
            <th className="px-4 py-3 font-bold">Phone</th>
            <th className="px-4 py-3 font-bold">Region</th>
            <th className="px-4 py-3 font-bold">Category</th>
            <th className="px-4 py-3 font-bold">Course</th>
            <th className="px-4 py-3 font-bold">Mode</th>
            <th className="px-4 py-3 font-bold">Created</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td className="px-4 py-6" colSpan={10}>
                Loading…
              </td>
            </tr>
          ) : rows.length === 0 ? (
            <tr>
              <td className="px-4 py-6" colSpan={10}>
                No registrations yet.
              </td>
            </tr>
          ) : (
            rows.map((registration) => (
              <tr key={registration.id} className="border-t border-[#e2e2e7] align-top">
                <td className="px-4 py-3">{registration.id}</td>
                <td className="px-4 py-3 font-semibold">{registration.fullName || ""}</td>
                <td className="px-4 py-3">{registration.age ?? ""}</td>
                <td className="px-4 py-3">{registration.email || ""}</td>
                <td className="px-4 py-3">{registration.phone || ""}</td>
                <td className="px-4 py-3">{registration.region || ""}</td>
                <td className="px-4 py-3">{registration.category || ""}</td>
                <td className="px-4 py-3">{registration.course || ""}</td>
                <td className="px-4 py-3">{registration.mode || ""}</td>
                <td className="px-4 py-3">
                  {registration.createdAt ? new Date(registration.createdAt).toLocaleString() : ""}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
