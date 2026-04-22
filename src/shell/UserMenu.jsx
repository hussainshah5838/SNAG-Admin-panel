import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../routes/paths";
import { signOut, getCurrentUser } from "../auth/api/auth.service";

export default function UserMenu() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const user = getCurrentUser();

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  async function handleLogout() {
    await signOut();
    navigate(PATHS.LOGIN);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        className="h-9 w-9 rounded-full overflow-hidden border btn-ghost"
        style={{ borderColor: "var(--line)" }}
        onClick={() => setOpen((v) => !v)}
        aria-label="User menu"
      >
        <img src={user?.avatarUrl || "https://i.pravatar.cc/80"} alt="avatar" className="h-full w-full object-cover" />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-48 rounded-xl border shadow-xl z-50 py-1"
          style={{ background: "var(--card)", borderColor: "var(--line)" }}
        >
          {user && (
            <div className="px-3 py-2 border-b" style={{ borderColor: "var(--line)" }}>
              <div className="text-sm font-medium truncate">{user.firstName ?? user.email}</div>
              <div className="text-xs text-muted truncate">{user.role}</div>
            </div>
          )}
          <button
            className="w-full text-left px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
            onClick={() => { setOpen(false); navigate(PATHS.ACCOUNT_SETTINGS); }}
          >
            Account Settings
          </button>
          <button
            className="w-full text-left px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
            onClick={() => { setOpen(false); navigate(PATHS.SETTINGS_ADMIN_CONTROLS); }}
          >
            Admin Controls
          </button>
          <div className="border-t my-1" style={{ borderColor: "var(--line)" }} />
          <button
            className="w-full text-left px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20"
            onClick={handleLogout}
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
