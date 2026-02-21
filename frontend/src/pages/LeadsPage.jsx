import { useState } from 'react';
import apiClient from '../api/client';

export function LeadsPage() {
  const [form, setForm] = useState({ fullName: '', primaryPhone: '', source: 'FACEBOOK' });

  const createLead = async (event) => {
    event.preventDefault();
    await apiClient.post('/leads', form);
    setForm({ fullName: '', primaryPhone: '', source: 'FACEBOOK' });
  };

  return (
    <div className="grid grid-2">
      <form className="card grid" onSubmit={createLead}>
        <h3>Create Lead</h3>
        <input placeholder="Lead name" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <input placeholder="Primary phone" required value={form.primaryPhone} onChange={(e) => setForm({ ...form, primaryPhone: e.target.value })} />
        <select value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
          <option value="FACEBOOK">Facebook</option>
          <option value="WHATSAPP">WhatsApp</option>
          <option value="CALL">Call</option>
        </select>
        <button type="submit">Save Lead</button>
      </form>
      <section className="card">
        <h3>Lead Queue</h3>
        <p>Integrate lead table with server-side pagination and filters (source/status/assignee).</p>
      </section>
    </div>
  );
}
