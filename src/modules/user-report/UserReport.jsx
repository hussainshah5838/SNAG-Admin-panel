import React, { useEffect, useState } from "react";
import { StatsCard, DonutChart, BarChart } from "../../shared/charts";
import {
  getOffersRedeemed,
  getRevenueSplit,
} from "../dashboard/api/dashboard.service";
import http from "../../data/admin/http.js";
import SearchBar from "../../shared/components/SearchBar";
import ConfirmDialog from "../../shared/components/ConfirmDialog";
import useDebounce from "../../shared/hooks/useDebounce";

export default function UserReport() {
  const [kpis, setKpis] = useState(null);
  const [offersData, setOffersData] = useState([]);
  const [revenueSplitData, setRevenueSplitData] = useState([]);
  const [busy, setBusy] = useState(true);
  const [period, setPeriod] = useState("month");
  const [weekday, setWeekday] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [tableBusy, setTableBusy] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const debSearch = useDebounce(searchTerm, 300);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function onResize() { setIsMobile(window.innerWidth < 640); }
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Fetch KPIs
  useEffect(() => {
    let mounted = true;
    async function run() {
      setBusy(true);
      try {
        const k = await http.get("/admin/dashboard/kpis");
        if (!mounted) return;
        setKpis(k);
      } catch { /* ignore */ }
      finally { if (mounted) setBusy(false); }
    }
    run();
    return () => { mounted = false; };
  }, []);

  // Fetch charts when period changes
  useEffect(() => {
    let mounted = true;
    async function fetchCharts() {
      setBusy(true);
      try {
        const option = period === "week" ? weekday || null : period === "date" ? selectedDate || null : null;
        const [o, rs] = await Promise.all([
          getOffersRedeemed(period, option),
          getRevenueSplit(period, option),
        ]);
        if (!mounted) return;
        setOffersData(o);
        setRevenueSplitData(rs);
      } catch { /* ignore */ }
      finally { if (mounted) setBusy(false); }
    }
    fetchCharts();
    return () => { mounted = false; };
  }, [period, weekday, selectedDate]);

  // Fetch user list
  useEffect(() => {
    let mounted = true;
    async function load() {
      setTableBusy(true);
      try {
        const params = { page, limit: pageSize, q: debSearch };
        if (statusFilter) params.status = statusFilter;
        const res = await http.get("/admin/users", { params });
        if (!mounted) return;
        setRows(res.items ?? []);
        setTotal(res.total ?? 0);
      } catch { if (mounted) setRows([]); }
      finally { if (mounted) setTableBusy(false); }
    }
    load();
    return () => { mounted = false; };
  }, [page, debSearch, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;

  const cards = busy
    ? [null, null, null, null]
    : [
        { title: "Total Users",       value: kpis?.users?.value,       trend: kpis?.users?.trend },
        { title: "Total Merchants",   value: kpis?.merchants?.value,   trend: kpis?.merchants?.trend },
        { title: "Active Offers",     value: kpis?.offers?.value,      trend: kpis?.offers?.trend },
        { title: "Total Redemptions", value: kpis?.redemptions?.value, trend: kpis?.redemptions?.trend },
      ];

  return (
    <div className="page">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black dark:text-white">User Report</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {cards.map((c, i) => (
          <StatsCard key={i} loading={busy} title={c?.title} value={c?.value} trend={c?.trend} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4 gap-3">
            <h3 className="font-semibold text-black dark:text-white">Revenue Split by Offer Category</h3>
            <div className="flex items-center gap-2">
              <label className="muted text-sm">Show:</label>
              <select className="input text-sm w-auto" value={period} onChange={(e) => { setPeriod(e.target.value); if (e.target.value !== "week") setWeekday(""); if (e.target.value !== "date") setSelectedDate(""); }}>
                <option value="month">This Month</option>
                <option value="week">This Week</option>
                <option value="day">Today</option>
                <option value="date">This Date</option>
              </select>
              {period === "week" && (
                <select className="input text-sm w-auto" value={weekday} onChange={(e) => setWeekday(e.target.value)}>
                  <option value="">All days</option>
                  {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(d => <option key={d}>{d}</option>)}
                </select>
              )}
              {period === "date" && (
                <input type="date" className="input text-sm w-auto" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
              )}
            </div>
          </div>
          <DonutChart data={revenueSplitData} loading={busy} size={220} />
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-black dark:text-white">Redemptions by Category</h3>
            <div className="flex items-center gap-2">
              <label className="muted text-sm">Show:</label>
              <select className="input text-sm w-auto" value={period} onChange={(e) => { setPeriod(e.target.value); if (e.target.value !== "week") setWeekday(""); if (e.target.value !== "date") setSelectedDate(""); }}>
                <option value="month">This Month</option>
                <option value="week">This Week</option>
                <option value="day">Today</option>
                <option value="date">This Date</option>
              </select>
              {period === "week" && (
                <select className="input text-sm w-auto" value={weekday} onChange={(e) => setWeekday(e.target.value)}>
                  <option value="">All days</option>
                  {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(d => <option key={d}>{d}</option>)}
                </select>
              )}
              {period === "date" && (
                <input type="date" className="input text-sm w-auto" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
              )}
            </div>
          </div>
          <BarChart data={offersData} loading={busy} height={240} color="#60a5fa" showValues />
        </div>
      </div>

      {/* User overview table */}
      <div className="mt-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
          <h3 className="text-lg font-semibold text-black dark:text-white">User Overview</h3>
          <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap w-full sm:w-auto">
            <div className="w-full sm:w-auto sm:min-w-[320px]">
              <SearchBar
                placeholder="Search by Name or Email"
                onSearch={(q) => { setSearchTerm(q); setPage(1); }}
              />
            </div>
            <select className="input w-full sm:w-40" value={locationFilter} onChange={(e) => { setLocationFilter(e.target.value); setPage(1); }}>
              <option value="">All Locations</option>
            </select>
            <select className="input w-full sm:w-40" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="card p-0">
          {isMobile ? (
            <div className="divide-y">
              {rows.map((r) => (
                <div key={r.id} className="px-4 py-4">
                  <div className="flex justify-between items-start">
                    <div className="text-sm font-medium">{r.name}</div>
                  </div>
                  <div className="mt-2 text-sm text-slate-500">{r.email}</div>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => { setSelectedUser(r); setModalAction(r.status === "active" ? "suspend" : "activate"); setModalOpen(true); }}
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium shadow-sm ${r.status === "active" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}
                    >
                      {r.status === "active" ? "Active" : "Suspended"}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setSelectedUser(r); setModalAction("delete"); setModalOpen(true); }}
                      className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <path d="M3 6h18M8 6v12a2 2 0 002 2h4a2 2 0 002-2V6M10 6V4a2 2 0 012-2h0a2 2 0 012 2v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-[720px] sm:min-w-full text-sm">
                <thead>
                  <tr className="text-left text-sm text-slate-500">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Mail</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Viewed</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Redeemed</th>
                    <th className="px-4 py-3 w-32">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tableBusy && Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="border-t border-slate-200/60">
                      {Array.from({ length: 7 }).map((__, j) => (
                        <td key={j} className="px-4 py-3"><div className="h-4 bg-slate-200 rounded animate-pulse w-20" /></td>
                      ))}
                    </tr>
                  ))}
                  {!tableBusy && rows.map((r) => (
                    <tr key={r.id} className="border-t" style={{ borderColor: "var(--line)" }}>
                      <td className="px-4 py-3">{r.name}</td>
                      <td className="px-4 py-3">{r.email}</td>
                      <td className="px-4 py-3">—</td>
                      <td className="px-4 py-3">—</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => { setSelectedUser(r); setModalAction(r.status === "active" ? "suspend" : "activate"); setModalOpen(true); }}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium shadow-sm ${r.status === "active" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}
                        >
                          <span>{r.status === "active" ? "Active" : "Suspended"}</span>
                          <svg className="w-3 h-3 opacity-90" viewBox="0 0 24 24" fill="none">
                            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </td>
                      <td className="px-4 py-3">—</td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => { setSelectedUser(r); setModalAction("delete"); setModalOpen(true); }}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                            <path d="M3 6h18M8 6v12a2 2 0 002 2h4a2 2 0 002-2V6M10 6V4a2 2 0 012-2h0a2 2 0 012 2v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <ConfirmDialog
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onConfirm={async () => {
            if (!selectedUser) return setModalOpen(false);
            try {
              if (modalAction === "delete") await http.delete(`/admin/users/${selectedUser.id}`);
              else if (modalAction === "suspend") await http.patch(`/admin/users/${selectedUser.id}/suspend`);
              else if (modalAction === "activate") await http.patch(`/admin/users/${selectedUser.id}/activate`);
              setRows((prev) => modalAction === "delete"
                ? prev.filter((x) => x.id !== selectedUser.id)
                : prev.map((x) => x.id === selectedUser.id ? { ...x, status: modalAction === "suspend" ? "pending" : "active" } : x)
              );
            } catch { /* ignore */ }
            setModalOpen(false);
          }}
          variant={modalAction === "activate" ? "success" : "danger"}
          title={modalAction === "delete" ? "Permanently Delete User?" : modalAction === "suspend" ? "Suspend User?" : "Reactivate User?"}
          message={
            modalAction === "delete" ? "This action cannot be undone." :
            modalAction === "suspend" ? "This user will be temporarily restricted from accessing the platform." :
            "This user's account will be reactivated."
          }
          confirmText={modalAction === "delete" ? "Delete User" : modalAction === "suspend" ? "Suspend User" : "Activate User"}
          cancelText="Cancel"
        />

        <div className="flex items-center justify-between mt-3">
          <div className="muted text-sm">
            {`Showing ${total === 0 ? 0 : start + 1} to ${Math.min(page * pageSize, total)} of ${total} Customers`}
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page <= 1}>&lt;</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .slice(Math.max(0, page - 3), page + 2)
              .map(p => (
                <button key={p} className={p === page ? "btn" : "btn-ghost"} onClick={() => setPage(p)}>{p}</button>
              ))}
            <button className="btn-ghost" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page >= totalPages}>&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
