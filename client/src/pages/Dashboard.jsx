import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import TaskCard from '../components/TaskCard';
import GroupCard from '../components/GroupCard';
import { CheckSquare, Clock, Users, Plus, Loader2 } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksRes, groupsRes] = await Promise.all([
          api.get('/tasks'),
          api.get('/groups')
        ]);
        
        setTasks(tasksRes.data);
        
        // Filter groups where user is a member
        const userGroups = groupsRes.data.filter(g => 
          g.members.some(m => m._id === user._id)
        );
        setGroups(userGroups);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user._id]);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      setTasks(tasks.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      if (window.confirm('Are you sure you want to delete this task?')) {
        await api.delete(`/tasks/${taskId}`);
        setTasks(tasks.filter(t => t._id !== taskId));
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const pendingCount = tasks.filter(t => t.status !== 'completed').length;
  const progressPercent = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  // Take top 3 tasks based on custom priority algorithm output from backend
  const topTasks = tasks.filter(t => t.status !== 'completed').slice(0, 3);
  
  // Take 3 recent groups
  const topGroups = groups.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user?.name.split(' ')[0]}! 👋</h1>
        <p className="text-slate-500 mt-2">Here is your study overview for today.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="card p-6 border-l-4 border-l-primary-500 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Progress</p>
            <h3 className="text-2xl font-bold text-slate-800">{progressPercent}%</h3>
          </div>
          <div className="p-3 bg-primary-50 rounded-lg text-primary-600">
            <CheckSquare size={24} />
          </div>
        </div>
        
        <div className="card p-6 border-l-4 border-l-amber-500 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Pending Tasks</p>
            <h3 className="text-2xl font-bold text-slate-800">{pendingCount}</h3>
          </div>
          <div className="p-3 bg-amber-50 rounded-lg text-amber-600">
            <Clock size={24} />
          </div>
        </div>
        
        <div className="card p-6 border-l-4 border-l-emerald-500 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Study Groups</p>
            <h3 className="text-2xl font-bold text-slate-800">{groups.length}</h3>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
            <Users size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Priority Tasks */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-800">Priority Tasks</h2>
            <Link to="/tasks" className="text-sm font-medium text-primary-600 hover:text-primary-700">View All</Link>
          </div>
          
          <div className="space-y-4">
            {topTasks.length > 0 ? (
              topTasks.map(task => (
                <TaskCard 
                  key={task._id} 
                  task={task} 
                  onStatusChange={handleStatusChange} 
                  onDelete={handleDeleteTask} 
                />
              ))
            ) : (
              <div className="card p-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-400">
                  <CheckSquare size={32} />
                </div>
                <p className="text-slate-500 mb-4">You have no pending tasks! Great job.</p>
                <Link to="/tasks/new" className="btn btn-primary text-sm gap-2">
                  <Plus size={16} /> Create Task
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Your Groups */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-800">Your Study Groups</h2>
            <Link to="/groups" className="text-sm font-medium text-primary-600 hover:text-primary-700">Explore Groups</Link>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {topGroups.length > 0 ? (
              topGroups.map(group => (
                <GroupCard 
                  key={group._id} 
                  group={group} 
                  isMember={true} 
                  onJoin={() => {}} 
                />
              ))
            ) : (
              <div className="card p-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-400">
                  <Users size={32} />
                </div>
                <p className="text-slate-500 mb-4">You haven't joined any groups yet.</p>
                <Link to="/groups" className="btn btn-primary text-sm gap-2">
                  <Users size={16} /> Find Groups
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
