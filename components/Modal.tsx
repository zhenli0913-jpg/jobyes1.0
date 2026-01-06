import React, { useState } from 'react';
import { X, Mic, Loader2, Sparkles, MessageCircle, ChevronDown, Plus } from 'lucide-react';
import { JobApplication, InterviewQnA } from '../types';

interface ModalProps {
  job: JobApplication;
  isOpen: boolean;
  onClose: () => void;
  onSave: (job: JobApplication) => void;
}

const Modal: React.FC<ModalProps> = ({ job, isOpen, onClose, onSave }) => {
  const [editingJob, setEditingJob] = useState<JobApplication>({ ...job });
  const [isReviewOpen, setIsReviewOpen] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(editingJob);
    onClose();
  };

  const handleUpdateQnA = (id: string, field: keyof InterviewQnA, value: string) => {
    const updatedReviews = editingJob.interviewReviews.map(q =>
      q.id === id ? { ...q, [field]: value } : q
    );
    setEditingJob({ ...editingJob, interviewReviews: updatedReviews });
  };

  const handleAddQnA = () => {
    const newQnA: InterviewQnA = {
      id: Date.now().toString(),
      question: '',
      answer: ''
    };
    setEditingJob({
      ...editingJob,
      interviewReviews: [...editingJob.interviewReviews, newQnA]
    });
  };

  const handleDeleteQnA = (id: string) => {
    setEditingJob({
      ...editingJob,
      interviewReviews: editingJob.interviewReviews.filter(q => q.id !== id)
    });
  };

  const handleVoiceInput = (reviewId: string) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('您的浏览器不支持语音识别功能');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      handleUpdateQnA(reviewId, 'answer', transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleAskDeepSeek = async (reviewId: string) => {
    const review = editingJob.interviewReviews.find(r => r.id === reviewId);
    if (!review || !review.question || !review.answer) {
      alert('请先填写问题和答案');
      return;
    }

    setIsAnalyzing(true);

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
              content: '你是一名专业的职业教练。分析候选人对面试问题的回答。提供建设性反馈，突出优势，并建议更好的回答版本。既要鼓励又要专业。'
            },
            {
              role: 'user',
              content: `面试问题: ${review.question}\n\n候选人回答: ${review.answer}\n\n请给出专业的反馈和建议。`
            }
          ],
          temperature: 0.7
        })
      });

      const data = await response.json();
      const aiFeedback = data.choices[0]?.message?.content || '无法获取反馈';

      handleUpdateQnA(reviewId, 'aiFeedback', aiFeedback);
    } catch (error) {
      console.error('DeepSeek API error:', error);
      alert('AI 分析失败，请检查 API Key 或网络连接');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex items-start justify-between">
          <div className="flex items-center gap-4 w-full mr-8">
            <div className={`w-14 h-14 rounded-xl ${editingJob.logoColor} flex items-center justify-center text-white text-xl font-bold shadow-md shrink-0`}>
              {editingJob.company.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <input
                type="text"
                value={editingJob.company}
                onChange={(e) => setEditingJob({ ...editingJob, company: e.target.value })}
                className="w-full text-xl font-bold text-slate-900 bg-transparent border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-1.5 -ml-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
              <input
                type="text"
                value={editingJob.role}
                onChange={(e) => setEditingJob({ ...editingJob, role: e.target.value })}
                className="w-full text-slate-500 font-medium bg-transparent border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-1.5 -ml-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all mt-0.5"
              />
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200/50 text-slate-400 hover:text-slate-600 transition-colors shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto">
          {/* Interview Review Section */}
          <div className="mb-6 border rounded-xl border-indigo-100 bg-indigo-50/30 overflow-hidden">
            <button
              onClick={() => setIsReviewOpen(!isReviewOpen)}
              className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-indigo-50/50 transition-colors"
            >
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <MessageCircle className="w-4 h-4 text-indigo-500" />
                面试复盘 (Interview Review)
                <span className="bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-xs">
                  {editingJob.interviewReviews.length}
                </span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isReviewOpen ? 'rotate-180' : ''}`} />
            </button>

            {isReviewOpen && (
              <div className="px-4 pb-4">
                <div className="space-y-4 mt-2">
                  {editingJob.interviewReviews.map((review, index) => (
                    <div key={review.id} className="bg-white border border-indigo-100 rounded-lg p-3 relative group">
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleDeleteQnA(review.id)} className="text-slate-300 hover:text-red-500">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="mb-2">
                        <label className="text-xs font-semibold text-indigo-900 mb-1 block">
                          Q{index + 1}: 面试官问了啥？
                        </label>
                        <textarea
                          rows={2}
                          className="w-full text-sm border-none bg-slate-50 rounded p-2 focus:ring-1 focus:ring-indigo-200 placeholder:text-slate-400 resize-none"
                          placeholder="记录问题..."
                          value={review.question}
                          onChange={(e) => handleUpdateQnA(review.id, 'question', e.target.value)}
                        />
                      </div>
                      <div className="mb-2">
                        <label className="text-xs font-semibold text-slate-500 mb-1 block">
                          A: 我怎么回的？
                        </label>
                        <div className="relative">
                          <textarea
                            rows={2}
                            className="w-full text-sm border-none bg-slate-50 rounded p-2 focus:ring-1 focus:ring-indigo-200 placeholder:text-slate-400 resize-none pr-10"
                            placeholder="记录回答..."
                            value={review.answer}
                            onChange={(e) => handleUpdateQnA(review.id, 'answer', e.target.value)}
                          />
                          <button
                            onClick={() => handleVoiceInput(review.id)}
                            className={`absolute top-2 right-2 p-1.5 rounded-md transition-colors ${
                              isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
                            }`}
                            title="语音输入"
                          >
                            <Mic className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      {review.aiFeedback && (
                        <div className="mt-2 bg-indigo-50 rounded-lg p-2.5 border border-indigo-100/50">
                          <label className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 mb-1">
                            <Sparkles className="w-3 h-3" /> AI 建议
                          </label>
                          <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                            {review.aiFeedback}
                          </p>
                        </div>
                      )}
                      <button
                        onClick={() => handleAskDeepSeek(review.id)}
                        disabled={isAnalyzing}
                        className="mt-2 w-full py-2 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isAnalyzing ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            分析中...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            Ask DeepSeek for Feedback
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleAddQnA}
                  className="mt-3 w-full py-2 border border-dashed border-indigo-300 rounded-lg text-sm text-indigo-500 font-medium hover:bg-indigo-50 hover:border-indigo-400 transition-colors flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4" /> 添加一条 Q&A
                </button>
              </div>
            )}
          </div>

          {/* JD Description */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-slate-900 mb-3">职位描述 (JD)</h3>
            <textarea
              className="w-full p-4 rounded-xl border border-slate-200 bg-white text-sm text-slate-600 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none shadow-sm min-h-[120px]"
              rows={6}
              placeholder="粘贴职位描述..."
              value={editingJob.description || ""}
              onChange={(e) => setEditingJob({ ...editingJob, description: e.target.value })}
            />
          </div>

          {/* Notes Section */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">杂项笔记</h3>
            <textarea
              className="w-full p-4 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none shadow-sm"
              rows={3}
              placeholder="其他备注信息..."
              value={editingJob.notes || ""}
              onChange={(e) => setEditingJob({ ...editingJob, notes: e.target.value })}
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 transition-all">
            关闭
          </button>
          <button onClick={handleSave} className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition-all">
            保存更改
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
