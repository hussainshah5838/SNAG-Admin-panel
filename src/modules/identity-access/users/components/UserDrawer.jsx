import React, { useEffect, useState } from "react";
import Drawer from "../../../../shared/components/Drawer";
import { getUser, createUser, updateUser } from "../../api/iam.service";

const ROLES = ["admin", "merchant", "client", "retailer"];

const empty = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  role: "client",
  password: "",
};

export default function UserDrawer({ open, onClose, row, onSaved }) {
  const isEdit = !!row;
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!open) return;
    setErr("");
    if (row) {
      setLoading(true);
      getUser(row._id ?? row.id)
        .then((u) => {
          setForm({
            firstName: u.firstName ?? "",
            lastName: u.lastName ?? "",
            email: u.email ?? "",
            phoneNumber: u.phoneNumber ?? "",
            role: u.role ?? "client",
            password: "",
          });
        })
        .catch(() => setErr("Failed to load user details"))
        .finally(() => setLoading(false));
    } else {
      setForm(empty);
    }
  }, [row, open]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const payload = { ...form };
      if (isEdit && !payload.password) delete payload.password;
      if (!payload.phoneNumber) delete payload.phoneNumber;
      if (isEdit) await updateUser(row._id ?? row.id, payload);
      else await createUser(payload);
      onSaved?.();
    } catch (ex) {
      setErr(ex?.message || "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Drawer open={open} onClose={onClose} title={isEdit ? "Edit User" : "Add User"}>
      <form onSubmit={submit} className="space-y-3">
        {err && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
            {err}
          </div>
        )}

        {loading ? (
          <div className="text-sm text-muted py-8 text-center">Loading…</div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <div className="text-sm text-muted mb-1">First Name</div>
                <input className="input w-full" value={form.firstName} onChange={set("firstName")} required />
              </label>
              <label className="block">
                <div className="text-sm text-muted mb-1">Last Name</div>
                <input className="input w-full" value={form.lastName} onChange={set("lastName")} required />
              </label>
            </div>

            <label className="block">
              <div className="text-sm text-muted mb-1">Email</div>
              <input type="email" className="input w-full" value={form.email} onChange={set("email")} required />
            </label>

            <label className="block">
              <div className="text-sm text-muted mb-1">Phone Number <span className="text-muted">(optional)</span></div>
              <input type="tel" className="input w-full" value={form.phoneNumber} onChange={set("phoneNumber")} />
            </label>

            <label className="block">
              <div className="text-sm text-muted mb-1">Role</div>
              <select className="input w-full" value={form.role} onChange={set("role")}>
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <div className="text-sm text-muted mb-1">
                Password {isEdit && <span className="text-muted">(leave blank to keep current)</span>}
              </div>
              <input
                type="password"
                className="input w-full"
                value={form.password}
                onChange={set("password")}
                minLength={8}
                required={!isEdit}
                placeholder={isEdit ? "••••••••" : "Min 8 characters"}
              />
            </label>

            <div className="pt-3 flex items-center justify-end gap-2">
              <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
              <button className="btn" disabled={busy}>{busy ? "Saving…" : "Save"}</button>
            </div>
          </>
        )}
      </form>
    </Drawer>
  );
}
