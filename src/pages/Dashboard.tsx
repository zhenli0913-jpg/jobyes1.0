import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Sparkles, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useJobs } from '../hooks/useJobs';
import { supabase } from '../lib/supabase';
import type { JobApplication, JobStatus } from '../hooks/useJobs';

// Samoyed Face SVG Component
const SamoyedFace = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    {/* White face circle */}
    <circle cx="50" cy="50" r="45" fill="white" />
    
    {/* Black inverted triangle nose */}
    <polygon points="50,55 42,45 58,45" fill="#1a1a1a" />
    
    {/* W-shaped mouth */}
    <path d="M 35 65 Q 42 60 50 65 Q 58 60 65 65"
          stroke="#1a1a1a"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round" />
  </svg>
);

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { jobs, loading, createJob, updateJob, deleteJob } = useJobs();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isJdModalOpen, setIsJdModalOpen] = useState(false);
  const [jdText, setJdText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null);

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    location: '',
    salary: '',
    status: 'wishlist' as JobStatus,
    channel: '官网' as const,
    description: '',
    notes: '',
    logoColor: 'bg-blue-600',
  });

  const statusColors: Record<JobStatus, string> = {
    wishlist: 'bg-slate-100 text-slate-700',
    applied: 'bg-blue-100 text-blue-700',
    interviewing: 'bg-purple-100 text-purple-700',
    offer: 'bg-emerald-100 text-emerald-700',
    rejected: 'bg-red-100 text-red-700',
  };

  const statusLabels: Record<JobStatus, string> = {
    wishlist: '心愿单',
    applied: '已投递',
    interviewing: '面试中',
    offer: '已拿Offer',
    rejected: '已拒绝',
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const handleOpenModal = (job?: JobApplication) => {
    if (job) {
      setEditingJob(job);
      setFormData({
        company: job.company,
        role: job.role,
        location: job.location,
        salary: job.salary,
        status: job.status,
        channel: job.channel,
        description: job.description || '',
        notes: job.notes || '',
        logoColor: job.logoColor,
      });
    } else {
      setEditingJob(null);
      setFormData({
        company: '',
        role: '',
        location: '',
        salary: '',
        status: 'wishlist',
        channel: '官网',
        description: '',
        notes: '',
        logoColor: 'bg-blue-600',
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingJob(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingJob) {
        await updateJob(editingJob.id, formData);
      } else {
        await createJob({
          ...formData,
          appliedDate: new Date().toISOString().split('T')[0],
          interviewReviews: [],
        });
      }
      handleCloseModal();
    } catch (error) {
      console.error('Error saving job:', error);
      alert('保存失败，请重试');
    }
  };

  const handleSmartParseJD = async () => {
    if (!jdText.trim()) {
      alert('请输入职位描述');
      return;
    }

    setIsAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-jd', {
        body: { description: jdText },
      });

      if (error) throw error;

      setFormData({
        ...formData,
        company: data.company || '',
        role: data.role || '',
        salary: data.salary || '',
        location: data.location || '',
        description: jdText,
      });

      setIsJdModalOpen(false);
      setIsModalOpen(true);
      setJdText('');
    } catch (error) {
      console.error('Error analyzing JD:', error);
      alert('解析失败，请重试');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDeleteJob = async (id: string) => {
    if (window.confirm('确定要删除这个职位吗？')) {
      try {
        await deleteJob(id);
      } catch (error) {
        console.error('Error deleting job:', error);
        alert('删除失败，请重试');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-slate-500">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <SamoyedFace />
            </div>
            <h1 className="text-xl font-bold text-slate-800">JobYes</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">{user?.email}</span>
            </button>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-slate-600 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">退出</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            添加职位
          </button>
          <button
            onClick={() => setIsJdModalOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Sparkles className="w-5 h-5" />
            智能解析JD
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <div className="text-2xl font-bold text-slate-900">{jobs.length}</div>
            <div className="text-sm text-slate-500">总职位</div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <div className="text-2xl font-bold text-slate-900">{jobs.filter(j => j.status === 'applied').length}</div>
            <div className="text-sm text-slate-500">已投递</div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <div className="text-2xl font-bold text-slate-900">{jobs.filter(j => j.status === 'interviewing').length}</div>
            <div className="text-sm text-slate-500">面试中</div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <div className="text-2xl font-bold text-emerald-600">{jobs.filter(j => j.status === 'offer').length}</div>
            <div className="text-sm text-slate-500">已拿Offer</div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <div className="text-2xl font-bold text-red-600">{jobs.filter(j => j.status === 'rejected').length}</div>
            <div className="text-sm text-slate-500">已拒绝</div>
          </div>
        </div>

        {/* Job List */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-600">
            <div className="col-span-3">公司</div>
            <div className="col-span-2">职位</div>
            <div className="col-span-2">地点</div>
            <div className="col-span-2">薪资</div>
            <div className="col-span-2">状态</div>
            <div className="col-span-1">操作</div>
          </div>
          {jobs.length === 0 ? (
            <div className="px-6 py-12 text-center text-slate-500">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <SamoyedFace />
              </div>
              <p>还没有添加任何职位</p>
              <p className="text-sm mt-2">点击"添加职位"或"智能解析JD"开始吧</p>
            </div>
          ) : (
            jobs.map((job) => (
              <div
                key={job.id}
                className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-slate-100 hover:bg-slate-50 transition-colors items-center"
              >
                <div className="col-span-3 flex items-center gap-3">
                  <div className={`w-10 h-10 ${job.logoColor} rounded-lg flex items-center justify-center text-white font-semibold`}>
                    {job.company.charAt(0)}
                  </div>
                  <div className="font-medium text-slate-900 truncate">{job.company}</div>
                </div>
                <div className="col-span-2 text-slate-600 truncate">{job.role}</div>
                <div className="col-span-2 text-slate-600 truncate">{job.location}</div>
                <div className="col-span-2 text-slate-600 truncate">{job.salary}</div>
                <div className="col-span-2">
                  <select
                    value={job.status}
                    onChange={(e) => updateJob(job.id, { status: e.target.value as JobStatus })}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[job.status]} border-0 cursor-pointer`}
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-span-1 flex gap-2">
                  <button
                    onClick={() => handleOpenModal(job)}
                    className="p-1 text-slate-400 hover:text-indigo-600 transition-colors"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDeleteJob(job.id)}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Add/Edit Job Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {editingJob ? '编辑职位' : '添加职位'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">公司名称 *</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">职位名称 *</label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">工作地点</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">薪资范围</label>
                  <input
                    type="text"
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">状态</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as JobStatus })}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">招聘渠道</label>
                  <select
                    value={formData.channel}
                    onChange={(e) => setFormData({ ...formData, channel: e.target.value as any })}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                  >
                    <option value="官网">官网</option>
                    <option value="BOSS直聘">BOSS直聘</option>
                    <option value="牛客">牛客</option>
                    <option value="内推">内推</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">职位描述</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">备注</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-6 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* JD Analysis Modal */}
      {isJdModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">智能解析JD</h2>
              <button
                onClick={() => setIsJdModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <p className="text-slate-600 mb-4">
                粘贴职位描述（JD），AI 将自动提取公司名称、职位名称、薪资范围和工作地点
              </p>
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                rows={10}
                placeholder="请粘贴职位描述..."
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
              />
              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setIsJdModalOpen(false)}
                  className="px-6 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleSmartParseJD}
                  disabled={isAnalyzing}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isAnalyzing ? (
                    <span className="animate-bounce">萨摩耶正在努力阅读 JD... 🐾</span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      开始解析
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
