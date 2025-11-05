'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Save, X, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function NewPortfolio() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    clientName: '',
    description: '',
    caseStudy: '',
    category: 'web-development',
    featured: false,
    completedDate: new Date().toISOString().split('T')[0],
    projectUrl: '',
    imageUrl: '',
  });
  const [achievements, setAchievements] = useState<string[]>(['']);
  const [technologies, setTechnologies] = useState<string[]>(['']);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleArrayChange = (
    index: number,
    value: string,
    array: string[],
    setArray: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    const newArray = [...array];
    newArray[index] = value;
    setArray(newArray);
  };

  const addArrayItem = (
    array: string[],
    setArray: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setArray([...array, '']);
  };

  const removeArrayItem = (
    index: number,
    array: string[],
    setArray: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (array.length > 1) {
      setArray(array.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const filteredAchievements = achievements.filter((a) => a.trim() !== '');
      const filteredTechnologies = technologies.filter((t) => t.trim() !== '');

      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          achievements: filteredAchievements,
          technologies: filteredTechnologies,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success('Portfolio created successfully');
        router.push('/admin/portfolio');
      } else {
        toast.error(data.error || 'Failed to create portfolio');
      }
    } catch (error) {
      toast.error('Failed to create portfolio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Add New Project</h1>
              <p className="text-slate-600 mt-1">Create a new portfolio case study</p>
            </div>
            <Link href="/admin/portfolio" className="btn-ghost">
              <X className="w-5 h-5 mr-2" />
              Cancel
            </Link>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Basic Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Project Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="input"
                  placeholder="E-commerce Fashion Store"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Client Name *
                </label>
                <input
                  type="text"
                  name="clientName"
                  required
                  value={formData.clientName}
                  onChange={handleChange}
                  className="input"
                  placeholder="ABC Company Ltd"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleChange}
                    className="input"
                  >
                    <option value="web-development">Web Development</option>
                    <option value="crm">CRM Solutions</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Completion Date *
                  </label>
                  <input
                    type="date"
                    name="completedDate"
                    required
                    value={formData.completedDate}
                    onChange={handleChange}
                    className="input"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 rounded"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Feature this project on homepage
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Description & Case Study */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Project Details</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Short Description *
                </label>
                <textarea
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="input"
                  placeholder="Brief overview of the project (2-3 sentences)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Case Study *
                </label>
                <textarea
                  name="caseStudy"
                  required
                  value={formData.caseStudy}
                  onChange={handleChange}
                  rows={8}
                  className="input"
                  placeholder="Detailed case study including challenges, solutions, and implementation details..."
                />
                <p className="text-sm text-slate-500 mt-1">
                  Provide a comprehensive overview of the project, challenges faced, and solutions implemented.
                </p>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Achievements & Results</h2>
              <button
                type="button"
                onClick={() => addArrayItem(achievements, setAchievements)}
                className="btn-ghost text-sm"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Achievement
              </button>
            </div>

            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={achievement}
                    onChange={(e) =>
                      handleArrayChange(index, e.target.value, achievements, setAchievements)
                    }
                    className="input flex-1"
                    placeholder="e.g., 300% increase in online sales"
                  />
                  {achievements.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem(index, achievements, setAchievements)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Technologies Used</h2>
              <button
                type="button"
                onClick={() => addArrayItem(technologies, setTechnologies)}
                className="btn-ghost text-sm"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Technology
              </button>
            </div>

            <div className="space-y-3">
              {technologies.map((tech, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={tech}
                    onChange={(e) =>
                      handleArrayChange(index, e.target.value, technologies, setTechnologies)
                    }
                    className="input flex-1"
                    placeholder="e.g., Next.js, React, Tailwind CSS"
                  />
                  {technologies.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem(index, technologies, setTechnologies)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Links & Media</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Project URL
                </label>
                <input
                  type="url"
                  name="projectUrl"
                  value={formData.projectUrl}
                  onChange={handleChange}
                  className="input"
                  placeholder="https://example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Image URL
                </label>
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  className="input"
                  placeholder="https://example.com/image.jpg"
                />
                <p className="text-sm text-slate-500 mt-1">
                  Provide a URL to a project screenshot or thumbnail
                </p>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end space-x-4">
            <Link href="/admin/portfolio" className="btn-secondary">
              Cancel
            </Link>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? (
                <>Saving...</>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  Create Project
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
