# JobYes / 就耶 - AI 驱动的求职追踪应用

JobYes 是一个功能完整的求职追踪应用，集成了 AI 功能来帮助您管理求职流程，并提供情感支持。

## ✨ 功能特性

### 📋 Kanban 看板
- **5 列布局**: 心愿单、已投递、面试中、已拿Offer、已挂
- **拖拽功能**: 轻松在不同状态之间移动职位卡片
- **安慰消息**: 当职位被移到"已挂"列时，显示鼓励性的 Toast 消息

### 🤖 AI 智能功能
- **智能 JD 解析**: 粘贴职位描述，AI 自动提取公司、职位、薪资、地点等信息
- **面试复盘**: 记录面试问题和答案
- **语音输入**: 使用浏览器原生 Web Speech API 实现语音转文字
- **AI 反馈**: 点击 "Ask DeepSeek for Feedback" 获取专业的面试建议

### 💾 数据持久化
- 所有数据自动保存到 `localStorage`
- 刷新页面后数据不会丢失

## 🚀 快速开始

### 前置要求
- Node.js 18+
- npm 或 yarn

### 安装步骤

1. **克隆或下载项目**
   ```bash
   cd c:/Users/LIZ/Desktop/jobyes
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   
   编辑 `.env.local` 文件，设置您的 DeepSeek API Key：
   ```env
   VITE_DEEPSEEK_API_KEY=your_api_key_here
   ```
   
   获取 API Key: https://platform.deepseek.com/

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

5. **在浏览器中打开**
   ```
   http://localhost:3000
   ```

## 📁 项目结构

```
jobyes/
├── .env.local              # 环境变量配置
├── .gitignore              # Git 忽略文件
├── package.json            # 项目依赖
├── vite.config.ts          # Vite 配置
├── tailwind.config.js      # Tailwind CSS 配置
├── postcss.config.js       # PostCSS 配置
├── tsconfig.json           # TypeScript 配置
├── index.html              # HTML 入口
├── index.tsx               # React 入口
├── vite-env.d.ts           # Vite 类型声明
├── types.ts                # 类型定义
├── App.tsx                 # 主应用组件
├── components/             # 组件目录
│   ├── JobCard.tsx        # 职位卡片组件
│   ├── Column.tsx          # 看板列组件
│   └── Modal.tsx          # 详情弹窗组件
└── README.md               # 项目说明
```

## 🔧 技术栈

- **框架**: React 19 (Functional Components with Hooks)
- **构建工具**: Vite
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **图标**: lucide-react
- **AI 集成**: DeepSeek API (通过 OpenAI SDK)
- **状态管理**: React Hooks + localStorage
- **语音识别**: Web Speech API

## 📝 使用说明

### 添加新职位
1. 点击右上角的 "新申请" 按钮
2. 填写职位信息，或粘贴 JD 文本使用智能解析
3. 点击 "创建卡片"

### 管理职位状态
- **拖拽**: 直接将卡片拖到不同的列
- **点击**: 打开职位详情弹窗

### 面试复盘
1. 点击职位卡片打开详情弹窗
2. 在 "面试复盘" 部分添加 Q&A
3. 使用麦克风按钮进行语音输入
4. 点击 "Ask DeepSeek for Feedback" 获取 AI 建议

### 数据管理
- 所有数据自动保存到浏览器的 localStorage
- 清除浏览器数据会删除所有职位信息

## 🌟 特色功能

### 安慰消息
当您将职位移到"已挂"列时，萨摩耶会给您发送鼓励的消息：
- "别灰心，是这家公司没眼光！🐶"
- "摸摸头，下一个 Offer 会更好！"
- "不经历风雨，怎么见彩虹？加油！✨"

### 语音输入
- 点击麦克风按钮开始录音
- 实时将语音转换为文字
- 再次点击停止录音

### AI 面试分析
DeepSeek AI 会分析您的面试回答，提供：
- 建设性反馈
- 优势分析
- 改进建议
- 更好的回答版本

## 🛠️ 开发命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 📄 许可证

MIT License

## 🙏 致谢

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/)
- [DeepSeek](https://www.deepseek.com/)

---

**祝您求职顺利！加油！🐶**
