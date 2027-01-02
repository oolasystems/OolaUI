import { useCallback, useEffect, useMemo, useState } from 'react';
import { platformAccessService } from '../../../../shared/services/platform-access-service';
import type { PlatformRole, PlatformUser } from '../../../../shared/types/platform-access';
import {
  OolaAlert,
  OolaButton,
  OolaCard,
  OolaCheckbox,
  OolaSearch,
} from '../../../../components';

export default function PlatformAccessPage() {
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [roles, setRoles] = useState<PlatformRole[]>([]);
  const [selected, setSelected] = useState<PlatformUser | null>(null);
  const [selectedRoleIds, setSelectedRoleIds] = useState<number[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [userResult, roleResult] = await Promise.all([
        platformAccessService.listUsers(search),
        platformAccessService.listRoles(),
      ]);
      setUsers(userResult.data);
      setRoles(roleResult.data);
      const activeUser = userResult.data.find(user => user.id === selected?.id) ?? userResult.data[0] ?? null;
      setSelected(activeUser);
      setSelectedRoleIds(activeUser
        ? roleResult.data.filter(role => activeUser.roles.includes(role.name)).map(role => role.id)
        : []);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to load platform access.');
    } finally {
      setLoading(false);
    }
  }, [search, selected?.id]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 180);
    return () => window.clearTimeout(timer);
  }, [load]);

  const roleSummary = useMemo(() => new Map(roles.map(role => [role.name, role.label])), [roles]);

  async function saveRoles() {
    if (!selected) return;
    setSaving(true);
    setError('');
    try {
      const result = await platformAccessService.updateUserRoles(selected.id, selectedRoleIds);
      setSelected(result.data.user);
      setNotice(`Access roles updated for ${selected.name}.`);
      await load();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to update user roles.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="projects-page shell-admin-page">
      <div className="shell-admin-breadcrumb">⌂ › OolaUI Admin › Platform Access</div>
      <div className="shell-admin-heading">
        <div><h1>Platform Access Management</h1><p>Manage Studio accounts, roles and administrative access.</p></div>
      </div>
      {notice && <OolaAlert variant="success" dismissible onDismiss={() => setNotice('')}>{notice}</OolaAlert>}
      {error && <OolaAlert variant="error">{error}</OolaAlert>}
      <div className="shell-admin-filters">
        <OolaSearch aria-label="Search users" placeholder="Search users by name or email…" value={search} onChange={event => setSearch(event.target.value)} onClear={() => setSearch('')} />
        <span>{users.length} users shown · {roles.length} roles</span>
      </div>
      {loading ? <section className="panel project-empty">Loading platform access…</section> : (
        <div className="shell-admin-layout">
          <OolaCard className="platform-users-card" padding="md" title="Studio Users">
            <div className="platform-user-list">
              {users.map(user => (
                <OolaButton variant="ghost" size="md" type="button" key={user.id} className={`platform-user-row ${selected?.id === user.id ? 'selected' : ''}`} onClick={() => { setSelected(user); setSelectedRoleIds(roles.filter(role => user.roles.includes(role.name)).map(role => role.id)); }}>
                  <span><strong>{user.name}</strong><small>{user.email}</small></span>
                  <span>{user.roles.map(role => roleSummary.get(role) ?? role).join(', ') || 'No roles'}</span>
                </OolaButton>
              ))}
              {!users.length && <p>No users found.</p>}
            </div>
          </OolaCard>
          <OolaCard className="shell-admin-detail" padding="lg">
            {selected ? <>
              <h2>{selected.name}</h2>
              <p>{selected.email}</p>
              <p>{selected.email_verified_at ? 'Email verified' : 'Email not verified'}</p>
              <h3>Assigned Roles</h3>
              {roles.map(role => (
                <label className="shell-toggle" key={role.id}>
                  <span><strong>{role.label}</strong><small>{role.description}</small></span>
                  <OolaCheckbox checked={selectedRoleIds.includes(role.id)} onChange={event => setSelectedRoleIds(current => event.target.checked ? [...current, role.id] : current.filter(id => id !== role.id))} aria-label={`Assign ${role.label}`} />
                </label>
              ))}
              <OolaButton variant="primary" type="button" loading={saving} onClick={() => void saveRoles()}>{saving ? 'Saving…' : 'Save Access Roles'}</OolaButton>
            </> : <p>Select a user to manage access roles.</p>}
          </OolaCard>
        </div>
      )}
    </div>
  );
}
