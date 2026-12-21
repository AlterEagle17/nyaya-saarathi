"use client";

import * as React from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ADMIN_DEMO_USERS } from "@/features/admin/mock-data";

export default function AdminUsersPage() {
  const [query, setQuery] = React.useState("");
  const [roleFilter, setRoleFilter] = React.useState("all");

  const filtered = ADMIN_DEMO_USERS.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const matchesQuery =
      !query.trim() ||
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase());
    return matchesRole && matchesQuery;
  });

  return (
    <div className="space-y-gutter-lg">
      <PageHeader
        title="Platform Users & Role Governance"
        description="View registered accounts across Individual, Advocate, and Admin roles (demonstration data; admin privileges are never assigned via public registration)."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search users by name or email..."
          aria-label="Search users"
        />
        <Select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="all">All Roles</option>
          <option value="individual">Individual</option>
          <option value="advocate">Advocate</option>
          <option value="admin">Admin</option>
        </Select>
      </div>

      <div className="overflow-x-auto rounded-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-border dark:border-dark-border bg-light-surface-container dark:bg-dark-surface-container font-label text-label-sm text-light-on-surface-variant">
              <th className="p-3">User ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-border dark:divide-dark-border font-body text-body-sm">
            {filtered.map((user) => (
              <tr key={user.id}>
                <td className="p-3 font-label text-label-sm">{user.id}</td>
                <td className="p-3 font-medium">{user.name}</td>
                <td className="p-3 text-light-on-surface-variant">{user.email}</td>
                <td className="p-3">
                  <StatusBadge label={user.role} tone="primary" />
                </td>
                <td className="p-3">
                  <StatusBadge
                    label={user.status}
                    tone={user.status === "Active" ? "success" : "warning"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
