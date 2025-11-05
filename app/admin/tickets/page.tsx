'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Search,
  Eye,
  MessageSquare,
  Filter,
  Ticket,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  LogOut,
  LayoutDashboard,
  Briefcase,
  Settings as SettingsIcon,
  Zap,
  Calendar
} from 'lucide-react';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function AdminTicketsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [tickets, setTickets] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchTickets();
    }
  }, [status, router]);

  const fetchTickets = async () => {
    try {
      console.log('Fetching tickets from API...');
      const res = await fetch('/api/tickets');
      console.log('API Response status:', res.status);
      
      const data = await res.json();
      console.log('API Response data:', data);
      
      if (res.ok) {
        setTickets(data.tickets || []);
        console.log('Tickets loaded:', data.tickets?.length || 0);
      } else {
        console.error('API Error:', data.error);
        toast.error(data.error || 'Failed to load tickets');
      }
      setLoading(false);
    } catch (error: any) {
      console.error('Fetch error:', error);
      toast.error('Failed to load tickets');
      setLoading(false);
    }
  };

  const updateTicketStatus = async (ticketId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success('Ticket status updated');
        fetchTickets(); // Refresh tickets
      } else {
        toast.error(data.error || 'Failed to update ticket');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.subject?.toLowerCase().includes(search.toLowerCase()) ||
      ticket.description?.toLowerCase().includes(search.toLowerCase()) ||
      ticket.clientId?.businessName?.toLowerCase().includes(search.toLowerCase()) ||
      ticket.clientId?.email?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-700';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-700';
      case 'resolved':
        return 'bg-green-100 text-green-700';
      case 'closed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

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
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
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
            className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-primary-600 text-white"
          >
            <Ticket className="w-5 h-5" />
            <span className="font-medium">Support Tickets</span>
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
              <h1 className="text-2xl font-bold text-slate-900">Support Tickets</h1>
              <p className="text-slate-600 text-sm">Manage client support requests</p>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-slate-100 text-slate-600">
                  <Ticket className="w-6 h-6" />
                </div>
                <MessageSquare className="w-5 h-5 text-slate-400" />
              </div>
              <p className="text-slate-600 text-sm mb-1">Total Tickets</p>
              <p className="text-3xl font-bold text-slate-900">{tickets.length}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <Clock className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-slate-600 text-sm mb-1">Open</p>
              <p className="text-3xl font-bold text-blue-600">
                {tickets.filter((t) => t.status === 'open').length}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600">
                  <Clock className="w-6 h-6" />
                </div>
                <MessageSquare className="w-5 h-5 text-yellow-500" />
              </div>
              <p className="text-slate-600 text-sm mb-1">In Progress</p>
              <p className="text-3xl font-bold text-yellow-600">
                {tickets.filter((t) => t.status === 'in_progress').length}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-green-100 text-green-600">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-slate-600 text-sm mb-1">Resolved</p>
              <p className="text-3xl font-bold text-green-600">
                {tickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length}
              </p>
            </motion.div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by subject, description, or client..."
                  className="input pl-10"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input pl-10"
                >
                  <option value="all">All Status</option>
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tickets Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {filteredTickets.length === 0 ? (
              <div className="p-12 text-center">
                <Ticket className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">No tickets found</h3>
                <p className="text-slate-600">
                  {search || statusFilter !== 'all' ? 'Try adjusting your filters' : 'No support tickets yet'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">Subject</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">Client</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">Priority</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">Status</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">Created</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-700">Responses</th>
                      <th className="text-right py-4 px-6 text-sm font-semibold text-slate-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTickets.map((ticket, index) => (
                      <motion.tr
                        key={ticket._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-t border-slate-100 hover:bg-slate-50 transition-colors"
                      >
                        <td className="py-4 px-6">
                          <div className="font-semibold text-slate-900">{ticket.subject}</div>
                          <div className="text-sm text-slate-600 line-clamp-1">
                            {ticket.description}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="font-medium text-slate-900">
                            {ticket.clientId?.businessName || 'N/A'}
                          </div>
                          <div className="text-sm text-slate-600">
                            {ticket.clientId?.email || 'N/A'}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(
                              ticket.priority
                            )}`}
                          >
                            {ticket.priority}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <select
                            value={ticket.status}
                            onChange={(e) => updateTicketStatus(ticket._id, e.target.value)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${getStatusColor(
                              ticket.status
                            )}`}
                          >
                            <option value="open">Open</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Calendar className="w-4 h-4" />
                            {new Date(ticket.createdAt).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <MessageSquare className="w-4 h-4" />
                            {ticket.responses?.length || 0}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <Link
                            href={`/admin/tickets/${ticket._id}`}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 hover:bg-primary-100 rounded-lg transition-colors font-medium"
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
    </div>
  );
}

