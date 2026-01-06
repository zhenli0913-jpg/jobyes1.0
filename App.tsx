import React, { useState, useEffect, useMemo } from 'react';
import { Heart, Send, Clock, CheckCircle2, XCircle, Plus, Layout, User, CheckCircle, PawPrint } from 'lucide-react';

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
import { JobApplication, JobStatus, ColumnDefinition, ToastMessage } from './types';
import Column from './components/Column';
import Modal from './components/Modal';
import confetti from 'canvas-confetti';

// Constants
const COLUMNS: ColumnDefinition[] = [
  {
    id: 'wishlist',
    title: '心愿单',
    icon: <Heart className="w-4 h-4" />,
    color: 'text-pink-500',
    bgStart: 'from-pink-50/50'
  },
  {
    id: 'applied',
    title: '已投递',
    icon: <Send className="w-4 h-4" />,
    color: 'text-blue-500',
    bgStart: 'from-blue-50/50'
  },
  {
    id: 'interviewing',
    title: '面试中',
    icon: <Clock className="w-4 h-4" />,
    color: 'text-indigo-500',
    bgStart: 'from-indigo-50/50'
  },
  {
    id: 'offer',
    title: '已拿Offer',
    icon: <CheckCircle2 className="w-4 h-4" />,
    color: 'text-emerald-500',
    bgStart: 'from-emerald-50/50'
  },
  {
    id: 'rejected',
    title: '已挂',
    icon: <XCircle className="w-4 h-4" />,
    color: 'text-slate-400',
    bgStart: 'from-slate-50/50'
  },
];

const COMFORT_MESSAGES = [
  "别灰心，是这家公司没眼光！🐶",
  "摸摸头，下一个 Offer 会更好！",
  "面试只是聊天，不是否定你的价值。",
  "休息一下，喝口水，好运在后头呢！",
  "他们失去了一个优秀的人才，是他们的损失。",
  "不经历风雨，怎么见彩虹？加油！✨"
];

const LOGO_COLORS = [
  'bg-blue-600', 'bg-rose-500', 'bg-indigo-600', 'bg-slate-800', 'bg-yellow-500',
  'bg-emerald-600', 'bg-violet-600', 'bg-orange-500'
];

const RECRUITMENT_CHANNELS = ['官网', 'BOSS直聘', '牛客', '内推', '其他'] as const;

// Empty State Component
const EmptyState = () => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center w-full">
    <div className="text-6xl mb-4 animate-bounce">🐶</div>
    <h3 className="text-xl font-bold text-slate-800 mb-2">今天天气真好，投个简历试试？</h3>
    <p className="text-slate-500 max-w-md mx-auto">
      Everything starts with a try! <br/>
      无论结果如何，萨摩耶都会一直陪着你哦。
    </p>
  </div>
);

// Toast Component
const ToastContainer = ({ toasts, removeToast }: { toasts: ToastMessage[], removeToast: (id: number) => void }) => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      {toasts.map(toast => (
        <div
          key={toast.id}
          onClick={() => removeToast(toast.id)}
          className={`
            min-w-[300px] p-4 rounded-xl shadow-lg cursor-pointer transform transition-all duration-300 animate-in slide-in-from-right-full
            ${toast.type === 'comfort' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800 border border-slate-200'}
          `}
        >
          <div className="flex items-start gap-3">
            <div className={`mt-0.5 ${toast.type === 'comfort' ? 'text-2xl' : 'text-indigo-500'}`}>
              {toast.type === 'comfort' ? '🐶' : <CheckCircle className="w-5 h-5" />}
            </div>
            <div>
              <p className={`text-sm font-medium ${toast.type === 'comfort' ? 'text-white' : 'text-slate-800'}`}>
                {toast.text}
              </p>
              {toast.type === 'comfort' && <p className="text-xs text-indigo-200 mt-1">萨摩耶拍了拍你</p>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobApplication | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [draggedJobId, setDraggedJobId] = useState<string | null>(null);
  const [activeDragColumn, setActiveDragColumn] = useState<JobStatus | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // New Job Form State
  const [newJobForm, setNewJobForm] = useState({
    company: '',
    role: '',
    salary: '',
    location: '',
    description: '',
    status: 'wishlist' as JobStatus,
    channel: '官网' as typeof RECRUITMENT_CHANNELS[number]
  });
  const [isParsingJD, setIsParsingJD] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('jobyes_jobs');
    if (saved) {
      try {
        setJobs(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load jobs from localStorage:', e);
      }
    }
  }, []);

  // Save to localStorage whenever jobs change
  useEffect(() => {
    localStorage.setItem('jobyes_jobs', JSON.stringify(jobs));
  }, [jobs]);

  // Helper functions
  const addToast = (text: string, type: 'default' | 'comfort' = 'default') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => removeToast(id), 5000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const triggerComfortMessage = () => {
    const randomMsg = COMFORT_MESSAGES[Math.floor(Math.random() * COMFORT_MESSAGES.length)];
    addToast(randomMsg, 'comfort');
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFB7B2', '#FAF9F6', '#6366f1', '#10b981', '#f59e0b']
    });
  };

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, jobId: string) => {
    setDraggedJobId(jobId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, status: JobStatus) => {
    e.preventDefault();
    if (activeDragColumn !== status) {
      setActiveDragColumn(status);
    }
  };

  const handleDrop = (e: React.DragEvent, status: JobStatus) => {
    e.preventDefault();
    if (draggedJobId) {
      setJobs(jobs.map(job => {
        if (job.id === draggedJobId) {
          if (status === 'rejected' && job.status !== 'rejected') {
            triggerComfortMessage();
          }
          if (status === 'offer' && job.status !== 'offer') {
            triggerConfetti();
          }
          return { ...job, status };
        }
        return job;
      }));
    }
    setDraggedJobId(null);
    setActiveDragColumn(null);
  };

  const handleDragEnd = () => {
    setDraggedJobId(null);
    setActiveDragColumn(null);
  };

  // Card handlers
  const handleCardClick = (job: JobApplication) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleCardDelete = (e: React.MouseEvent, jobId: string) => {
    e.stopPropagation();
    if (confirm('确定要删除这个职位吗？')) {
      setJobs(jobs.filter(job => job.id !== jobId));
      if (selectedJob?.id === jobId) {
        setIsModalOpen(false);
      }
      addToast('职位已删除');
    }
  };

  // Modal handlers
  const handleModalSave = (job: JobApplication) => {
    if (job.status === 'rejected' && selectedJob?.status !== 'rejected') {
      triggerComfortMessage();
    }
    if (job.status === 'offer' && selectedJob?.status !== 'offer') {
      triggerConfetti();
    }
    setJobs(jobs.map(j => j.id === job.id ? job : j));
    setSelectedJob(job);
    addToast('保存成功');
  };

  // Smart JD Parse
  const handleSmartParseJD = async () => {
    if (!newJobForm.description.trim()) {
      addToast('请先粘贴 JD 文本！');
      return;
    }
    setIsParsingJD(true);

    try {
      const response = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: '你是一个专业的职位信息提取助手，擅长从职位描述中提取关键信息。'
            },
            {
              role: 'user',
              content: `请分析以下职位描述(JD)，提取关键信息并以 JSON 格式返回：
              {
                "company": "公司名称",
                "role": "职位名称",
                "salary": "薪资范围",
                "location": "工作地点"
              }

              JD 内容：
              ${newJobForm.description}`
            }
          ],
          temperature: 0.3,
          response_format: { type: "json_object" }
        })
      });

      const data = await response.json();
      const content = data.choices[0]?.message?.content;
      if (content) {
        const parsedData = JSON.parse(content);
        setNewJobForm(prev => ({
          ...prev,
          company: parsedData.company || prev.company,
          role: parsedData.role || prev.role,
          salary: parsedData.salary || prev.salary,
          location: parsedData.location || prev.location,
        }));
        addToast('JD 识别成功');
      }
    } catch (error) {
      console.error('JD parsing failed:', error);
      addToast('JD 识别失败，请检查网络或 API Key');
    } finally {
      setIsParsingJD(false);
    }
  };

  // Create new job
  const handleCreateJob = () => {
    if (!newJobForm.company || !newJobForm.role) {
      alert('公司名称和职位是必填项');
      return;
    }

    const newJob: JobApplication = {
      id: Date.now().toString(),
      company: newJobForm.company,
      role: newJobForm.role,
      location: newJobForm.location || 'Remote',
      salary: newJobForm.salary || 'Negotiable',
      status: newJobForm.status,
      appliedDate: new Date().toISOString().split('T')[0],
      description: newJobForm.description,
      notes: '',
      logoColor: LOGO_COLORS[Math.floor(Math.random() * LOGO_COLORS.length)],
      channel: newJobForm.channel,
      interviewReviews: []
    };

    setJobs([newJob, ...jobs]);
    setIsAddModalOpen(false);
    setNewJobForm({
      company: '',
      role: '',
      salary: '',
      location: '',
      description: '',
      status: 'wishlist',
      channel: '官网'
    });
    addToast('新职位已添加');
  };

  // Group jobs by status
  const columnsData = useMemo(() => {
    const data: Record<JobStatus, JobApplication[]> = {
      wishlist: [],
      applied: [],
      interviewing: [],
      offer: [],
      rejected: []
    };
    jobs.forEach(job => {
      data[job.status].push(job);
    });
    return data;
  }, [jobs]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Header */}
      <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-indigo-200">
              <SamoyedFace />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              JobYes <span className="text-indigo-600">/ 就耶</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all shadow-sm shadow-indigo-200 hover:shadow-md"
                onClick={() => setIsAddModalOpen(true)}
              >
                <Plus className="w-4 h-4 mr-1.5" />
                新申请
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 h-[calc(100vh-64px)] overflow-hidden">
        {jobs.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex h-full gap-6 overflow-x-auto overflow-y-hidden no-scrollbar pb-4">
            {COLUMNS.map((column) => (
              <Column
                key={column.id}
                column={column}
                jobs={columnsData[column.id]}
                isDragging={activeDragColumn === column.id}
                draggedJobId={draggedJobId}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onCardClick={handleCardClick}
                onCardDelete={handleCardDelete}
                onCardDragStart={handleDragStart}
                onCardDragEnd={handleDragEnd}
                onAddJob={() => setIsAddModalOpen(true)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Add Job Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm transition-opacity" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">添加新申请</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[80vh]">
              <div className="mb-6 bg-indigo-50/50 rounded-xl p-4 border border-indigo-100">
                <label className="block text-xs font-bold text-indigo-900 mb-2">智能识别 JD (Smart Parse)</label>
                <textarea
                  className="w-full p-3 text-xs rounded-lg border-indigo-200 bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 transition-all placeholder:text-slate-400 min-h-[80px]"
                  placeholder="在此粘贴职位描述(JD)文本，点击识别即可自动填充..."
                  value={newJobForm.description}
                  onChange={(e) => setNewJobForm({ ...newJobForm, description: e.target.value })}
                ></textarea>
                <div className="mt-2 flex justify-end">
                  <button
                    onClick={handleSmartParseJD}
                    disabled={isParsingJD}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-md hover:bg-indigo-700 shadow-sm transition-all disabled:opacity-50"
                  >
                    {isParsingJD ? (
                      <span className="animate-bounce">萨摩耶正在努力阅读 JD... 🐾</span>
                    ) : '智能识别'}
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">公司名称</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                      placeholder="例如：Google"
                      value={newJobForm.company}
                      onChange={(e) => setNewJobForm({ ...newJobForm, company: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">职位名称</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                      placeholder="例如：Frontend Engineer"
                      value={newJobForm.role}
                      onChange={(e) => setNewJobForm({ ...newJobForm, role: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">渠道来源</label>
                    <select
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                      value={newJobForm.channel}
                      onChange={(e) => setNewJobForm({ ...newJobForm, channel: e.target.value as typeof RECRUITMENT_CHANNELS[number] })}
                    >
                      {RECRUITMENT_CHANNELS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">初始状态</label>
                    <select
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                      value={newJobForm.status}
                      onChange={(e) => setNewJobForm({ ...newJobForm, status: e.target.value as JobStatus })}
                    >
                      <option value="wishlist">心愿单</option>
                      <option value="applied">已投递</option>
                      <option value="interviewing">面试中</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">薪资范围</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                      placeholder="例如：20k-30k"
                      value={newJobForm.salary}
                      onChange={(e) => setNewJobForm({ ...newJobForm, salary: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">工作地点</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                      placeholder="例如：Shanghai"
                      value={newJobForm.location}
                      onChange={(e) => setNewJobForm({ ...newJobForm, location: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 transition-all">
                取消
              </button>
              <button onClick={handleCreateJob} className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 shadow-sm transition-all">
                创建卡片
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Job Detail Modal */}
      {selectedJob && (
        <Modal
          job={selectedJob}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleModalSave}
        />
      )}
    </div>
  );
};

export default App;
