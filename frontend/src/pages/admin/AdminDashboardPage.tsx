import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Inbox,
  ShieldCheck,
  Zap,
  Activity,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  FileEdit,
  Layers,
} from "lucide-react";
import { apiClient } from "../../services/api";
import { AdminDashboardStats } from "../../types";


export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get<AdminDashboardStats>("/admin/dashboard");
      setStats(response.data);
    } catch (err: any) {
      if (err.response?.status === 401) {
        setError("Your session has expired or is invalid. Please sign in again.");
      } else {
        setError("Unable to load live dashboard metrics. Please check backend connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome & Console Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60">
              <Zap className="w-3.5 h-3.5 text-emerald-600 fill-emerald-500" />
              Administrative CMS Console
            </span>
            <span className="text-xs text-slate-400 font-mono">Phase 7 Active</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Welcome back, {stats?.admin?.name || "Genesis Administrator"}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            System overview and operational controls for Genesis Power Equipments Pvt. Ltd.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchDashboardStats}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 transition-colors cursor-pointer disabled:opacity-50"
            title="Refresh dashboard metrics"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-amber-600" : ""}`} />
            <span>Refresh Metrics</span>
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div
          role="alert"
          className="flex items-center justify-between p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
        >
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            onClick={fetchDashboardStats}
            className="px-3 py-1 bg-rose-600 text-white rounded-md text-xs font-semibold hover:bg-rose-700 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Equipment in Catalog */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Equipment
            </span>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            {loading ? (
              <div className="h-8 w-16 bg-slate-100 animate-pulse rounded-md" />
            ) : (
              <div className="font-heading text-3xl font-extrabold text-slate-900">
                {stats?.total_products ?? 0}
              </div>
            )}
            <p className="text-xs text-slate-500 mt-1">
              Configured in database catalogue
            </p>
          </div>
        </div>

        {/* Card 2: Active Products */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Active Catalogue
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            {loading ? (
              <div className="h-8 w-16 bg-slate-100 animate-pulse rounded-md" />
            ) : (
              <div className="font-heading text-3xl font-extrabold text-emerald-700">
                {stats?.active_products ?? 0}
              </div>
            )}
            <p className="text-xs text-slate-500 mt-1">
              {stats?.inactive_products ?? 0} inactive / draft items
            </p>
          </div>
        </div>

        {/* Card 3: Engineering Services */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Engineering Services
            </span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            {loading ? (
              <div className="h-8 w-16 bg-slate-100 animate-pulse rounded-md" />
            ) : (
              <div className="font-heading text-3xl font-extrabold text-amber-700">
                {stats?.total_services ?? 0}
              </div>
            )}
            <p className="text-xs text-slate-500 mt-1">
              Active service offerings managed
            </p>
          </div>
        </div>

        {/* Card 4: Enquiries */}
        <Link to="/admin/enquiries" className="block">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-purple-300 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Customer Enquiries
              </span>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                <Inbox className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              {loading ? (
                <div className="h-8 w-16 bg-slate-100 animate-pulse rounded-md" />
              ) : (
                <div className="font-heading text-3xl font-extrabold text-purple-700">
                  {stats?.enquiry_counts?.total_enquiries ?? 0}
                </div>
              )}
              <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-1.5">
                {stats?.enquiry_counts ? (
                  <>
                    <span className="font-semibold text-purple-700">
                      {stats.enquiry_counts.new_quote_requests} new quotes
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-purple-700">
                      {stats.enquiry_counts.open_custom_requirements} open reqs
                    </span>
                    <span>•</span>
                    <span>{stats.enquiry_counts.new_contact_messages} unread</span>
                  </>
                ) : (
                  <span>Active customer enquiry inbox</span>
                )}
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Architecture & Milestone Blueprint */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Phase 5 Complete Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Phase 5 — Auth &amp; Foundation</h2>
              <span className="text-xs text-emerald-600 font-semibold">Completed &amp; Protected</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Secure administrative authentication, token generation, protected dashboard APIs, and role-based route guards are active.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>JWT Bearer Authentication</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Bcrypt Password Security</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Protected Dashboard Metrics</span>
            </div>
          </div>
        </div>

        {/* Phase 6 Complete Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Phase 6 — Admin CMS</h2>
              <span className="text-xs text-emerald-600 font-semibold">Completed &amp; Operational</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Full administrative CMS: Equipment CRUD, dynamic specifications editor, service management, homepage hero copy, corporate contact info, and website banner advisories.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Equipment CRUD &amp; Specs Editor</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Engineering Services CMS</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Homepage, Contact &amp; Announcements</span>
            </div>
          </div>
        </div>

        {/* Phase 7 Active Card */}
        <div className="bg-white p-6 rounded-2xl border border-purple-300/80 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 px-3 py-1 bg-purple-600 text-white font-bold text-[10px] uppercase tracking-wider rounded-bl-lg">
            Active Phase
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <FileEdit className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Phase 7 — Enquiries</h2>
              <span className="text-xs text-purple-700 font-semibold">Active &amp; Connected</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Live customer quotation workflows, custom requirement dispatch, status updates (New, Contacted, In Progress, Quoted, Closed), and direct contact message inbox.
          </p>
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Quotation Request Workflow</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Custom Requirements Review</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Contact Message Inbox &amp; Status Controls</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default AdminDashboardPage;
