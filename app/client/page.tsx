'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  CreditCard,
  Ticket,
  Globe,
  Mail,
  Plus,
  LogOut,
  CheckCircle,
  AlertCircle,
  Home,
  FileText,
  Settings,
  Bell,
  ExternalLink,
  Calendar,
  DollarSign,
  Activity,
  Zap,
  MessageSquare,
  Clock,
  TrendingUp
} from 'lucide-react';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function ClientDashboard() {
  const { data: session, status } = useSession();
  const [client, setClient] = useState<any>(null);
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    description: '',
    priority: 'medium',
  });

  useEffect(() => {
    if (status === 'authenticated' && session?.user?.clientId) {
      fetchData();
    }
  }, [status, session]);

  const fetchData = async () => {
    try {
      // Fetch client data
      const clientRes = await fetch(`/api/clients/${session?.user?.clientId}`);
      const clientData = await clientRes.json();
      setClient(clientData.client);

      // Fetch tickets
      const ticketsRes = await fetch('/api/tickets');
      const ticketsData = await ticketsRes.json();
      setTickets(ticketsData.tickets || []);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load dashboard data');
      setLoading(false);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticketForm),
      });

      if (res.ok) {
        toast.success('Support ticket created!');
        setShowNewTicket(false);
        setTicketForm({ subject: '', description: '', priority: 'medium' });
        fetchData();
      } else {
        toast.error('Failed to create ticket');
      }
    } catch (error) {
      toast.error('An error occurred');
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
            <p className="text-xs text-slate-400">Client Portal</p>
          </div>
        </div>

        <nav className="space-y-2 mb-8">
          <Link
            href="/client"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-primary-600 text-white"
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link
            href="/client/tickets"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <Ticket className="w-5 h-5" />
            <span>Support Tickets</span>
          </Link>
          <Link
            href="/client/billing"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <CreditCard className="w-5 h-5" />
            <span>Billing</span>
          </Link>
          <Link
            href="/client/settings"
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-slate-700/50 rounded-lg p-4 mb-4">
            <p className="text-xs text-slate-400 mb-1">Logged in as</p>
            <p className="text-sm font-medium truncate">{session?.user?.name}</p>
            <p className="text-xs text-slate-400 truncate">{client?.businessName}</p>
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
              <p className="text-slate-600 text-sm">Welcome back, {client?.contactPerson}!</p>
            </div>
            <div className="flex items-center space-x-4">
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-green-100 text-green-600">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <Activity className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-slate-600 text-sm mb-1">Account Status</p>
              <p className="text-2xl font-bold text-slate-900 capitalize">{client?.status}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                  <DollarSign className="w-6 h-6" />
                </div>
                <TrendingUp className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-slate-600 text-sm mb-1">Monthly Fee</p>
              <p className="text-2xl font-bold text-slate-900">£{client?.monthlyFee}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
                  <Ticket className="w-6 h-6" />
                </div>
                <MessageSquare className="w-5 h-5 text-purple-500" />
              </div>
              <p className="text-slate-600 text-sm mb-1">Open Tickets</p>
              <p className="text-2xl font-bold text-slate-900">
                {tickets.filter(t => t.status !== 'closed').length}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-orange-100 text-orange-600">
                  <Globe className="w-6 h-6" />
                </div>
                <Activity className="w-5 h-5 text-orange-500" />
              </div>
              <p className="text-slate-600 text-sm mb-1">Website Status</p>
              <p className="text-2xl font-bold text-slate-900">Live</p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Project Details */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 border border-slate-200"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary-100 text-primary-600">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Your Website</h3>
                    <p className="text-sm text-slate-600">Project details and information</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {client?.projectDetails?.domain && (
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-slate-600 mb-2">Website URL</p>
                    <a
                      href={`https://${client.projectDetails.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
                    >
                      <Globe className="w-4 h-4" />
                      {client.projectDetails.domain}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-slate-600 mb-1">Pages</p>
                    <p className="text-2xl font-bold text-slate-900">
                      {client?.projectDetails?.pages || 5}
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-slate-600 mb-1">Launch Date</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {client?.projectDetails?.launchDate 
                        ? new Date(client.projectDetails.launchDate).toLocaleDateString()
                        : 'TBD'}
                    </p>
                  </div>
                </div>

                {client?.projectDetails?.features && client.projectDetails.features.length > 0 && (
                  <div>
                    <p className="text-sm text-slate-600 mb-3">Features</p>
                    <div className="flex flex-wrap gap-2">
                      {client.projectDetails.features.map((feature: string, index: number) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {client?.hasCRM && (
                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="font-semibold text-slate-900">CRM System Active</span>
                      </div>
                      <span className="text-sm text-slate-600">+£{client.crmFee}/mo</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl p-6 border border-slate-200"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowNewTicket(true)}
                  className="w-full group bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-4 text-white hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-white/20">
                      <Plus className="w-6 h-6" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-bold text-lg">New Support Ticket</p>
                      <p className="text-sm text-primary-100">Get help from our team</p>
                    </div>
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <a
                  href={`mailto:support@smeplatform.com?subject=Support Request - ${client?.businessName}`}
                  className="w-full block group bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-white/20">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-bold text-lg">Email Support</p>
                      <p className="text-sm text-blue-100">Direct email contact</p>
                    </div>
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>

                {client?.projectDetails?.domain && (
                  <a
                    href={`https://${client.projectDetails.domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block group bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-white/20">
                        <Globe className="w-6 h-6" />
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-bold text-lg">Visit Website</p>
                        <p className="text-sm text-green-100">View your live site</p>
                      </div>
                      <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* Support Tickets */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
          >
            <div className="flex justify-between items-center p-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-orange-100 text-orange-600">
                  <Ticket className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Support Tickets</h3>
                  <p className="text-sm text-slate-600">Your recent support requests</p>
                </div>
              </div>
              <button
                onClick={() => setShowNewTicket(true)}
                className="btn-primary text-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Ticket
              </button>
            </div>

            {tickets.length === 0 ? (
              <div className="p-12 text-center">
                <Ticket className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 mb-4">No support tickets yet</p>
                <button
                  onClick={() => setShowNewTicket(true)}
                  className="btn-primary inline-flex items-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Ticket
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {tickets.slice(0, 5).map((ticket, index) => (
                  <motion.div
                    key={ticket._id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + (index * 0.05) }}
                    className="p-6 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 mb-1">{ticket.subject}</h4>
                        <p className="text-sm text-slate-600 line-clamp-2">{ticket.description}</p>
                      </div>
                      <span
                        className={`ml-4 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          ticket.status === 'open'
                            ? 'bg-blue-100 text-blue-700'
                            : ticket.status === 'in_progress'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {ticket.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(ticket.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* New Ticket Modal */}
      {showNewTicket && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary-100 text-primary-600">
                <Ticket className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Create Support Ticket</h3>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  value={ticketForm.subject}
                  onChange={(e) =>
                    setTicketForm({ ...ticketForm, subject: e.target.value })
                  }
                  className="input"
                  placeholder="Brief description of your issue"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={ticketForm.description}
                  onChange={(e) =>
                    setTicketForm({ ...ticketForm, description: e.target.value })
                  }
                  className="input"
                  rows={5}
                  placeholder="Provide detailed information about your request..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Priority
                </label>
                <select
                  value={ticketForm.priority}
                  onChange={(e) =>
                    setTicketForm({ ...ticketForm, priority: e.target.value })
                  }
                  className="input"
                >
                  <option value="low">Low - General inquiry</option>
                  <option value="medium">Medium - Issue affecting work</option>
                  <option value="high">High - Urgent issue</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  Submit Ticket
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewTicket(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}