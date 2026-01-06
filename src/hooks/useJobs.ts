import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

// 类型定义
export type JobStatus = 'wishlist' | 'applied' | 'interviewing' | 'offer' | 'rejected';
export type RecruitmentChannel = '官网' | 'BOSS直聘' | '牛客' | '内推' | '其他';

export interface InterviewQnA {
  id: string;
  question: string;
  answer: string;
  aiFeedback?: string;
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  salary: string;
  status: JobStatus;
  appliedDate: string;
  description?: string;
  notes?: string;
  logoColor: string;
  interviewStage?: string;
  referralCode?: string;
  testLink?: string;
  channel: RecruitmentChannel;
  interviewReviews: InterviewQnA[];
  createdAt?: string;
  updatedAt?: string;
}

interface UseJobsReturn {
  jobs: JobApplication[];
  loading: boolean;
  error: string | null;
  fetchJobs: () => Promise<void>;
  createJob: (job: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateJob: (id: string, updates: Partial<JobApplication>) => Promise<void>;
  deleteJob: (id: string) => Promise<void>;
}

export const useJobs = (): UseJobsReturn => {
  const [jobs, setJobs] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 获取所有职位
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: jobsData, error: jobsError } = await supabase
        .from('jobs')
        .select(`
          *,
          interview_reviews (*)
        `)
        .order('created_at', { ascending: false });

      if (jobsError) throw jobsError;

      // 转换数据格式
      const transformedJobs: JobApplication[] = (jobsData || []).map((job: any) => ({
        id: job.id,
        company: job.company,
        role: job.role,
        location: job.location || '',
        salary: job.salary || '',
        status: job.status,
        appliedDate: job.applied_date,
        description: job.description || '',
        notes: job.notes || '',
        logoColor: job.logo_color || 'bg-blue-600',
        interviewStage: job.interview_stage || '',
        referralCode: job.referral_code || '',
        testLink: job.test_link || '',
        channel: job.channel,
        interviewReviews: (job.interview_reviews || []).map((review: any) => ({
          id: review.id,
          question: review.question,
          answer: review.answer,
          aiFeedback: review.ai_feedback || '',
        })),
        createdAt: job.created_at,
        updatedAt: job.updated_at,
      }));

      setJobs(transformedJobs);
    } catch (err) {
      console.error('Error fetching jobs:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  }, []);

  // 创建新职位
  const createJob = useCallback(async (jobData: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true);
      setError(null);

      // 获取当前用户 ID
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        throw new Error('User not authenticated');
      }

      // 首先创建职位
      const { data: newJob, error: jobError } = await supabase
        .from('jobs')
        .insert({
          user_id: user.id,
          company: jobData.company,
          role: jobData.role,
          location: jobData.location,
          salary: jobData.salary,
          status: jobData.status,
          applied_date: jobData.appliedDate,
          description: jobData.description,
          notes: jobData.notes,
          logo_color: jobData.logoColor,
          interview_stage: jobData.interviewStage,
          referral_code: jobData.referralCode,
          test_link: jobData.testLink,
          channel: jobData.channel,
        })
        .select()
        .single();

      if (jobError) throw jobError;

      // 如果有面试复盘，批量插入
      if (jobData.interviewReviews && jobData.interviewReviews.length > 0) {
        const reviewsToInsert = jobData.interviewReviews.map(review => ({
          job_id: newJob.id,
          question: review.question,
          answer: review.answer,
          ai_feedback: review.aiFeedback,
        }));

        const { error: reviewsError } = await supabase
          .from('interview_reviews')
          .insert(reviewsToInsert);

        if (reviewsError) throw reviewsError;
      }

      // 重新获取数据
      await fetchJobs();
    } catch (err) {
      console.error('Error creating job:', err);
      setError(err instanceof Error ? err.message : 'Failed to create job');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchJobs]);

  // 更新职位
  const updateJob = useCallback(async (id: string, updates: Partial<JobApplication>) => {
    try {
      setLoading(true);
      setError(null);

      // 准备更新数据
      const updateData: any = {};
      if (updates.company !== undefined) updateData.company = updates.company;
      if (updates.role !== undefined) updateData.role = updates.role;
      if (updates.location !== undefined) updateData.location = updates.location;
      if (updates.salary !== undefined) updateData.salary = updates.salary;
      if (updates.status !== undefined) updateData.status = updates.status;
      if (updates.appliedDate !== undefined) updateData.applied_date = updates.appliedDate;
      if (updates.description !== undefined) updateData.description = updates.description;
      if (updates.notes !== undefined) updateData.notes = updates.notes;
      if (updates.logoColor !== undefined) updateData.logo_color = updates.logoColor;
      if (updates.interviewStage !== undefined) updateData.interview_stage = updates.interviewStage;
      if (updates.referralCode !== undefined) updateData.referral_code = updates.referralCode;
      if (updates.testLink !== undefined) updateData.test_link = updates.testLink;
      if (updates.channel !== undefined) updateData.channel = updates.channel;

      const { error: jobError } = await supabase
        .from('jobs')
        .update(updateData)
        .eq('id', id);

      if (jobError) throw jobError;

      // 如果有面试复盘更新，先删除旧的再插入新的
      if (updates.interviewReviews !== undefined) {
        // 删除旧的复盘
        const { error: deleteError } = await supabase
          .from('interview_reviews')
          .delete()
          .eq('job_id', id);

        if (deleteError) throw deleteError;

        // 插入新的复盘
        if (updates.interviewReviews.length > 0) {
          const reviewsToInsert = updates.interviewReviews.map(review => ({
            job_id: id,
            question: review.question,
            answer: review.answer,
            ai_feedback: review.aiFeedback,
          }));

          const { error: insertError } = await supabase
            .from('interview_reviews')
            .insert(reviewsToInsert);

          if (insertError) throw insertError;
        }
      }

      // 重新获取数据
      await fetchJobs();
    } catch (err) {
      console.error('Error updating job:', err);
      setError(err instanceof Error ? err.message : 'Failed to update job');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchJobs]);

  // 删除职位
  const deleteJob = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);

      const { error } = await supabase
        .from('jobs')
        .delete()
        .eq('id', id);

      if (error) throw error;

      // 从本地状态中移除
      setJobs(prev => prev.filter(job => job.id !== id));
    } catch (err) {
      console.error('Error deleting job:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete job');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // 初始加载
  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  return {
    jobs,
    loading,
    error,
    fetchJobs,
    createJob,
    updateJob,
    deleteJob,
  };
};
