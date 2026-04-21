import React, { useEffect, useState } from "react";
import http from "../../../data/admin/http.js";
import Pagination from "../../../shared/components/Pagination.jsx";
import SkeletonRow from "../../../shared/components/SkeletonRow.jsx";
import useDebounce from "../../../shared/hooks/useDebounce.js";

const ACTION_COLORS = {
  CREATE:   "bg-emerald-100 text-emerald-700",
  UPDATE:   "bg-blue-100 text-blue-700",
  DELETE:   "bg-rose-100 text-rose-700",
  SUSPEND:  "bg-amber-100 text-amber-700",
  ACTIVATE: "bg-teal-100 text-teal-700",
  APPROVE:  "bg-emerald-100 text-emerald-700",
  REJECT:   "bg-rose-100 text-rose-700",
  CANCEL:   "bg-gray-100 text-gray-700",
  FLAG:     "bg-orange-100 text-orange-700",
  ARCHIVE:  "bg-gray-100 text-gray-700",
  IMPORT:   "bg-purple-100 text-purple-700",
  LOGIN:    "bg-sky-100 text-sky-700",
};

function actionClass(action) {
  return ACTION_COLORS[action?.toUpperCase()] ?? "bg-gray-100 text-gray-600";
}

export default function AuditLog() {
  const [items, setItems]     = useState([]);
  const [total, setTotal]     = useState(0);
  const [busy, setBusy]       = useState(true);
  const [page, setPage]       = useState(1);
  const [action, setAction]   = useState("");
  const [resource, setResource] = useState("");
  const [search, setSearch]   = useState("");
  const debSearch             = useDebounce(search, 300);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setBusy(true);
      try {
        const params = { page, limit: 20 };
        if (action)    params.action   = action;
        if (resource)  params.resource = resource;
        const res = await http.get("/admin/audit", { params });
        if (!mounted) return;
        setItems(res.items ?? []);
        setTotal(res.total ?? 0);
      } catch {
        if (mounted) setItems([]);
      } finally {
        if (mounted) setBusy(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [page, action, resource]);

  const filtered = debSearch
    ? items.filter(
        (r) =>
          r.user?.toLowerCase().includes(debSearch.toLowerCase()) ||
          r.userEmail?.toLowerCase().includes(debSearch.toLowerCase()) ||
          r.resource?.toLowerCase().includes(debSearch.toLowerCase())
      )
    : items;

  return (
    <div className="grid gap-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          className="input w-56"
          placeholder="Search user or resource…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="input w-40"
          value={action}
          onChange={(e) => { setAction(e.target.value); setPage(1); }}
        >
          <option value="">All Actions</option>
          {["CREATE","UPDATE","DELETE","SUSPEND","ACTIVATE","APPROVE","REJECT","CANCEL","FLAG","ARCHIVE","IMPORT","LOGIN"].map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
        <select
          className="input w-40"
          value={resource}
          onChange={(e) => { setResource(e.target.value); setPage(1); }}
        >
          <option value="">All Resources</option>
          {["user","retailer","deal","invite","offer","report"].map((r) => (
            <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="text-left text-sm text-muted">
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Resource</th>
              <th className="px-4 py-3">IP</th>
            </tr>
          </thead>
          <tbody>
            {busy && Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} cols={5} />)}
            {!busy && filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted text-sm">
                  No audit logs found
                </td>
              </tr>
            )}
            {!busy && filtered.map((r) => (
              <tr key={r.id} className="border-t border-slate-200/60 text-sm">
                <td className="px-4 py-3 whitespace-nowrap text-muted">
                  {new Date(r.timestamp).toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <div>{r.user}</div>
                  {r.userEmail && <div className="text-xs text-muted">{r.userEmail}</div>}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${actionClass(r.action)}`}>
                    {r.action}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="capitalize">{r.resource}</span>
                  {r.resourceId && (
                    <div className="text-xs text-muted font-mono">{r.resourceId}</div>
                  )}
                </td>
                <td className="px-4 py-3 text-muted text-xs">{r.ipAddress ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} pageSize={20} total={total} onPage={setPage} />
    </div>
  );
}
