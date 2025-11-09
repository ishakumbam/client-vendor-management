import React, { useState } from "react";
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from 'react-query';
import { entitiesApi, Entity } from './services/api';

const queryClient = new QueryClient();

const Card = ({ title, children }: any) => (
  <div className="rounded-2xl border-2 border-gray-200 bg-white shadow-xl p-6">
    <h3 className="text-lg font-bold text-gray-900 mb-4">{title}</h3>
    {children}
  </div>
);

const Tag = ({ children, color = "gray" }: any) => {
  const colors: any = {
    gray: 'bg-gray-100 text-gray-700',
    blue: 'bg-blue-100 text-blue-700',
    purple: 'bg-purple-100 text-purple-700',
    green: 'bg-green-100 text-green-700',
    orange: 'bg-orange-100 text-orange-700',
    red: 'bg-red-100 text-red-700',
  };
  return <span className={`px-3 py-1 rounded-lg text-xs font-bold ${colors[color]}`}>{children}</span>;
};

function Dashboard() {
  const { data: entities, isLoading } = useQuery('entities', entitiesApi.getAll);

  if (isLoading) return <div className="text-center py-20 text-2xl font-bold">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total', value: entities?.length || 0 },
          { label: 'Clients', value: entities?.filter((e: Entity) => e.type === 'CLIENT').length || 0 },
          { label: 'Vendors', value: entities?.filter((e: Entity) => e.type === 'VENDOR').length || 0 },
          { label: 'High Risk', value: entities?.filter((e: Entity) => e.riskTier === 'HIGH').length || 0 },
        ].map((s, i) => (
          <Card key={i} title={s.label}>
            <div className="text-5xl font-bold text-gray-900">{s.value}</div>
          </Card>
        ))}
      </div>

      <Card title="All Entities">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-bold">Name</th>
              <th className="px-4 py-3 text-left font-bold">Type</th>
              <th className="px-4 py-3 text-left font-bold">Status</th>
              <th className="px-4 py-3 text-left font-bold">Risk</th>
            </tr>
          </thead>
          <tbody>
            {entities?.map((e: Entity) => (
              <tr key={e.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-4 font-medium">{e.legalName}</td>
                <td className="px-4 py-4">
                  <Tag color={e.type === 'CLIENT' ? 'blue' : 'purple'}>{e.type}</Tag>
                </td>
                <td className="px-4 py-4">
                  <Tag color={e.status === 'ACTIVE' ? 'green' : 'orange'}>{e.status}</Tag>
                </td>
                <td className="px-4 py-4">
                  <Tag color={e.riskTier === 'HIGH' ? 'red' : 'gray'}>{e.riskTier}</Tag>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function CreateEntity() {
  const qc = useQueryClient();
  const [form, setForm] = useState({ type: 'VENDOR', legalName: '', email: '', riskTier: 'STANDARD' });
  const create = useMutation(entitiesApi.create, {
    onSuccess: () => {
      qc.invalidateQueries('entities');
      alert('✅ Created!');
      setForm({ type: 'VENDOR', legalName: '', email: '', riskTier: 'STANDARD' });
    },
  });

  return (
    <Card title="Create New Entity">
      <form onSubmit={(e) => { e.preventDefault(); create.mutate({ ...form, status: 'DRAFT' }); }} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-bold mb-2">Type</label>
            <select className="w-full px-4 py-2 border-2 rounded-lg" value={form.type} onChange={(e) => setForm({...form, type: e.target.value})}>
              <option value="CLIENT">Client</option>
              <option value="VENDOR">Vendor</option>
              <option value="PARTNER">Partner</option>
            </select>
          </div>
          <div>
            <label className="block font-bold mb-2">Risk</label>
            <select className="w-full px-4 py-2 border-2 rounded-lg" value={form.riskTier} onChange={(e) => setForm({...form, riskTier: e.target.value})}>
              <option value="LOW">Low</option>
              <option value="STANDARD">Standard</option>
              <option value="ELEVATED">Elevated</option>
              <option value="HIGH">High</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block font-bold mb-2">Legal Name *</label>
          <input required className="w-full px-4 py-2 border-2 rounded-lg" value={form.legalName} onChange={(e) => setForm({...form, legalName: e.target.value})} />
        </div>
        <div>
          <label className="block font-bold mb-2">Email</label>
          <input type="email" className="w-full px-4 py-2 border-2 rounded-lg" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
        </div>
        <button type="submit" className="w-full bg-gray-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800">
          {create.isLoading ? 'Creating...' : 'Create Entity'}
        </button>
      </form>
    </Card>
  );
}

function AppContent() {
  const [tab, setTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <h1 className="text-4xl font-bold mb-4">🏢 Client & Vendor Management</h1>
          <div className="flex gap-4">
            {['dashboard', 'create'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-6 py-3 rounded-lg font-bold text-lg ${tab === t ? 'bg-gray-900 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
              >
                {t === 'dashboard' ? '📊 Dashboard' : '➕ Create New'}
              </button>
            ))}
          </div>
        </div>
        {tab === 'dashboard' ? <Dashboard /> : <CreateEntity />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
