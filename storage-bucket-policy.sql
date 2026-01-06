-- ============================================
-- Storage Bucket 策略 - 简历上传（修复版）
-- ============================================

-- 1. 创建 resumes bucket
-- 尝试通过 SQL 创建 bucket。如果这一步也报错，
-- 请直接在 Supabase 网页后台的 "Storage" 界面点击 "New Bucket" 手动创建一个名为 "resumes" 的私有存储桶。
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'resumes',
  'resumes',
  false, 
  104857600, 
  ARRAY['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
ON CONFLICT (id) DO NOTHING;

-- 2. (已移除) 原本报错的 ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
-- Supabase 系统默认已为该表启用 RLS，无需手动执行。

-- 3. 清理已存在的策略（避免重复创建错误）
DROP POLICY IF EXISTS "Users can upload their own resumes" ON storage.objects;
DROP POLICY IF EXISTS "Users can view their own resumes" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own resumes" ON storage.objects;
DROP POLICY IF EXISTS "Users can update their own resumes" ON storage.objects;

-- 4. 创建策略

-- 4.1 允许用户上传自己的简历文件
CREATE POLICY "Users can upload their own resumes"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'resumes'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- 4.2 允许用户查看自己的简历文件
CREATE POLICY "Users can view their own resumes"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'resumes'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- 4.3 允许用户删除自己的简历文件
CREATE POLICY "Users can delete their own resumes"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'resumes'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- 4.4 允许用户更新自己的简历文件
CREATE POLICY "Users can update their own resumes"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'resumes'
  AND (storage.foldername(name))[1] = auth.uid()::text
)
WITH CHECK (
  bucket_id = 'resumes'
  AND (storage.foldername(name))[1] = auth.uid()::text
);