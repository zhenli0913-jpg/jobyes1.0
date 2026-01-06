# GitHub 上传指南

## 📤 将 JobYes 项目上传到 GitHub

### 方法一：使用 Git 命令行（推荐）

#### 1. 初始化 Git 仓库
```bash
cd c:/Users/LIZ/Desktop/jobyes
git init
```

#### 2. 创建 .gitignore 文件（如果还没有）
项目已经包含 `.gitignore` 文件，它会忽略：
- `node_modules/`
- `dist/`
- `.env.local`（重要！保护 API Key 不被上传）

#### 3. 添加所有文件到 Git
```bash
git add .
```

#### 4. 创建初始提交
```bash
git commit -m "Initial commit: JobYes - AI 驱动的求职追踪应用"
```

#### 5. 在 GitHub 上创建新仓库
1. 访问 https://github.com/new
2. 仓库名称填写：`jobyes`（或其他您喜欢的名称）
3. 选择 `Public` 或 `Private`
4. **不要**初始化 README、.gitignore 或 license
5. 点击 "Create repository"

#### 6. 关联本地仓库到 GitHub
```bash
git remote add origin https://github.com/你的用户名/jobyes.git
```

#### 7. 推送到 GitHub
```bash
git branch -M main
git push -u origin main
```

---

### 方法二：使用 GitHub Desktop（图形界面）

#### 1. 安装 GitHub Desktop
下载并安装：https://desktop.github.com/

#### 2. 创建新仓库
1. 打开 GitHub Desktop
2. 点击 `File` → `New repository...`
3. 选择 `Local path` 为 `c:/Users/LIZ/Desktop/jobyes`
4. 填写仓库名称和描述
5. 点击 "Create repository"

#### 3. 推送到 GitHub
1. 在 GitHub Desktop 中点击 "Publish repository"
2. 填写仓库名称和描述
3. 选择 `Public` 或 `Private`
4. 点击 "Publish repository"

---

### 方法三：直接上传到 GitHub 网页

#### 1. 在 GitHub 上创建新仓库
1. 访问 https://github.com/new
2. 填写仓库名称：`jobyes`
3. 选择 `Public` 或 `Private`
4. 点击 "Create repository"

#### 2. 上传文件
1. 在仓库页面点击 "uploading an existing file"
2. 拖拽整个 `jobyes` 文件夹到上传区域
3. 或逐个上传文件（不推荐，太慢）

---

## ⚠️ 重要提示

### 1. 保护敏感信息
确保 `.env.local` 文件在 `.gitignore` 中，这样 API Key 不会被上传到 GitHub。

### 2. 检查 .gitignore
项目已包含 `.gitignore`，确保以下内容：
```
node_modules
dist
*.local
```

### 3. 首次推送
如果是首次推送，可能需要输入 GitHub 用户名和密码（或 Personal Access Token）。

### 4. Personal Access Token
如果启用了双因素认证，需要使用 Personal Access Token：
1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token"
3. 选择 `repo` 权限
4. 复制生成的 token
5. 在推送时使用 token 作为密码

---

## 🔄 后续更新

### 日常开发流程
```bash
# 1. 修改文件
# ... 进行代码修改 ...

# 2. 查看修改状态
git status

# 3. 添加修改的文件
git add .

# 4. 提交修改
git commit -m "描述您的修改"

# 5. 推送到 GitHub
git push
```

### 查看提交历史
```bash
git log --oneline
```

### 撤销修改（如果需要）
```bash
# 撤销上一次提交（保留修改）
git reset --soft HEAD~1

# 撤销上一次提交（丢弃修改）
git reset --hard HEAD~1
```

---

## 📝 常用 Git 命令

| 命令 | 说明 |
|------|------|
| `git status` | 查看当前状态 |
| `git add .` | 添加所有修改 |
| `git add 文件名` | 添加指定文件 |
| `git commit -m "消息"` | 提交修改 |
| `git push` | 推送到远程仓库 |
| `git pull` | 拉取远程更新 |
| `git branch` | 查看分支 |
| `git checkout -b 新分支` | 创建并切换到新分支 |
| `git checkout 主分支` | 切换到指定分支 |

---

## 🎯 推荐工作流程

### 使用分支管理功能开发
```bash
# 创建功能分支
git checkout -b feature/ai-feedback

# 开发功能...
# 提交修改
git commit -m "Add AI feedback feature"

# 切换回主分支
git checkout main

# 合并功能分支
git merge feature/ai-feedback

# 推送到 GitHub
git push
```

---

## 🚀 完成后

上传成功后，您的项目地址将是：
```
https://github.com/你的用户名/jobyes
```

您可以在仓库中：
- 查看 `README.md` 了解项目说明
- 使用 `Issues` 跟踪 bug 和功能请求
- 使用 `Actions` 设置 CI/CD
- 使用 `Projects` 管理项目看板
