'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageSquare, Send } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [ticketId, setTicketId] = useState<string>('');
  const [ticket, setTicket] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [responseText, setResponseText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    params.then((resolvedParams) => {
      setTicketId(resolvedParams.id);
    });
  }, [params]);

  useEffect(() => {
    if (ticketId) {
      fetchTicket();
    }
  }, [ticketId]);

  const fetchTicket = async () => {
    try {
      console.log('Fetching ticket:', ticketId);
      const res = await fetch(`/api/tickets/${ticketId}`);
      console.log('Response status:', res.status);
      
      const data = await res.json();
      console.log('Response data:', data);
      
      if (res.ok) {
        setTicket(data.ticket);
        console.log('Ticket loaded successfully');
      } else {
        console.error('API Error:', data.error);
        toast.error(data.error || 'Failed to load ticket');
        router.push('/admin/tickets');
      }
      setLoading(false);
    } catch (error: any) {
      console.error('Fetch error:', error);
      toast.error('Failed to load ticket');
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    try {
      const res = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();

      if (res.ok) {
        setTicket({ ...ticket, status: newStatus });
        toast.success('Ticket status updated');
      } else {
        toast.error(data.error || 'Failed to update ticket');
      }
    } catch (error) {
      toast.error('An error occurred');
    }
  };

  const handleSendResponse = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!responseText.trim()) {
      toast.error('Please enter a response');
      return;
    }

    setSending(true);

    try {
      const res = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ response: responseText }),
      });

      const data = await res.json();

      if (res.ok) {
        setResponseText('');
        toast.success('Response sent');
        fetchTicket(); // Refresh ticket to show new response
      } else {
        toast.error(data.error || 'Failed to send response');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setSending(false);
    }
  };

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!ticket) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link
            href="/admin/tickets"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Tickets
          </Link>
          <h1 className="text-2xl font-bold">Ticket Details</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        {/* Ticket Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">{ticket.subject}</h2>
              <div className="flex gap-2 mb-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${getStatusColor(
                    ticket.status
                  )}`}
                >
                  {ticket.status}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${getPriorityColor(
                    ticket.priority
                  )}`}
                >
                  {ticket.priority} priority
                </span>
              </div>
            </div>
            <div className="text-right">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Update Status:
              </label>
              <select
                value={ticket.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className={`px-3 py-1 rounded-full text-sm border-0 cursor-pointer ${getStatusColor(
                  ticket.status
                )}`}
              >
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold mb-2">Client Information:</h3>
            <p className="text-gray-600">
              <strong>Business:</strong> {ticket.clientId?.businessName || 'N/A'}
            </p>
            <p className="text-gray-600">
              <strong>Email:</strong> {ticket.clientId?.email || 'N/A'}
            </p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold mb-2">Description:</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{ticket.description}</p>
          </div>

          <div className="text-sm text-gray-500">
            <p>
              <strong>Created:</strong>{' '}
              {new Date(ticket.createdAt).toLocaleString()}
            </p>
            {ticket.updatedAt && ticket.updatedAt !== ticket.createdAt && (
              <p>
                <strong>Last Updated:</strong>{' '}
                {new Date(ticket.updatedAt).toLocaleString()}
              </p>
            )}
          </div>
        </motion.div>

        {/* Responses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Responses ({ticket.responses?.length || 0})
          </h3>

          {ticket.responses && ticket.responses.length > 0 ? (
            <div className="space-y-4">
              {ticket.responses.map((response: any, index: number) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg ${
                    response.author === 'admin'
                      ? 'bg-primary-50 border-l-4 border-primary-500'
                      : 'bg-gray-50 border-l-4 border-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold">
                      {response.author === 'admin' ? 'Admin' : 'Client'}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(response.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap">{response.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No responses yet</p>
          )}

          {/* Add Response Form */}
          <form onSubmit={handleSendResponse} className="mt-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add Response:
              </label>
              <textarea
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Type your response here..."
                rows={4}
                className="input w-full"
                required
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              {sending ? 'Sending...' : 'Send Response'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

