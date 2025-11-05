'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, CheckCircle, AlertCircle, Copy } from 'lucide-react';
import Link from 'next/link';

export default function SeedDemoPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [dbStatus, setDbStatus] = useState<any>(null);

  const checkDatabase = async () => {
    try {
      const res = await fetch('/api/test-db');
      const data = await res.json();
      setDbStatus(data);
    } catch (error) {
      setDbStatus({ success: false, error: 'Cannot connect to API' });
    }
  };

  const handleSeed = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/seed-dummy-client', {
        method: 'POST'
      });
      const data = await res.json();
      setResult(data);
      
      if (data.success) {
        // Refresh DB status
        checkDatabase();
      }
    } catch (error) {
      setResult({ success: false, error: 'Failed to create dummy client. Make sure MongoDB is running.' });
    } finally {
      setLoading(false);
    }
  };

  const copyCredentials = () => {
    if (result?.credentials) {
      const text = `Email: ${result.credentials.email}\nPassword: ${result.credentials.password}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-primary-900 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-4">
              <Database className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Create Demo Client</h1>
            <p className="text-slate-600">
              Generate a dummy client account for testing
            </p>
          </div>

          {/* Database Status */}
          {dbStatus && (
            <div className={`mb-6 p-4 rounded-lg border ${
              dbStatus.success 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-start gap-3">
                {dbStatus.success ? (
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className={`font-semibold mb-1 ${
                    dbStatus.success ? 'text-green-900' : 'text-red-900'
                  }`}>
                    {dbStatus.success ? 'Database Connected' : 'Database Error'}
                  </p>
                  {dbStatus.success ? (
                    <p className="text-sm text-green-700">
                      Clients: {dbStatus.stats?.clients || 0} | Users: {dbStatus.stats?.users || 0}
                    </p>
                  ) : (
                    <p className="text-sm text-red-700">{dbStatus.error}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {!result ? (
            <div className="space-y-3">
              <button
                onClick={checkDatabase}
                className="btn-secondary w-full"
              >
                Check Database Connection
              </button>
              <button
                onClick={handleSeed}
                disabled={loading}
                className="btn-primary w-full"
              >
                {loading ? 'Creating...' : 'Create Demo Client'}
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {result.success ? (
                <div className="space-y-6">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-green-900 mb-1">
                          {result.message}
                        </p>
                        <p className="text-sm text-green-700">
                          You can now login with these credentials
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-slate-900">Login Credentials</h3>
                      <button
                        onClick={copyCredentials}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1"
                      >
                        <Copy className="w-4 h-4" />
                        {copied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Email</p>
                        <p className="font-mono text-sm bg-white px-3 py-2 rounded border border-slate-200">
                          {result.credentials.email}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Password</p>
                        <p className="font-mono text-sm bg-white px-3 py-2 rounded border border-slate-200">
                          {result.credentials.password}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Link href="/login" className="btn-primary w-full text-center block">
                      Go to Login
                    </Link>
                    <button
                      onClick={() => setResult(null)}
                      className="btn-secondary w-full"
                    >
                      Create Another
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-red-900 mb-1">Error</p>
                        <p className="text-sm text-red-700">{result.error}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setResult(null)}
                    className="btn-secondary w-full"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </motion.div>
          )}

          <div className="mt-6 pt-6 border-t border-slate-200 text-center">
            <Link
              href="/"
              className="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
