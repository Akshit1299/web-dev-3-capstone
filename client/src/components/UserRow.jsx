import StatusBadge from './StatusBadge.jsx';
import { ROLES } from '../services/format.js';

export default function UserRow({ user, isSelf, busy, onUpdate }) {
  const action = user.active ? 'Deactivate' : 'Activate';

  return (
    <tr>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>
        <select className="form-select form-select-sm text-capitalize" style={{ minWidth: 120 }} aria-label="Change role" disabled={isSelf || busy}
          value={user.role} onChange={(e) => onUpdate(user, { role: e.target.value }, `Change ${user.name}'s role to ${e.target.value}?`)}>
          {ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
        </select>
      </td>
      <td><StatusBadge value={user.active ? 'active' : 'inactive'} /></td>
      <td>
        {!isSelf && (
          <button className={`btn btn-sm btn-outline-${user.active ? 'danger' : 'success'}`} disabled={busy}
            onClick={() => onUpdate(user, { active: !user.active }, `${action} ${user.name}?`)}>
            {action}
          </button>
        )}
      </td>
    </tr>
  );
}
