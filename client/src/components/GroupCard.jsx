import { Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const GroupCard = ({ group, isMember, onJoin }) => {
  return (
    <div className="card p-5 h-full flex flex-col hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg text-slate-800 line-clamp-1">{group.name}</h3>
        <span className="inline-flex items-center justify-center bg-primary-50 text-primary-700 rounded-full w-8 h-8 text-xs font-bold shrink-0">
          {group.members.length}
        </span>
      </div>
      
      <p className="text-sm text-slate-500 mb-6 flex-grow line-clamp-3">
        {group.description || 'No description provided.'}
      </p>
      
      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Users size={14} />
          <span>Created by {group.createdBy.name}</span>
        </div>
        
        {isMember ? (
          <Link 
            to={`/groups/${group._id}`}
            className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-1 transition-colors"
          >
            Enter <ArrowRight size={16} />
          </Link>
        ) : (
          <button 
            onClick={() => onJoin(group._id)}
            className="btn btn-primary px-3 py-1.5 text-xs"
          >
            Join Group
          </button>
        )}
      </div>
    </div>
  );
};

export default GroupCard;
