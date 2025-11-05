'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Users,
  DollarSign,
  Ticket,
  TrendingUp,
  Plus,
  LogOut,
  Briefcase,
  LayoutDashboard,
  Settings,
  Bell,
  Search,
  ChevronRight,
  Activity,
  Zap
} from 'lucide-react';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface DashboardStats {
  totalClients: number;
  activeClients: number;
  monthlyRevenue: number;
  openTickets: number;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalClients: 0,
    activeClients: 0,
    monthlyRevenue: 0,
    openTickets: 0,
  });
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchData();
    }
  }, [status, router]);

  const fetchData = async () => {
    try {
      // Fetch clients
      const clientsRes = await fetch('/api/clients');
      const clientsData = await clientsRes.json();
      
      if (clientsData.clients) {
        setClients(clientsData.clients.slice(0, 5)); // Latest 5 clients

        // Calculate stats
        const activeClients = clientsData.clients.filter(
          (c: any) => c.status === 'active'
        ).length;
        const monthlyRevenue = clientsData.clients
          .filter((c: any) => c.status === 'active')
          .reduce((sum: number, c: any) => sum + (c.monthlyFee || 0), 0);

        setStats({
          totalClients: clientsData.clients.length,
          activeClients,
          monthlyRevenue,
          openTickets: 0, // Will be updated when we fetch tickets
        });
      }

      // Fetch tickets
      const ticketsRes = await fetch('/api/tickets');
      const ticketsData = await ticketsRes.json();
      
      if (ticketsData.tickets) {
        const openTickets = ticketsData.tickets.filter(
          (t: any) => t.status === 'open' || t.status === 'in_progress'
        ).length;
        setStats((prev) => ({ ...prev, openTickets }));
      }

      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load dashboard data');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Clients',
      value: stats.totalClients,
      icon: <Users className="w-8 h-8" />,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Active Clients',
      value: stats.activeClients,
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Monthly Revenue',
      value: `£${stats.monthlyRevenue}`,
      icon: <DollarSign className="w-8 h-8" />,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Open Tickets',
      value: stats.openTickets,
      icon: <Ticket className="w-8 h-8" />,
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6 shadow-2xl">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">SME Platform</h2>
            <p className="text-xs text-slate-400">Admin Panel</p>
          </div>
        </div>

        <nav className="space-y-2">
          <Link
            href="/admin"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-primary-600 text-white"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link
            href="/admin/clients"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <Users className="w-5 h-5" />
            <span>Clients</span>
          </Link>
          <Link
            href="/admin/portfolio"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <Briefcase className="w-5 h-5" />
            <span>Portfolio</span>
          </Link>
          <Link
            href="/admin/tickets"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <Ticket className="w-5 h-5" />
            <span>Support Tickets</span>
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-slate-700/50 rounded-lg p-4 mb-4">
            <p className="text-xs text-slate-400 mb-1">Logged in as</p>
            <p className="text-sm font-medium truncate">
              {session?.user?.name || session?.user?.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
              <p className="text-slate-600 text-sm">Welcome back! Here's what's happening.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
              <button className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <Bell className="w-6 h-6 text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <Activity className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-slate-600 text-sm mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Link
              href="/admin/clients/new"
              className="group bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-white/20">
                  <Plus className="w-6 h-6" />
                </div>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="font-bold text-lg mb-1">Add Client</h3>
              <p className="text-sm text-primary-100">Create new account</p>
            </Link>

            <Link
              href="/admin/clients"
              className="group bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-white/20">
                  <Users className="w-6 h-6" />
                </div>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="font-bold text-lg mb-1">Clients</h3>
              <p className="text-sm text-blue-100">Manage all clients</p>
            </Link>

            <Link
              href="/admin/portfolio"
              className="group bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-white/20">
                  <Briefcase className="w-6 h-6" />
                </div>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="font-bold text-lg mb-1">Portfolio</h3>
              <p className="text-sm text-purple-100">Manage projects</p>
            </Link>

            <Link
              href="/admin/tickets"
              className="group bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-white/20">
                  <Ticket className="w-6 h-6" />
                </div>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="font-bold text-lg mb-1">Tickets</h3>
              <p className="text-sm text-orange-100">Support requests</p>
            </Link>
          </div>

          {/* Recent Clients */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Recent Clients</h2>
                <p className="text-sm text-slate-600">Latest client accounts</p>
              </div>
              <Link
                href="/admin/clients"
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <span>View All</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {clients.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 mb-4">No clients yet</p>
                <Link href="/admin/clients/new" className="btn-primary inline-flex items-center">
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Client
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                        Business Name
                      </th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                        Contact
                      </th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                        Status
                      </th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">
                        Monthly Fee
                      </th>
                      <th className="text-right py-4 px-6 text-sm font-semibold text-slate-700">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((client, index) => (
                      <motion.tr
                        key={client._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                      >
                        <td className="py-4 px-6">
                          <div className="font-semibold text-slate-900">
                            {client.businessName}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-600">{client.email}</td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                              client.status === 'active'
                                ? 'bg-green-100 text-green-700'
                                : client.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {client.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-semibold text-slate-900">
                          £{client.monthlyFee}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <Link
                            href={`/admin/clients/${client._id}`}
                            className="text-primary-600 hover:text-primary-700 font-medium"
                          >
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
    </div>
  );
}