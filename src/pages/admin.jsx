import { useEffect, useState } from "react";
import LoginPanel from "../components/admin/LoginPanel";
import RegistrationsTable from "../components/admin/RegistrationsTable";
import {
  clearAdminSession,
  DEFAULT_API_BASE,
  getRegistrations,
  loginAdmin,
  readAdminSession,
} from "../services/adminApi";

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [api, setApi] = useState(DEFAULT_API_BASE);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [dashError, setDashError] = useState("");
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const session = readAdminSession();
    setApi(session.apiBase);
    if (session.key) {
      setKey(session.key);
      setLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (!loggedIn) return;
    loadRegistrations();
    // Only reload when the session changes; refreshes are handled by the button.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loggedIn]);

  async function loadRegistrations() {
    setLoading(true);
    setDashError("");

    try {
      const result = await getRegistrations({ apiBase: api, adminKey: key });
      setRows(result.rows);
      setCount(result.count);
    } catch (error) {
      const message = error?.message || "Error loading data";
      setDashError(message);
      setRows([]);

      if (/denied|invalid/i.test(message)) {
        clearAdminSession();
        setLoggedIn(false);
        setLoginError(message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(event) {
    event.preventDefault();
    setLoginError("");

    if (!key.trim()) {
      setLoginError("Admin key is required.");
      return;
    }

    try {
      const session = await loginAdmin({ apiBase: api, adminKey: key });
      setKey(key.trim());
      setApi(session.apiBase);
      setLoggedIn(true);
    } catch (error) {
      setLoginError(error?.message || "Login failed");
    }
  }

  function handleLogout() {
    clearAdminSession();
    setKey("");
    setRows([]);
    setCount(0);
    setLoggedIn(false);
  }

  if (!loggedIn) {
    return (
      <LoginPanel
        adminKey={key}
        apiBase={api}
        error={loginError}
        onAdminKeyChange={setKey}
        onApiBaseChange={setApi}
        onSubmit={handleLogin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9fe] text-[#1a1c1f]">
      <header className="bg-white border-b border-[#e2e2e7] px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-widest uppercase text-[#b22c09]">Admin</p>
          <h1 className="text-xl font-extrabold text-[#020026]">Registrations</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-[#47464e]">{count} registrations</span>
          <button
            type="button"
            onClick={loadRegistrations}
            className="px-4 py-2 rounded-xl border border-[#c8c5cf] font-semibold text-sm"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-[#020026] text-white font-semibold text-sm"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="p-6">
        {dashError ? <p className="text-sm text-red-600 mb-4">{dashError}</p> : null}
        <RegistrationsTable rows={rows} loading={loading} />
      </main>
    </div>
  );
}
