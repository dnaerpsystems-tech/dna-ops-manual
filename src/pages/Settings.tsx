import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import {
  Users,
  Layers,
  Bell,
  ClipboardList,
  Sliders,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { Module, UserAccount, ChangeLog, Client } from '@/types/database';

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* ──────────── Loading Skeleton ──────────── */
function SettingsSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-72" />
      <div className="mt-8 space-y-3">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

/* ──────────── Error State ──────────── */
function ErrorMessage({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
        <AlertTriangle size={24} className="text-red-500" />
      </div>
      <p className="text-sm text-dna-tundora mb-2">{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry} className="gap-2">
        <RefreshCw size={14} />
        Retry
      </Button>
    </div>
  );
}

/* ──────────── Tab: General ──────────── */
function GeneralTab() {
  const [companyName, setCompanyName] = useState('DNA Advisory');
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease }}
      className="space-y-6 max-w-lg"
    >
      <div>
        <label className="block text-sm font-medium text-dna-black mb-1.5">Application Name</label>
        <Input value="DNA Ops" disabled className="bg-dna-pampas opacity-70" />
        <p className="text-xs text-dna-tundora mt-1">This field is read-only.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-dna-black mb-1.5">Company Name</label>
        <Input
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="Enter company name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-dna-black mb-1.5">Theme</label>
        <div className="flex gap-2">
          {(['light', 'dark', 'system'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all capitalize ${
                theme === t
                  ? 'border-dna-pomegranate bg-dna-pomegranate text-white'
                  : 'border-dna-alto text-dna-tundora hover:border-dna-silver'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <Button
        className="bg-dna-black text-white hover:bg-dna-tundora transition-colors"
        onClick={() => { /* save handled here */ }}
      >
        Save Changes
      </Button>
    </motion.div>
  );
}

/* ──────────── Tab: Users ──────────── */
function UsersTab() {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = () => {
    setLoading(true);
    setError(null);
    (supabase as any).from('user_accounts').select('*').order('created_at', { ascending: false }).then((res: any) => res.data).catch(() => [])
      .then((data: any) => setUsers(data as UserAccount[]))
      .catch((err: any) => setError(err.message || 'Failed to load users'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <SettingsSkeleton />;
  if (error) return <ErrorMessage message={error} onRetry={fetchUsers} />;

  const roleBadge = (role: string) => {
    switch (role) {
      case 'super_admin':
        return <Badge className="bg-[#FEE2E2] text-[#DC2626] border-0 hover:bg-[#FEE2E2]">Super Admin</Badge>;
      case 'admin':
        return <Badge className="bg-[#F3E8FF] text-[#9333EA] border-0 hover:bg-[#F3E8FF]">Admin</Badge>;
      case 'consultant':
        return <Badge className="bg-[#DBEAFE] text-[#2563EB] border-0 hover:bg-[#DBEAFE]">Consultant</Badge>;
      default:
        return <Badge className="bg-dna-cream text-dna-tundora border-0 hover:bg-dna-cream">Viewer</Badge>;
    }
  };

  const statusBadge = (isActive: boolean) =>
    isActive ? (
      <Badge className="bg-[#D1FAE5] text-[#059669] border-0 hover:bg-[#D1FAE5]">Active</Badge>
    ) : (
      <Badge className="bg-[#F3F4F6] text-[#6B7280] border-0 hover:bg-[#F3F4F6]">Inactive</Badge>
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease }}
    >
      {users.length === 0 ? (
        <div className="text-center py-12 text-dna-tundora text-sm">No users found.</div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium text-dna-black">
                  {user.full_name ?? '—'}
                </TableCell>
                <TableCell className="text-dna-tundora">{user.email}</TableCell>
                <TableCell>{roleBadge(user.role)}</TableCell>
                <TableCell className="text-dna-tundora">{user.department ?? '—'}</TableCell>
                <TableCell>{statusBadge(user.is_active)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </motion.div>
  );
}

/* ──────────── Tab: Modules ──────────── */
function ModulesTab() {
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>({});

  const fetchModules = () => {
    setLoading(true);
    setError(null);
    (supabase as any).from('modules').select('*').order('sort_order')
      .then((data: any) => {
        setModules(data as Module[]);
        const map: Record<string, boolean> = {};
        data.forEach((m: any) => { map[m.id] = m.is_active; });
        setEnabledMap(map);
      })
      .catch((err: any) => setError(err.message || 'Failed to load modules'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchModules();
  }, []);

  if (loading) return <SettingsSkeleton />;
  if (error) return <ErrorMessage message={error} onRetry={fetchModules} />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease }}
      className="space-y-3"
    >
      {modules.length === 0 ? (
        <div className="text-center py-12 text-dna-tundora text-sm">No modules found.</div>
      ) : (
        modules.map((mod) => (
          <div
            key={mod.id}
            className="flex items-center justify-between p-4 bg-white border border-dna-alto rounded-lg hover:border-dna-silver transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-dna-black">{mod.name}</span>
                <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                  {mod.category}
                </Badge>
              </div>
              <p className="text-xs text-dna-tundora mt-0.5 truncate">{mod.description ?? 'No description'}</p>
            </div>
            <Switch
              checked={enabledMap[mod.id] ?? mod.is_active}
              onCheckedChange={(checked) => {
                setEnabledMap((prev) => ({ ...prev, [mod.id]: checked }));
              }}
            />
          </div>
        ))
      )}
    </motion.div>
  );
}

/* ──────────── Tab: Notifications ──────────── */
function NotificationsTab() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [newClientAlerts, setNewClientAlerts] = useState(true);
  const [manualCompletionAlerts, setManualCompletionAlerts] = useState(false);
  const [issueAssignmentAlerts, setIssueAssignmentAlerts] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease }}
      className="space-y-5 max-w-lg"
    >
      <div className="flex items-center justify-between p-4 bg-white border border-dna-alto rounded-lg">
        <div>
          <p className="text-sm font-medium text-dna-black">Email Notifications</p>
          <p className="text-xs text-dna-tundora">Receive email updates for important events</p>
        </div>
        <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
      </div>

      <div className="flex items-center justify-between p-4 bg-white border border-dna-alto rounded-lg">
        <div>
          <p className="text-sm font-medium text-dna-black">New Client Alerts</p>
          <p className="text-xs text-dna-tundora">Get notified when a new client is added</p>
        </div>
        <Switch checked={newClientAlerts} onCheckedChange={setNewClientAlerts} />
      </div>

      <div className="flex items-center justify-between p-4 bg-white border border-dna-alto rounded-lg">
        <div>
          <p className="text-sm font-medium text-dna-black">Manual Completion Alerts</p>
          <p className="text-xs text-dna-tundora">Get notified when a manual is completed</p>
        </div>
        <Switch checked={manualCompletionAlerts} onCheckedChange={setManualCompletionAlerts} />
      </div>

      <div className="flex items-center justify-between p-4 bg-white border border-dna-alto rounded-lg">
        <div>
          <p className="text-sm font-medium text-dna-black">Issue Assignment Alerts</p>
          <p className="text-xs text-dna-tundora">Get notified when an issue is assigned to you</p>
        </div>
        <Switch checked={issueAssignmentAlerts} onCheckedChange={setIssueAssignmentAlerts} />
      </div>

      <Button
        className="bg-dna-black text-white hover:bg-dna-tundora transition-colors"
        onClick={() => { /* save handled here */ }}
      >
        Save Preferences
      </Button>
    </motion.div>
  );
}

/* ──────────── Tab: Audit Log ──────────── */
function AuditLogTab() {
  const [logs, setLogs] = useState<ChangeLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLogs = () => {
    setLoading(true);
    setError(null);
    (supabase as any).from('change_logs').select('*').order('changed_at', { ascending: false }).limit(50)
      .then((data: any) => setLogs(data as ChangeLog[]))
      .catch((err: any) => setError(err.message || 'Failed to load audit log'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  if (loading) return <SettingsSkeleton />;
  if (error) return <ErrorMessage message={error} onRetry={fetchLogs} />;

  const actionBadge = (action: string) => {
    switch (action) {
      case 'INSERT':
        return <Badge className="bg-[#D1FAE5] text-[#059669] border-0 hover:bg-[#D1FAE5]">Insert</Badge>;
      case 'UPDATE':
        return <Badge className="bg-[#DBEAFE] text-[#2563EB] border-0 hover:bg-[#DBEAFE]">Update</Badge>;
      case 'DELETE':
        return <Badge className="bg-[#FEE2E2] text-[#DC2626] border-0 hover:bg-[#FEE2E2]">Delete</Badge>;
      default:
        return <Badge variant="outline">{action}</Badge>;
    }
  };

  const formatTimestamp = (ts: string) => {
    const d = new Date(ts);
    return d.toLocaleString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease }}
    >
      {logs.length === 0 ? (
        <div className="text-center py-12 text-dna-tundora text-sm">No audit log entries found.</div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Table</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>User</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="text-dna-tundora text-xs whitespace-nowrap">
                  {formatTimestamp(log.changed_at)}
                </TableCell>
                <TableCell className="text-sm font-medium text-dna-black">{log.table_name}</TableCell>
                <TableCell>{actionBadge(log.action)}</TableCell>
                <TableCell className="text-dna-tundora text-xs">
                  {log.changed_by ?? 'System'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </motion.div>
  );
}

/* ──────────── Main Settings Page ──────────── */
export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');

  const tabItems = [
    { value: 'general', label: 'General', icon: Sliders },
    { value: 'users', label: 'Users', icon: Users },
    { value: 'modules', label: 'Modules', icon: Layers },
    { value: 'notifications', label: 'Notifications', icon: Bell },
    { value: 'audit', label: 'Audit Log', icon: ClipboardList },
  ];

  return (
    <div className="py-2">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease }}
        className="mb-6"
      >
        <h1 className="text-3xl font-semibold tracking-tight text-dna-black">Settings</h1>
        <p className="mt-1 text-sm text-dna-tundora">Configure the DNA Ops platform</p>
      </motion.div>

      {/* Tabs Layout */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex gap-6 items-start">
        {/* Left Sidebar */}
        <TabsList className="flex-col h-auto w-52 bg-transparent p-0 gap-1">
          {tabItems.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.value;
            return (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className={`w-full justify-start gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium border transition-all ${
                  isActive
                    ? 'border-dna-alto bg-white text-dna-black shadow-sm'
                    : 'border-transparent text-dna-tundora hover:text-dna-black hover:bg-dna-pampas'
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </TabsTrigger>
            );
          })}
        </TabsList>

        {/* Right Content */}
        <div className="flex-1 min-w-0">
          <TabsContent value="general" className="mt-0">
            <div className="bg-white rounded-xl border border-dna-alto p-6">
              <h2 className="text-xl font-semibold tracking-tight mb-4">General Settings</h2>
              <GeneralTab />
            </div>
          </TabsContent>

          <TabsContent value="users" className="mt-0">
            <div className="bg-white rounded-xl border border-dna-alto p-6">
              <h2 className="text-xl font-semibold tracking-tight mb-4">User Accounts</h2>
              <UsersTab />
            </div>
          </TabsContent>

          <TabsContent value="modules" className="mt-0">
            <div className="bg-white rounded-xl border border-dna-alto p-6">
              <h2 className="text-xl font-semibold tracking-tight mb-4">Module Configuration</h2>
              <ModulesTab />
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="mt-0">
            <div className="bg-white rounded-xl border border-dna-alto p-6">
              <h2 className="text-xl font-semibold tracking-tight mb-4">Notification Preferences</h2>
              <NotificationsTab />
            </div>
          </TabsContent>

          <TabsContent value="audit" className="mt-0">
            <div className="bg-white rounded-xl border border-dna-alto p-6">
              <h2 className="text-xl font-semibold tracking-tight mb-4">Audit Log</h2>
              <AuditLogTab />
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
