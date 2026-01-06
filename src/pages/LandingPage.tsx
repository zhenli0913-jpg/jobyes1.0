import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Briefcase, Sparkles, Shield, Zap, Users } from 'lucide-react';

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

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwMCIgaGVpZ2h0PSIyMDAwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEwIiBmaWxsPSJub25lIiBzdHJva2U9IiNmNmY2ZmYiIHN0cm9rZS13aWR0aD0iMiIvPjwvcGF0dGVybj48L2RlZnM+PC9zdmc+')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <SamoyedFace />
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                  JobYes <span className="text-indigo-200">/ 就耶</span>
                </h1>
              </div>
              <p className="text-xl text-indigo-100 mb-8 max-w-xl">
                你的智能求职助手，让求职之路更加轻松高效
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => navigate('/login')}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-700 rounded-xl font-semibold hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl"
                >
                  开始使用
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
                <button
                  onClick={() => navigate('/app')}
                  className="inline-flex items-center justify-center px-8 py-4 bg-indigo-500/30 backdrop-blur-sm text-white border border-white/30 rounded-xl font-semibold hover:bg-indigo-500/50 transition-all"
                >
                  查看演示
                </button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-3xl blur-3xl opacity-30"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="bg-white rounded-2xl shadow-2xl p-6 space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">字节跳动</div>
                        <div className="text-sm text-slate-500">高级产品经理</div>
                      </div>
                      <div className="ml-auto bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        已投递
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">阿里巴巴</div>
                        <div className="text-sm text-slate-500">前端工程师</div>
                      </div>
                      <div className="ml-auto bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                        面试中
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">腾讯</div>
                        <div className="text-sm text-slate-500">全栈工程师</div>
                      </div>
                      <div className="ml-auto bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                        已拿Offer
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              为什么选择 JobYes？
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              专为求职者打造的全功能管理平台
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-7 h-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">看板管理</h3>
              <p className="text-slate-600 leading-relaxed">
                直观的看板视图，轻松管理所有求职状态，从心愿单到拿到Offer，一目了然
              </p>
            </div>

            <div className="group p-8 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">智能解析</h3>
              <p className="text-slate-600 leading-relaxed">
                AI 驱动的职位描述解析，自动提取关键信息，节省你的宝贵时间
              </p>
            </div>

            <div className="group p-8 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">面试复盘</h3>
              <p className="text-slate-600 leading-relaxed">
                记录面试问题与答案，AI 提供专业反馈，持续提升面试表现
              </p>
            </div>

            <div className="group p-8 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">多渠道管理</h3>
              <p className="text-slate-600 leading-relaxed">
                支持官网、BOSS直聘、牛客、内推等多种招聘渠道，统一管理
              </p>
            </div>

            <div className="group p-8 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">数据安全</h3>
              <p className="text-slate-600 leading-relaxed">
                基于 Supabase 的安全存储，你的数据始终安全可靠
              </p>
            </div>

            <div className="group p-8 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <SamoyedFace />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">暖心陪伴</h3>
              <p className="text-slate-600 leading-relaxed">
                萨摩耶会一直陪着你，在你遇到挫折时送上温暖的安慰
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
            准备好开始你的求职之旅了吗？
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            立即注册，开启智能求职新体验
          </p>
          <button
            onClick={() => navigate('/login')}
            className="inline-flex items-center justify-center px-10 py-5 bg-indigo-600 text-white rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl"
          >
            免费注册
            <ArrowRight className="w-6 h-6 ml-2" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p>© 2024 JobYes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
