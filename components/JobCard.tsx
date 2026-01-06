import React from 'react';
import { Briefcase, MapPin, DollarSign, GripVertical, Trash2 } from 'lucide-react';
import { JobApplication, JobStatus } from '../types';

interface JobCardProps {
  job: JobApplication;
  isDragging: boolean;
  onDragStart: (e: React.DragEvent, jobId: string) => void;
  onDragEnd: () => void;
  onClick: (job: JobApplication) => void;
  onDelete: (e: React.MouseEvent, jobId: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({
  job,
  isDragging,
  onDragStart,
  onDragEnd,
  onClick,
  onDelete,
}) => {
  const getStatusColor = (status: JobStatus) => {
    const colors = {
      wishlist: 'bg-pink-100 text-pink-700 border-pink-200',
      applied: 'bg-blue-100 text-blue-700 border-blue-200',
      interviewing: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      offer: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      rejected: 'bg-slate-100 text-slate-600 border-slate-200',
    };
    return colors[status];
  };

  const getStatusLabel = (status: JobStatus) => {
    const labels = {
      wishlist: '心愿单',
      applied: '已投递',
      interviewing: '面试中',
      offer: 'Offer',
      rejected: '已挂',
    };
    return labels[status];
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, job.id)}
      onDragEnd={onDragEnd}
      onClick={() => onClick(job)}
      className={`group bg-white p-4 rounded-xl border border-slate-200 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] cursor-grab active:cursor-grabbing select-none relative overflow-hidden flex flex-col gap-3
        ${isDragging 
          ? 'opacity-40 border-indigo-300 rotate-2 scale-95 shadow-none' 
          : 'hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.1)] hover:border-indigo-200 hover:-translate-y-0.5'
        }
        transition-all duration-200`}
    >
      <div className={`absolute top-0 left-0 w-full h-1 bg-indigo-500 transition-transform duration-300 origin-left ${isDragging ? 'scale-x-0' : 'scale-x-0 group-hover:scale-x-100'}`}></div>
      
      <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button onClick={(e) => onDelete(e, job.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
        <div className="p-1.5 text-slate-300 cursor-grab active:cursor-grabbing">
          <GripVertical className="w-4 h-4" />
        </div>
      </div>

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg ${job.logoColor} flex items-center justify-center text-white font-bold text-sm shadow-sm`}>
            {job.company.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm leading-tight group-hover:text-indigo-700 transition-colors">
              {job.company}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              {job.role}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-1">
        <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium border bg-slate-50 text-slate-600">
          {job.channel}
        </span>
        <div className="inline-flex items-center text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
          <DollarSign className="w-3 h-3 mr-1 text-slate-400" />
          {job.salary}
        </div>
        <div className="inline-flex items-center text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
          <MapPin className="w-3 h-3 mr-1 text-slate-400" />
          {job.location}
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-1">
        <p className="text-[10px] text-slate-400 font-medium">
          {job.appliedDate}
        </p>
        <div className="flex items-center gap-1">
          {job.interviewStage && (
            <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200 truncate max-w-[80px]">
              {job.interviewStage.split(' ')[0]}
            </span>
          )}
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(job.status)}`}>
            {getStatusLabel(job.status)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
