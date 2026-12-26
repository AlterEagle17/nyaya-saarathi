"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  MoreHorizontal,
  Scale,
  Search,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import {
  ADMIN_DEMO_USERS,
  type AdminDemoUser,
  type AdminUserRole,
  type AdminUserStatus,
} from "@/features/admin/mock-data";

type RoleFilter = "all" | AdminUserRole;
type StatusFilter = "all" | AdminUserStatus;

function getRoleBadgeClass(role: AdminUserRole): string {
  switch (role) {
    case "advocate":
      return "bg-[#315CFF]/15 text-[#315CFF]";
    case "admin":
      return "bg-[#17212B] text-white";
    default:
      return "bg-[#F6F5F0] text-[#17212B] border border-slate-200";
  }
}

function getStatusBadgeClass(status: AdminUserStatus): string {
  switch (status) {
    case "Active":
      return "bg-[#C8E6A0] text-[#17212B]";
    case "Verification Pending":
      return "bg-amber-100 text-amber-900";
    case "Suspended":
      return "bg-red-100 text-red-900";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminDemoUser[]>(ADMIN_DEMO_USERS);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedUser, setSelectedUser] = useState<AdminDemoUser | null>(null);
  const [openMenuUserId, setOpenMenuUserId] = useState<string | null>(null);
  const [pendingStatusChange, setPendingStatusChange] = useState<{
    user: AdminDemoUser;
    nextStatus: AdminUserStatus;
  } | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (statusFilter !== "all" && u.status !== statusFilter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q)
      );
    });
  }, [users, query, roleFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedUsers = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const totalUsers = users.length;
  const individualCount = users.filter((u) => u.role === "individual").length;
  const advocateCount = users.filter((u) => u.role === "advocate").length;
  const activeCount = users.filter((u) => u.status === "Active").length;

  const hasFilters =
    query.trim().length > 0 || roleFilter !== "all" || statusFilter !== "all";

  const clearFilters = () => {
    setQuery("");
    setRoleFilter("all");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const handleExportCsv = () => {
    const header = "User ID,Name,Email,Role,Status,Registration Date,Last Active\n";
    const rows = filtered
      .map(
        (u) =>
          `"${u.id}","${u.name}","${u.email}","${u.role}","${u.status}","${u.registrationDate}","${u.lastActive}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nyaya-saarathi-demo-users.csv";
    link.click();
    URL.revokeObjectURL(url);
    setExportNotice(`Exported ${filtered.length} illustrative user record(s) to CSV.`);
  };

  const handleConfirmStatusChange = () => {
    if (!pendingStatusChange) return;
    const { user, nextStatus } = pendingStatusChange;
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, status: nextStatus } : u))
    );
    setSelectedUser((prev) =>
      prev && prev.id === user.id ? { ...prev, status: nextStatus } : prev
    );
    setPendingStatusChange(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17212B]">
            Platform Users &amp; Role Governance
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage registered Individual, Advocate, and Admin accounts across the Nyaya Saarathi
            platform (illustrative sample data; admin privileges are never assigned via public
            registration).
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="px-4 py-2.5 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold inline-flex items-center gap-2 shrink-0 transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" /> Export Users
        </button>
      </div>

      {exportNotice && (
        <div className="px-4 py-2.5 rounded bg-[#C8E6A0]/40 border border-[#C8E6A0] text-xs font-semibold text-[#17212B] flex items-center justify-between gap-2">
          <span>{exportNotice}</span>
          <button
            type="button"
            onClick={() => setExportNotice(null)}
            className="text-slate-600 hover:text-[#17212B]"
            aria-label="Dismiss export notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* User Statistics */}
      <section
        aria-label="User Statistics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-md p-4 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Users (Sample)</p>
            <p className="font-display text-2xl font-bold text-[#17212B] mt-1 tabular-nums">
              {totalUsers}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">All demo roles</p>
          </div>
          <span className="w-9 h-9 rounded bg-[#F6F5F0] border border-slate-200 flex items-center justify-center text-[#17212B]">
            <Users className="w-4 h-4" />
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Individual Accounts</p>
            <p className="font-display text-2xl font-bold text-[#17212B] mt-1 tabular-nums">
              {individualCount}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">Legal seekers</p>
          </div>
          <span className="w-9 h-9 rounded bg-[#F6F5F0] border border-slate-200 flex items-center justify-center text-[#315CFF]">
            <UserCheck className="w-4 h-4" />
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Advocate Accounts</p>
            <p className="font-display text-2xl font-bold text-[#315CFF] mt-1 tabular-nums">
              {advocateCount}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">Bar Council verified &amp; pending</p>
          </div>
          <span className="w-9 h-9 rounded bg-[#315CFF]/10 flex items-center justify-center text-[#315CFF]">
            <Scale className="w-4 h-4" />
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-md p-4 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Active Accounts</p>
            <p className="font-display text-2xl font-bold text-[#17212B] mt-1 tabular-nums">
              {activeCount}
            </p>
            <p className="text-xs font-medium text-[#17212B] bg-[#C8E6A0]/50 px-2 py-0.5 rounded-full w-fit mt-1">
              Good standing
            </p>
          </div>
          <span className="w-9 h-9 rounded bg-[#C8E6A0]/50 flex items-center justify-center text-[#17212B]">
            <ShieldCheck className="w-4 h-4" />
          </span>
        </div>
      </section>

      {/* Search & Filters Toolbar */}
      <section className="bg-white border border-slate-200 rounded-md p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by name, email, or user ID..."
            aria-label="Search users"
            className="w-full pl-9 pr-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value as RoleFilter);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-xs font-medium text-[#17212B]"
          >
            <option value="all">All Roles</option>
            <option value="individual">Individual</option>
            <option value="advocate">Advocate</option>
            <option value="admin">Admin</option>
          </select>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as StatusFilter);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded bg-[#F6F5F0] border border-slate-200 text-xs font-medium text-[#17212B]"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Verification Pending">Verification Pending</option>
            <option value="Suspended">Suspended</option>
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="px-3 py-2 rounded border border-slate-200 bg-white hover:border-[#315CFF] text-xs font-semibold text-[#17212B] cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>
      </section>

      {/* Users Table (Desktop/Tablet) & Cards (Mobile) */}
      <section className="bg-white border border-slate-200 rounded-md overflow-hidden">
        {paginatedUsers.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Users className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="font-display text-base font-semibold text-[#17212B]">
              No matching platform users
            </p>
            <p className="text-sm text-slate-500">
              Try adjusting your search query, role, or status filters.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2 rounded bg-[#315CFF] text-white text-xs font-semibold"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop / Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F6F5F0] text-xs font-semibold text-slate-500">
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Registration Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Last Active</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {paginatedUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-[#F6F5F0]/60 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-[#17212B] text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {user.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-[#17212B] truncate">{user.name}</p>
                            <p className="text-xs text-slate-500 tabular-nums">{user.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 text-xs">{user.email}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${getRoleBadgeClass(
                            user.role
                          )}`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {user.registrationDate}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusBadgeClass(
                            user.status
                          )}`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {user.lastActive}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5 relative">
                          <button
                            type="button"
                            onClick={() => setSelectedUser(user)}
                            className="px-2.5 py-1.5 rounded border border-slate-200 bg-[#F6F5F0] hover:border-[#315CFF] text-xs font-semibold text-[#17212B] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" /> View Details
                          </button>
                          <button
                            type="button"
                            aria-label={`More actions for ${user.name}`}
                            onClick={() =>
                              setOpenMenuUserId((prev) => (prev === user.id ? null : user.id))
                            }
                            className="p-1.5 rounded border border-slate-200 bg-white hover:border-[#315CFF] text-[#17212B] cursor-pointer"
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>

                          {openMenuUserId === user.id && (
                            <div className="absolute right-0 top-9 w-48 bg-white border border-slate-200 rounded-md shadow-sm z-20 py-1 text-left">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedUser(user);
                                  setOpenMenuUserId(null);
                                }}
                                className="w-full px-3 py-1.5 text-xs font-medium text-[#17212B] hover:bg-[#F6F5F0] text-left"
                              >
                                View Details
                              </button>
                              {user.role === "advocate" && (
                                <Link
                                  href="/admin/verification-queue"
                                  onClick={() => setOpenMenuUserId(null)}
                                  className="block px-3 py-1.5 text-xs font-medium text-[#315CFF] hover:bg-[#F6F5F0]"
                                >
                                  View Verification
                                </Link>
                              )}
                              {user.role !== "admin" && (
                                <>
                                  {user.status !== "Active" ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMenuUserId(null);
                                        setPendingStatusChange({ user, nextStatus: "Active" });
                                      }}
                                      className="w-full px-3 py-1.5 text-xs font-medium text-emerald-700 hover:bg-[#F6F5F0] text-left"
                                    >
                                      Activate Account
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMenuUserId(null);
                                        setPendingStatusChange({ user, nextStatus: "Inactive" });
                                      }}
                                      className="w-full px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-[#F6F5F0] text-left"
                                    >
                                      Deactivate Account
                                    </button>
                                  )}
                                  {user.status !== "Suspended" && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenMenuUserId(null);
                                        setPendingStatusChange({ user, nextStatus: "Suspended" });
                                      }}
                                      className="w-full px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 text-left"
                                    >
                                      Suspend Account
                                    </button>
                                  )}
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked User Cards */}
            <div className="md:hidden divide-y divide-slate-200">
              {paginatedUsers.map((user) => (
                <div key={user.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#17212B] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {user.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#17212B] truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold shrink-0 ${getStatusBadgeClass(
                        user.status
                      )}`}
                    >
                      {user.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold capitalize ${getRoleBadgeClass(
                        user.role
                      )}`}
                    >
                      {user.role}
                    </span>
                    <span className="tabular-nums">{user.id}</span>
                    <span>• Joined {user.registrationDate}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedUser(user)}
                      className="px-3 py-1.5 rounded border border-slate-200 bg-[#F6F5F0] text-xs font-semibold text-[#17212B]"
                    >
                      View Details
                    </button>
                    {user.role === "advocate" && (
                      <Link
                        href="/admin/verification-queue"
                        className="px-3 py-1.5 rounded border border-[#315CFF] text-xs font-semibold text-[#315CFF]"
                      >
                        View Verification
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Footer */}
            <div className="px-4 py-3 border-t border-slate-200 bg-[#F6F5F0]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span>Rows per page:</span>
                <select
                  aria-label="Rows per page"
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-2 py-1 rounded bg-white border border-slate-200 text-xs font-medium text-[#17212B]"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                <span className="tabular-nums">
                  • Total: <strong>{filtered.length}</strong> user(s)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="tabular-nums">
                  Page {safePage} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="p-1.5 rounded border border-slate-200 bg-white disabled:opacity-40 hover:border-[#315CFF]"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4 text-[#17212B]" />
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="p-1.5 rounded border border-slate-200 bg-white disabled:opacity-40 hover:border-[#315CFF]"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4 text-[#17212B]" />
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Right-Side User Details Drawer */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/35"
            onClick={() => setSelectedUser(null)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full max-w-md bg-white h-full border-l border-slate-200 flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-6">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#17212B] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {selectedUser.initials}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#17212B]">
                      {selectedUser.name}
                    </h2>
                    <p className="text-xs text-slate-500 tabular-nums">{selectedUser.id}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  aria-label="Close user details"
                  className="p-1.5 rounded border border-slate-200 text-slate-500 hover:text-[#17212B]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Account Profile
                </h3>
                <DetailRow label="Email" value={selectedUser.email} />
                <DetailRow label="Role" value={selectedUser.role} capitalize />
                <DetailRow label="Status" value={selectedUser.status} />
                <DetailRow label="Location" value={selectedUser.location} />
                <DetailRow label="Registered" value={selectedUser.registrationDate} />
                <DetailRow label="Last Active" value={selectedUser.lastActive} />
              </div>

              {selectedUser.role === "advocate" && selectedUser.advocateVerification && (
                <div className="p-4 rounded bg-[#F6F5F0] border border-slate-200 space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#315CFF] flex items-center gap-1.5">
                    <BadgeCheck className="w-4 h-4" /> Advocate Verification Details
                  </h3>
                  <DetailRow
                    label="Enrolment No."
                    value={selectedUser.advocateVerification.enrollmentNo}
                  />
                  <DetailRow
                    label="Bar Council"
                    value={selectedUser.advocateVerification.barCouncil}
                  />
                  <DetailRow
                    label="Review Status"
                    value={selectedUser.advocateVerification.verificationStatus}
                  />
                  <Link
                    href="/admin/verification-queue"
                    className="mt-2 block w-full py-2 px-3 rounded bg-[#315CFF] text-white hover:bg-[#17212B] text-center text-xs font-semibold"
                  >
                    Open in Verification Queue
                  </Link>
                </div>
              )}
            </div>

            {selectedUser.role !== "admin" && (
              <div className="p-5 border-t border-slate-200 bg-[#F6F5F0] flex flex-wrap gap-2">
                {selectedUser.status !== "Active" ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPendingStatusChange({ user: selectedUser, nextStatus: "Active" })
                    }
                    className="flex-1 py-2 px-3 rounded bg-[#315CFF] text-white text-xs font-semibold"
                  >
                    Activate Account
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setPendingStatusChange({ user: selectedUser, nextStatus: "Inactive" })
                    }
                    className="flex-1 py-2 px-3 rounded border border-slate-300 bg-white text-xs font-semibold text-[#17212B]"
                  >
                    Deactivate
                  </button>
                )}
                {selectedUser.status !== "Suspended" && (
                  <button
                    type="button"
                    onClick={() =>
                      setPendingStatusChange({ user: selectedUser, nextStatus: "Suspended" })
                    }
                    className="flex-1 py-2 px-3 rounded bg-red-50 border border-red-200 text-red-700 text-xs font-semibold"
                  >
                    Suspend
                  </button>
                )}
              </div>
            )}
          </aside>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingStatusChange)}
        onClose={() => setPendingStatusChange(null)}
        onConfirm={handleConfirmStatusChange}
        title={`Set ${pendingStatusChange?.user.name ?? "User"} to ${
          pendingStatusChange?.nextStatus ?? ""
        }?`}
        description="This updates the account status in the frontend demo state only. Live Supabase role and account governance is not connected."
        confirmLabel="Confirm Status Change"
        danger={pendingStatusChange?.nextStatus === "Suspended"}
      />
    </div>
  );
}

function DetailRow({
  label,
  value,
  capitalize = false,
}: {
  label: string;
  value: string;
  capitalize?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5 border-b border-slate-100 text-xs">
      <span className="text-slate-500 shrink-0">{label}</span>
      <span
        className={`font-semibold text-[#17212B] text-right ${
          capitalize ? "capitalize" : ""
        }`}
      >
        {value}
      </span>
    </div>
  );
}
