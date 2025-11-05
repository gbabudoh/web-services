'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function AdminSetupPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const createAdmin = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/seed-admin', {
        method: 'POST',
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult(data);
      } else {
        setError(data.message || 'Failed to create admin');
        setResult(data);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">
          Admin Setup
        </h1>

        {!result && !error && (
          <div className="text-center">
            <p className="text-gray-600 mb-6">
              Create an admin account to access the admin dashboard.
            </p>
            <button
              onClick={createAdmin}
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Creating Admin...</span>
                </>
              ) : (
                <span>Create Admin Account</span>
              )}
            </button>
          </div>
        )}

        {result && (
          <div className="space-y-4">
            {result.message && (
              <div
                className={`p-4 rounded-lg flex items-start gap-3 ${
                  result.message.includes('successfully')
                    ? 'bg-green-50 text-green-800'
                    : 'bg-yellow-50 text-yellow-800'
                }`}
              >
                {result.message.includes('successfully') ? (
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-medium">{result.message}</p>
                  {result.email && (
                    <p className="text-sm mt-1">Email: {result.email}</p>
                  )}
                  {result.password && (
                    <div className="mt-3 p-3 bg-white rounded border border-gray-200">
                      <p className="text-xs font-semibold mb-1">Default Password:</p>
                      <p className="text-lg font-mono font-bold">{result.password}</p>
                      <p className="text-xs text-gray-600 mt-2">
                        ⚠️ Save this password! You'll need it to login.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Login Credentials:</h3>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-medium">Email:</span>{' '}
                  {result.email || 'admin@example.com'}
                </p>
                <p>
                  <span className="font-medium">Password:</span>{' '}
                  {result.password || 'admin123'}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Link
                href="/login"
                className="btn-primary flex-1 text-center"
              >
                Go to Login
              </Link>
              <button
                onClick={() => {
                  setResult(null);
                  setError('');
                }}
                className="btn-secondary flex-1"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {error && !result && (
          <div className="p-4 rounded-lg bg-red-50 text-red-800 flex items-start gap-3">
            <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Error</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <Link
            href="/"
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

