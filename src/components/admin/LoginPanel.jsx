export default function LoginPanel({
  adminKey,
  apiBase,
  error,
  onAdminKeyChange,
  onApiBaseChange,
  onSubmit,
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#f9f9fe] text-[#1a1c1f]">
      <form
        className="w-full max-w-md bg-white border border-[#e2e2e7] rounded-2xl p-8 shadow-sm"
        onSubmit={onSubmit}
      >
        <p className="text-xs font-bold tracking-widest uppercase text-[#b22c09] mb-2">
          Admin only
        </p>
        <h1 className="text-2xl font-extrabold text-[#020026] mb-2">EYAI Dashboard</h1>
        <p className="text-sm text-[#47464e] mb-6">
          Enter the admin key to view registrations. Not linked on the public site.
        </p>
        <label className="block text-sm font-semibold mb-2" htmlFor="adminKey">
          Admin key
        </label>
        <input
          id="adminKey"
          type="password"
          value={adminKey}
          autoComplete="current-password"
          onChange={(event) => onAdminKeyChange(event.target.value)}
          className="w-full border border-[#c8c5cf] rounded-xl px-4 py-3 mb-4 outline-none focus:border-[#b22c09]"
        />
        <label className="block text-sm font-semibold mb-2" htmlFor="apiBase">
          API base URL
        </label>
        <input
          id="apiBase"
          type="text"
          value={apiBase}
          onChange={(event) => onApiBaseChange(event.target.value)}
          className="w-full border border-[#c8c5cf] rounded-xl px-4 py-3 mb-4 outline-none focus:border-[#b22c09]"
        />
        {error ? <p className="text-sm text-red-600 mb-3">{error}</p> : null}
        <button
          type="submit"
          className="w-full bg-[#b22c09] text-white font-bold rounded-xl py-3 hover:bg-[#8a1c00]"
        >
          Open dashboard
        </button>
      </form>
    </div>
  );
}
