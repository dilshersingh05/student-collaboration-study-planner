import { useState } from 'react';
import { Calendar, AlertCircle, CheckCircle2, Circle, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const TaskCard = ({ task, onStatusChange, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  const priorityColors = {
    1: 'bg-red-100 text-red-700 border-red-200',
    2: 'bg-orange-100 text-orange-700 border-orange-200',
    3: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    4: 'bg-blue-100 text-blue-700 border-blue-200',
    5: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  const priorityLabels = {
    1: 'Critical',
    2: 'High',
    3: 'Medium',
    4: 'Low',
    5: 'Optional',
  };

  const statusIcons = {
    'pending': <Circle size={20} className="text-slate-300 hover:text-primary-500 cursor-pointer transition-colors" />,
    'in-progress': <AlertCircle size={20} className="text-amber-500 hover:text-primary-500 cursor-pointer transition-colors" />,
    'completed': <CheckCircle2 size={20} className="text-emerald-500 hover:text-slate-300 cursor-pointer transition-colors" />
  };

  const isCompleted = task.status === 'completed';
  const isOverdue = new Date(task.deadline) < new Date() && !isCompleted;

  const toggleStatus = (e) => {
    e.stopPropagation();
    const nextStatus = task.status === 'pending' ? 'in-progress' : task.status === 'in-progress' ? 'completed' : 'pending';
    onStatusChange(task._id, nextStatus);
  };

  return (
    <div className={`card p-5 transition-all duration-200 hover:shadow-md ${isCompleted ? 'bg-slate-50 opacity-75' : 'bg-white'}`}>
      <div className="flex gap-4">
        <div className="pt-1 mt-0.5" onClick={toggleStatus}>
          {statusIcons[task.status]}
        </div>
        
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-1">
            <h3 className={`font-semibold text-lg ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
              {task.title}
            </h3>
            
            <div className="relative">
              <button 
                onClick={(e) => { e.preventDefault(); setShowMenu(!showMenu); }}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors"
              >
                <MoreVertical size={16} />
              </button>
              
              {showMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)}></div>
                  <div className="absolute right-0 mt-1 w-36 bg-white rounded-md shadow-lg border border-slate-200 z-20 overflow-hidden">
                    <Link 
                      to={`/tasks/edit/${task._id}`}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 w-full text-left"
                    >
                      <Edit size={14} /> Edit
                    </Link>
                    <button 
                      onClick={(e) => { e.preventDefault(); setShowMenu(false); onDelete(task._id); }}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
          
          {task.description && (
            <p className={`text-sm mb-4 line-clamp-2 ${isCompleted ? 'text-slate-400' : 'text-slate-600'}`}>
              {task.description}
            </p>
          )}
          
          <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-slate-100">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${priorityColors[task.priority]}`}>
              {priorityLabels[task.priority]}
            </span>
            
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${isOverdue ? 'text-red-600' : 'text-slate-500'}`}>
              <Calendar size={14} />
              {new Date(task.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              {isOverdue && ' (Overdue)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
