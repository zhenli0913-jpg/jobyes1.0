import React from 'react';
import { Plus } from 'lucide-react';
import { JobApplication, JobStatus, ColumnDefinition } from '../types';
import JobCard from './JobCard';

interface ColumnProps {
  column: ColumnDefinition;
  jobs: JobApplication[];
  isDragging: boolean;
  draggedJobId: string | null;
  onDragOver: (e: React.DragEvent, status: JobStatus) => void;
  onDrop: (e: React.DragEvent, status: JobStatus) => void;
  onCardClick: (job: JobApplication) => void;
  onCardDelete: (e: React.MouseEvent, jobId: string) => void;
  onCardDragStart: (e: React.DragEvent, jobId: string) => void;
  onCardDragEnd: () => void;
  onAddJob: () => void;
}

const Column: React.FC<ColumnProps> = ({
  column,
  jobs,
  isDragging,
  draggedJobId,
  onDragOver,
  onDrop,
  onCardClick,
  onCardDelete,
  onCardDragStart,
  onCardDragEnd,
  onAddJob,
}) => {
  return (
    <div
      className={`flex-1 flex flex-col min-w-[200px] h-full rounded-xl transition-all duration-300 ${
        isDragging ? 'ring-2 ring-indigo-400 bg-slate-100/80' : ''
      }`}
      onDragOver={(e) => onDragOver(e, column.id)}
      onDrop={(e) => onDrop(e, column.id)}
    >
      <div className="flex items-center justify-between mb-4 px-1 pt-2">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-md bg-white border border-slate-100 shadow-sm ${column.color}`}>
            {column.icon}
          </div>
          <h2 className="font-semibold text-slate-700 tracking-tight">
            {column.title}
          </h2>
          <span className="ml-1 text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
            {jobs.length}
          </span>
        </div>
        <button onClick={onAddJob} className="text-slate-400 hover:text-slate-600 transition-colors">
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className={`flex-1 overflow-y-auto pr-2 -mr-2 pb-10 space-y-3 rounded-xl p-2 transition-colors bg-gradient-to-b ${column.bgStart} to-transparent`}>
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            isDragging={draggedJobId === job.id}
            onDragStart={onCardDragStart}
            onDragEnd={onCardDragEnd}
            onClick={onCardClick}
            onDelete={onCardDelete}
          />
        ))}
        
        {isDragging && (
          <div className="h-24 border-2 border-dashed border-indigo-300 bg-indigo-50/50 rounded-xl flex items-center justify-center text-indigo-500 text-sm font-medium animate-pulse">
            释放以移动至此处
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;
