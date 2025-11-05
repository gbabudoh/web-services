'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Star,
  Calendar,
  Tag
} from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import LoadingSpinner from '@/components/LoadingSpinner';

interface Portfolio {
  _id: string;
  title: string;
  clientName: string;
  slug: string;
  description: string;
  category: string;
  featured: boolean;
  completedDate: string;
  technologies: string[];
}

export default function AdminPortfolio() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [filteredPortfolios, setFilteredPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      fetchPortfolios();
    }
  }, [status, router]);

  useEffect(() => {
    filterPortfolios();
  }, [searchTerm, categoryFilter, portfolios]);

  const fetchPortfolios = async () => {
    try {
      const res = await fetch('/api/portfolio');
      const data = await res.json();
      
      if (data.success) {
        setPortfolios(data.data);
        setFilteredPortfolios(data.data);
      }
    } catch (error) {
      toast.error('Failed to fetch portfolios');
    } finally {
      setLoading(false);
    }
  };

  const filterPortfolios = () => {
    let filtered = portfolios;

    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.clientName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }

    setFilteredPortfolios(filtered);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this portfolio item?')) {
      return;
    }

    try {
      const res = await fetch(`/api/portfolio/${id}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (data.success) {
        toast.success('Portfolio deleted successfully');
        fetchPortfolios();
      } else {
        toast.error(data.error || 'Failed to delete portfolio');
      }
    } catch (error) {
      toast.error('Failed to delete portfolio');
    }
  };

  const toggleFeatured = async (id: string, currentFeatured: boolean) => {
    try {
      const res = await fetch(`/api/portfolio/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured: !currentFeatured }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(
          currentFeatured ? 'Removed from featured' : 'Added to featured'
        );
        fetchPortfolios();
      }
    } catch (error) {
      toast.error('Failed to update portfolio');
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Portfolio Management</h1>
              <p className="text-slate-600 mt-1">
                Manage your project portfolio and case studies
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/admin" className="btn-ghost">
                Back to Dashboard
              </Link>
              <Link href="/admin/portfolio/new" className="btn-primary">
                <Plus className="w-5 h-5 mr-2" />
                Add Project
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by title or client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="input pl-10"
              >
                <option value="all">All Categories</option>
                <option value="web-development">Web Development</option>
                <option value="crm">CRM Solutions</option>
                <option value="ecommerce">E-commerce</option>
                <option value="maintenance">Maintenance</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="text-sm text-slate-600 mb-1">Total Projects</div>
            <div className="text-3xl font-bold text-slate-900">{portfolios.length}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="text-sm text-slate-600 mb-1">Featured</div>
            <div className="text-3xl font-bold text-primary-600">
              {portfolios.filter((p) => p.featured).length}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="text-sm text-slate-600 mb-1">Web Development</div>
            <div className="text-3xl font-bold text-blue-600">
              {portfolios.filter((p) => p.category === 'web-development').length}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="text-sm text-slate-600 mb-1">E-commerce</div>
            <div className="text-3xl font-bold text-green-600">
              {portfolios.filter((p) => p.category === 'ecommerce').length}
            </div>
          </div>
        </div>

        {/* Portfolio List */}
        {filteredPortfolios.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <p className="text-slate-600 mb-4">No portfolio items found</p>
            <Link href="/admin/portfolio/new" className="btn-primary inline-flex items-center">
              <Plus className="w-5 h-5 mr-2" />
              Add Your First Project
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolios.map((portfolio, index) => (
              <motion.div
                key={portfolio._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">
                        {portfolio.title}
                      </h3>
                      <p className="text-sm text-slate-600">{portfolio.clientName}</p>
                    </div>
                    <button
                      onClick={() => toggleFeatured(portfolio._id, portfolio.featured)}
                      className={`p-2 rounded-lg transition-colors ${
                        portfolio.featured
                          ? 'bg-yellow-100 text-yellow-600'
                          : 'bg-slate-100 text-slate-400 hover:text-yellow-600'
                      }`}
                    >
                      <Star className={`w-5 h-5 ${portfolio.featured ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                    {portfolio.description}
                  </p>

                  <div className="flex items-center space-x-4 mb-4 text-sm text-slate-500">
                    <div className="flex items-center">
                      <Tag className="w-4 h-4 mr-1" />
                      {portfolio.category}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(portfolio.completedDate).toLocaleDateString()}
                    </div>
                  </div>

                  {portfolio.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {portfolio.technologies.slice(0, 3).map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                      {portfolio.technologies.length > 3 && (
                        <span className="text-xs text-slate-500">
                          +{portfolio.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <Link
                      href={`/portfolio/${portfolio.slug}`}
                      target="_blank"
                      className="flex-1 btn-ghost text-center text-sm py-2"
                    >
                      <Eye className="w-4 h-4 inline mr-1" />
                      View
                    </Link>
                    <Link
                      href={`/admin/portfolio/edit/${portfolio._id}`}
                      className="flex-1 btn-secondary text-center text-sm py-2"
                    >
                      <Edit className="w-4 h-4 inline mr-1" />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(portfolio._id)}
                      className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
