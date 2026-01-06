import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, LogOut, Mail, GraduationCap, Briefcase, UploadCloud, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Profile: React.FC = () => {
  const { user, signOut } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [university, setUniversity] = useState('');
  const [major, setMajor] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // 加载用户资料
  useState(() => {
    const loadProfile = async () => {
      if (!user) return;

      setLoading(true);
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (data) {
        setFullName(data.full_name || '');
        setEmail(data.email || user.email || '');
        setPhone(data.phone || '');
        setUniversity(data.university || '');
        setMajor(data.major || '');
        setSkills(data.skills || []);
      }
      setLoading(false);
    };

    loadProfile();
  });

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: fullName,
        phone,
        university,
        major,
        skills,
      })
      .eq('id', user.id);

    setSaving(false);

    if (error) {
      alert('保存失败：' + error.message);
    } else {
      alert('保存成功！');
    }
  };

  const handleSignOut = async () => {
    await signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          <p className="text-slate-500">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-800">个人资料</h1>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 text-slate-600 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            退出登录
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 sm:p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          {/* Avatar Section */}
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-indigo-600" />
            </div>
            <div className="flex-1">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="text-2xl font-bold text-slate-900 bg-transparent border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded px-2 py-1 focus:outline-none w-full"
                placeholder="您的姓名"
              />
              <p className="text-slate-500 mt-1">{email}</p>
            </div>
            <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <UploadCloud className="w-5 h-5" />
            </button>
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-slate-500 mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                邮箱
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-500 mb-2 flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                电话
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                placeholder="请输入电话号码"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-500 mb-2 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                学校
              </label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                placeholder="请输入学校名称"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-500 mb-2">专业</label>
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                placeholder="请输入专业"
              />
            </div>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-slate-500 mb-3">技能栈</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium flex items-center gap-2"
                >
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="hover:text-red-600 transition-colors"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                placeholder="添加新技能（按 Enter 确认）"
              />
              <button
                onClick={handleAddSkill}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                添加
              </button>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-8 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  保存中...
                </>
              ) : (
                '保存更改'
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
