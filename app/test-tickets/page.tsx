'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

export default function TestTicketsPage() {
  const { data: session, status } = useSession();
  const [tickets, setTickets] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchTickets();
    }
  }, [status]);

  const fetchTickets = async () => {
    try {
      console.log('Fetching tickets...');
      const res = await fetch('/api/tickets');
      console.log('Response status:', res.status);
      
      const data = await res.json();
      console.log('Response data:', data);
      
      if (res.ok) {
        setTickets(data.tickets || []);
      } else {
        setError(data.error || 'Failed to fetch tickets');
      }
    } catch (err: any) {
      console.error('Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Test Tickets API</h1>
        
        <div className="bg-white rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Session Info:</h2>
          <pre className="bg-slate-100 p-4 rounded overflow-auto">
            {JSON.stringify(session, null, 2)}
          </pre>
        </div>

        <div className="bg-white rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Status: {status}</h2>
          {loading && <p>Loading...</p>}
          {error && <p className="text-red-600">Error: {error}</p>}
        </div>

        <div className="bg-white rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Tickets ({tickets.length}):</h2>
          <pre className="bg-slate-100 p-4 rounded overflow-auto max-h-96">
            {JSON.stringify(tickets, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
