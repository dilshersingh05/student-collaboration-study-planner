import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Loader2, Save } from 'lucide-react';

const CreateTask = () => {
  const { id } = useParams();
  const isEditing = !!id;
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
    priority: 3,
  });
  
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditing) {
      const fetchTask = async () => {
        try {
          const res = await api.get('/tasks');
          const task = res.data.find(t => t._id === id);
          if (task) {
            setFormData({
              title: task.title,
              description: task.description || '',
              // Format date for date input field (YYYY-MM-DD)
              deadline: new Date(task.deadline).toISOString().split('T')[0],
              priority: task.priority,
            });
          } else {
            setError('Task not found');
          }
        } catch (err) {
          setError('Failed to fetch task details');
        } finally {
          setLoading(false);
        }
      };
      fetchTask();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      if (isEditing) {
        await api.put(`/tasks/${id}`, formData);
      } else {
        await api.post('/tasks', formData);
      }
      navigate('/tasks');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save task');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <Link to="/tasks" className="text-sm font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 inline-flex mb-4">
          <ArrowLeft size={16} /> Back to tasks
        </Link>
        <h1 className="text-3xl font-bold text-slate-900">{isEditing ? 'Edit Task' : 'Create New Task'}</h1>
        <p className="text-slate-500 mt-1">
          {isEditing ? 'Update your study task details.' : 'Add a new assignment or study goal.'}
        </p>
      </div>

      <div className="card p-6 sm:p-8">
        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="title">
              Task Title <span className="text-red-500">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              className="input"
              placeholder="e.g. Complete Math Assignment 4"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="description">
              Description (Optional)
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              className="flex w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-y"
              placeholder="Add notes, links, or specific requirements..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="deadline">
                Deadline <span className="text-red-500">*</span>
              </label>
              <input
                id="deadline"
                name="deadline"
                type="date"
                required
                className="input"
                value={formData.deadline}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="priority">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                className="input"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value={1}>1 - Critical</option>
                <option value={2}>2 - High</option>
                <option value={3}>3 - Medium</option>
                <option value={4}>4 - Low</option>
                <option value={5}>5 - Optional</option>
              </select>
              <p className="text-xs text-slate-500 mt-1">Determines ordering along with the deadline.</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
            <Link to="/tasks" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? (
                <span className="flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> Saving...</span>
              ) : (
                <span className="flex items-center gap-2"><Save size={16} /> {isEditing ? 'Update Task' : 'Save Task'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
