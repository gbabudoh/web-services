// File: app/admin/clients/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Eye, Trash2 } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function AdminClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const res = await fetch('/api/clients');
      const data = await res.json();
      setClients(data.clients || []);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load clients');
      setLoading(false);
    }
  };

  const filteredClients = clients.filter(
    (client) =>
      client.businessName.toLowerCase().includes(search.toLowerCase()) ||
      client.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <Link href="/admin" className="text-primary-600 hover:text-primary-700 text-sm mb-2 block">
                ← Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold">All Clients</h1>
            </div>
            <Link href="/admin/clients/new" className="btn-primary flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add Client
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by business name or email..."
              className="input pl-10"
            />
          </div>
        </div>

        {/* Clients Table */}
        <div className="card overflow-hidden">
          {filteredClients.length === 0 ? (
            <p className="text-gray-600 text-center py-12">
              {search ? 'No clients found' : 'No clients yet'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Business</th>
                    <th className="text-left py-3 px-4 font-semibold">Contact</th>
                    <th className="text-left py-3 px-4 font-semibold">Email</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Monthly Fee</th>
                    <th className="text-left py-3 px-4 font-semibold">CRM</th>
                    <th className="text-right py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClients.map((client) => (
                    <motion.tr
                      key={client._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="py-3 px-4 font-medium">{client.businessName}</td>
                      <td className="py-3 px-4 text-gray-600">{client.contactPerson}</td>
                      <td className="py-3 px-4 text-gray-600">{client.email}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            client.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : client.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : client.status === 'suspended'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {client.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">£{client.monthlyFee}</td>
                      <td className="py-3 px-4">
                        {client.hasCRM ? (
                          <span className="text-green-600">✓</span>
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          href={`/admin/clients/${client._id}`}
                          className="inline-flex items-center gap-1 px-3 py-1 text-primary-600 hover:text-primary-700"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </Link>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}