# JobYes / 就耶 - AI 驱动的求职追踪应用

<div align="center">
  
  ![JobYes Logo](https://img.shields.io/badge/JobYes-就耶-indigo?style=for-the-badge)
  
  一个功能完整的求职追踪应用，集成 Supabase 后端和 AI 功能，帮助您高效管理求职流程。

  [功能特性](#-功能特性) · [快速开始](#-快速开始) · [技术栈](#-技术栈)

</div>

---

## ✨ 功能特性

### 📋 Kanban 看板
- **5 列布局**: 心愿单、已投递、面试中、已拿Offer、已拒绝
- **实时统计**: 自动统计各状态下的职位数量
- **萨摩耶陪伴**: 当职位被移到"已拒绝"列时，显示鼓励性消息

### 🔐 用户认证系统
- **邮箱密码登录**: 基于 Supabase Auth 的安全认证
- **会话管理**: 自动处理用户登录状态
- **个人资料页**: 管理用户信息

### 🤖 AI 智能功能
- **智能 JD 解析**: 粘贴职位描述，AI 自动提取公司、职位、薪资、地点等信息
- **面试复盘**: 记录面试问题和答案
- **AI 反馈**: 获取专业的面试建议和改进方案

### 💾 数据持久化
- **Supabase 后端**: 所有数据安全存储在云端数据库
- **跨设备同步**: 登录后可在不同设备访问您的求职数据
- **实时更新**: 数据变更即时同步

## 🚀 快速开始

### 前置要求
- Node.js 18+
- npm 或 yarn
- Supabase 账号（[免费注册](https://supabase.com/)）

### 安装步骤

1. **克隆项目**
   ```bash
   git clone https://github.com/zhenli0913-jpg/jobyes1.0.git
   cd jobyes1.0
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置 Supabase**
   
   在 Supabase Dashboard 中创建项目，然后执行 `schema.sql` 中的 SQL 脚本创建数据库表和 RLS 策略。

4. **部署 Supabase Edge Function**
   
   在 `supabase/functions/analyze-jd/index.ts` 中配置您的 DeepSeek API Key，然后使用 Supabase CLI 部署：
   ```bash
   supabase functions deploy analyze-jd
   ```

5. **配置环境变量**
   
   创建 `.env.local` 文件：
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

6. **启动开发服务器**
   ```bash
   npm run dev
   ```

7. **在浏览器中打开**
   ```
   http://localhost:5173
   ```

## 📁 项目结构

```
jobyes/
├── .env.local                 # 环境变量配置（不提交到 Git）
├── .gitignore                 # Git 忽略文件
├── package.json               # 项目依赖
├── vite.config.ts             # Vite 配置
├── tailwind.config.js         # Tailwind CSS 配置
├── tsconfig.json              # TypeScript 配置
├── index.html                 # HTML 入口
├── index.tsx                  # React 入口
├── App.tsx                    # 主应用组件（旧版看板）
├── App-router.tsx             # 路由配置
├── types.ts                   # 类型定义
│
├── src/
│   ├── components/
│   │   └── ProtectedRoute.tsx # 路由保护组件
│   ├── contexts/
│   │   └── AuthContext.tsx    # 认证上下文
│   ├── hooks/
│   │   └── useJobs.ts         # 职位数据 Hook
│   ├── lib/
│   │   └── supabase.ts        # Supabase 客户端配置
│   └── pages/
│       ├── Dashboard.tsx      # 主看板页面
│       ├── LandingPage.tsx    # 落地页
│       ├── Login.tsx          # 登录页
│       └── Profile.tsx        # 个人资料页
│
├── components/                # 旧版组件
│   ├── Column.tsx
│   ├── JobCard.tsx
│   └── Modal.tsx
│
├── supabase/
│   └── functions/
│       └── analyze-jd/
│           └── index.ts       # AI JD 解析 Edge Function
│
├── schema.sql                 # 数据库 Schema
├── storage-bucket-policy.sql  # 存储桶策略
└── README.md                  # 项目说明
```

## 🔧 技术栈

### 前端
- **框架**: React 19 (Functional Components with Hooks)
- **构建工具**: Vite
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **路由**: React Router
- **图标**: lucide-react
- **状态管理**: React Context API + Custom Hooks

### 后端
- **BaaS**: Supabase
  - PostgreSQL 数据库
  - Auth 认证服务
  - Edge Functions（Serverless）
- **AI 集成**: DeepSeek API

## 📝 使用说明

### 注册与登录
1. 访问应用首页
2. 点击"登录"按钮
3. 输入邮箱和密码完成注册/登录

### 添加新职位
1. 点击"添加职位"按钮
2. 填写职位信息（公司、职位、地点、薪资等）
3. 或使用"智能解析JD"功能，粘贴职位描述自动填充
4. 点击"保存"

### 管理职位状态
- **下拉选择**: 直接在列表中更改职位状态
- **编辑**: 点击 ✏️ 图标修改职位详情
- **删除**: 点击 🗑️ 图标删除职位

### AI 智能解析 JD
1. 点击"智能解析JD"按钮
2. 粘贴职位描述文本
3. 点击"开始解析"
4. AI 自动提取关键信息并填充表单

## 🌟 特色功能

### 萨摩耶情感陪伴
当您将职位状态更改为"已拒绝"时，萨摩耶会给您发送鼓励的消息：
- "别灰心，是这家公司没眼光！🐶"
- "摸摸头，下一个 Offer 会更好！"
- "不经历风雨，怎么见彩虹？加油！✨"

### 统计面板
实时查看您的求职进度：
- 总职位数
- 已投递数量
- 面试中数量
- 已拿 Offer 数量
- 已拒绝数量

### AI 驱动的 JD 解析
基于 DeepSeek AI 的智能解析，自动提取：
- 公司名称
- 职位名称
- 薪资范围
- 工作地点

## 🛠️ 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 部署 Supabase Function
supabase functions deploy analyze-jd
```

## 🔒 安全性

- ✅ 所有 API 密钥存储在环境变量中
- ✅ `.env.local` 已添加到 `.gitignore`
- ✅ Supabase Row Level Security (RLS) 启用
- ✅ 用户只能访问自己的数据
- ✅ AI 调用通过 Supabase Edge Function 代理

## 📄 许可证

MIT License

## 🙏 致谢

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.com/)
- [lucide-react](https://lucide.dev/)
- [DeepSeek](https://www.deepseek.com/)

## 📮 联系方式

- GitHub: [@zhenli0913-jpg](https://github.com/zhenli0913-jpg)
- 项目地址: [https://github.com/zhenli0913-jpg/jobyes1.0](https://github.com/zhenli0913-jpg/jobyes1.0)

---

<div align="center">
  
  **祝您求职顺利！加油！🐶**
  
  如果这个项目对您有帮助，请给一个 ⭐️ Star
  
</div>
