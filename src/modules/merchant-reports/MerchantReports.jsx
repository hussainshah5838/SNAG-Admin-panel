import React, { useEffect, useState } from "react";
import { StatsCard, DonutChart, BarChart } from "../../shared/charts";
import { getOffersRedeemed, getRevenueSplit } from "../dashboard/api/dashboard.service";
import http from "../../data/admin/http.js";
import SearchBar from "../../shared/components/SearchBar";
import ConfirmDialog from "../../shared/components/ConfirmDialog";
import useDebounce from "../../shared/hooks/useDebounce";

export default function MerchantReports() {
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

  const [searchTerm, setSearchTerm] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const debSearch = useDebounce(searchTerm, 300);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState(null);
  const [selected, setSelected] = useState(null);

  // KPIs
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
    return () => (mounted = false);
  }, []);

  // Charts
  useEffect(() => {
    let mounted = true;
    async function fetchCharts() {
      setBusy(true);
      try {
        const option = period === "week" ? weekday || null : period === "date" ? selectedDate || null : null;
        const [o, rs] = await Promise.all([getOffersRedeemed(period, option), getRevenueSplit(period, option)]);
        if (!mounted) return;
        setOffersData(o);
        setRevenueSplitData(rs);
      } catch { /* ignore */ }
      finally { if (mounted) setBusy(false); }
    }
    fetchCharts();
    return () => (mounted = false);
  }, [period, weekday, selectedDate]);

  // Merchant list — uses /admin/retailers which returns merchant-role users
  useEffect(() => {
    let mounted = true;
    async function load() {
      setTableBusy(true);
      try {
        const params = { page, limit: pageSize, q: debSearch, role: 'merchant' };
        const res = await http.get("/admin/users", { params });
        if (!mounted) return;
        setRows(res.items ?? []);
        setTotal(res.total ?? 0);
      } catch { if (mounted) setRows([]); }
      finally { if (mounted) setTableBusy(false); }
    }
    load();
    return () => { mounted = false; };
  }, [page, debSearch]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);

  const cards = busy
    ? [null, null, null, null]
    : [
        { title: "Total Merchants",      value: kpis?.merchants?.value, trend: kpis?.merchants?.trend },
        { title: "Total Offers",         value: kpis?.offers?.value,    trend: kpis?.offers?.trend },
        { title: "Total Redemptions",    value: kpis?.redemptions?.value, trend: kpis?.redemptions?.trend },
        { title: "Total Users",          value: kpis?.users?.value,     trend: kpis?.users?.trend },
      ];

  return (
    <div className="page">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black dark:text-white">Merchant Stats</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {cards.map((c, i) => (
          <StatsCard key={i} loading={busy} title={c?.title} value={c?.value} trend={c?.trend} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4 gap-3">
            <h3 className="font-semibold text-black dark:text-white">Offer Distribution by Category</h3>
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
              {period === "date" && <input type="date" className="input text-sm w-auto" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />}
            </div>
          </div>
          <DonutChart data={revenueSplitData} loading={busy} size={220} />
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-black dark:text-white">Merchants by Redemptions</h3>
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
              {period === "date" && <input type="date" className="input text-sm w-auto" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />}
            </div>
          </div>
          <BarChart data={offersData} loading={busy} height={240} color="#60a5fa" showValues />
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Merchant Overview</h3>
          <div className="flex items-center gap-3">
            <div style={{ minWidth: 360 }}>
              <SearchBar placeholder="Search by Name or Email" onSearch={(q) => { setSearchTerm(q); setPage(1); }} />
            </div>
            <select className="input w-40" value={industryFilter} onChange={(e) => { setIndustryFilter(e.target.value); setPage(1); }}>
              <option value="">Industry</option>
            </select>
            <select className="input w-40" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
              <option value="">Status</option>
              <option value="approved">Active</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="min-w-[720px] sm:min-w-full text-sm">
            <thead>
              <tr className="text-left text-sm text-slate-500">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Mail</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Offers</th>
                <th className="px-4 py-3">Views</th>
                <th className="px-4 py-3">Redemption Rate</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 w-32">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tableBusy && Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-t border-slate-200/60">
                  {Array.from({ length: 8 }).map((__, j) => (
                    <td key={j} className="px-4 py-3"><div className="h-4 bg-slate-200 rounded animate-pulse w-20" /></td>
                  ))}
                </tr>
              ))}
              {!tableBusy && rows.map((r) => (
                <tr key={r.id} className="border-t" style={{ borderColor: "var(--line)" }}>
                  <td className="px-4 py-3">{r.name}</td>
                  <td className="px-4 py-3">{r.contact ?? r.email}</td>
                  <td className="px-4 py-3">—</td>
                  <td className="px-4 py-3">{r.offers ?? "—"}</td>
                  <td className="px-4 py-3">—</td>
                  <td className="px-4 py-3">—</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => { setSelected(r); setModalAction(r.status === "active" ? "suspend" : "activate"); setModalOpen(true); }}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium shadow-sm ${r.status === "active" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}
                    >
                      <span>{r.status === "active" ? "Active" : "Suspended"}</span>
                      <svg className="w-3 h-3 opacity-90" viewBox="0 0 24 24" fill="none">
                        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => { setSelected(r); setModalAction("delete"); setModalOpen(true); }}
                      className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                      title="Delete"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <path d="M3 6h18M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6M10 6V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="muted text-sm">
            Showing {total === 0 ? 0 : (currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, total)} of {total} Customers
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost" onClick={() => setPage(s => Math.max(1, s - 1))} disabled={currentPage <= 1}>&lt;</button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} className={i + 1 === currentPage ? "btn" : "btn-ghost"} onClick={() => setPage(i + 1)}>{i + 1}</button>
            ))}
            <button className="btn-ghost" onClick={() => setPage(s => Math.min(totalPages, s + 1))} disabled={currentPage >= totalPages}>&gt;</button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={async () => {
          if (!selected) return setModalOpen(false);
          try {
            if (modalAction === "delete") await http.delete(`/admin/users/${selected.id}`);
            else if (modalAction === "suspend") await http.patch(`/admin/users/${selected.id}/suspend`);
            else if (modalAction === "activate") await http.patch(`/admin/users/${selected.id}/activate`);
            setRows(prev => modalAction === "delete"
              ? prev.filter(x => x.id !== selected.id)
              : prev.map(x => x.id === selected.id ? { ...x, status: modalAction === "suspend" ? "pending" : "active" } : x)
            );
          } catch { /* ignore */ }
          setModalOpen(false);
        }}
        variant={modalAction === "activate" ? "success" : "danger"}
        title={modalAction === "delete" ? "Permanently Delete Merchant?" : modalAction === "suspend" ? "Suspend Merchant?" : "Reactivate Merchant?"}
        message={
          modalAction === "delete" ? "This action cannot be undone. The merchant's profile, activity history, and saved data will be permanently removed from the platform." :
          modalAction === "suspend" ? "The merchant is temporarily restricted from posting new offers. You can unsuspend them anytime from the Merchant Reports." :
          "The merchant will regain full access to their dashboard and all live offers will be visible to users again."
        }
        confirmText={modalAction === "delete" ? "Delete Merchant" : modalAction === "suspend" ? "Suspend Merchant" : "Activate Merchant"}
        cancelText="Cancel"
      />
    </div>
  );
}
