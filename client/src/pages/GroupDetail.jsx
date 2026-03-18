import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { ArrowLeft, Users, FileText, Send, Loader2, Book } from 'lucide-react';

const GroupDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [group, setGroup] = useState(null);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [addingNote, setAddingNote] = useState(false);

  useEffect(() => {
    const fetchGroupAndNotes = async () => {
      try {
        const [groupRes, notesRes] = await Promise.all([
          api.get(`/groups/${id}`),
          api.get(`/notes/${id}`)
        ]);
        
        // Ensure user is member
        const isMember = groupRes.data.members.some(m => m._id === user._id);
        if (!isMember) {
          navigate('/groups');
          return;
        }

        setGroup(groupRes.data);
        setNotes(notesRes.data);
      } catch (error) {
        console.error('Error fetching group data:', error);
        navigate('/groups');
      } finally {
        setLoading(false);
      }
    };

    fetchGroupAndNotes();
  }, [id, user._id, navigate]);

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;

    setAddingNote(true);
    try {
      const res = await api.post('/notes', {
        groupId: id,
        title: newNoteTitle,
        content: newNoteContent
      });
      // Add new note to the beginning of the list
      setNotes([res.data, ...notes]);
      setNewNoteTitle('');
      setNewNoteContent('');
    } catch (error) {
      console.error('Error adding note:', error);
      alert('Failed to add note');
    } finally {
      setAddingNote(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/groups" className="text-sm font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 inline-flex mb-6">
        <ArrowLeft size={16} /> Back to groups
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
        <div className="bg-primary-50 px-6 py-8 border-b border-primary-100">
          <div className="flex items-center gap-3 mb-2 text-primary-600 font-medium text-sm">
            <Users size={18} />
            <span>{group.members.length} Members</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{group.name}</h1>
          <p className="text-slate-600 max-w-3xl">{group.description || 'No description provided.'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Notes Board */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-2">
            <FileText size={24} className="text-primary-500" />
            <h3>Shared Notes</h3>
          </div>

          {/* Add Note Form */}
          <div className="card p-5 border border-primary-100 shadow-sm bg-primary-50/30">
            <form onSubmit={handleAddNote}>
              <input
                type="text"
                placeholder="Note Title"
                className="w-full bg-transparent font-medium border-0 border-b border-slate-200 focus:ring-0 px-0 py-2 mb-3 placeholder:text-slate-400 focus:border-primary-500 transition-colors"
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                required
              />
              <textarea
                placeholder="Share a resource, study note, or link..."
                className="w-full bg-white rounded-md border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent min-h-[100px] resize-y mb-3"
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                required
              ></textarea>
              <div className="flex justify-end">
                <button 
                  type="submit" 
                  className="btn btn-primary px-4 py-2 gap-2 text-sm"
                  disabled={addingNote || !newNoteTitle.trim() || !newNoteContent.trim()}
                >
                  {addingNote ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  Share Note
                </button>
              </div>
            </form>
          </div>

          {/* Notes List */}
          <div className="space-y-4">
            {notes.length > 0 ? (
              notes.map(note => (
                <div key={note._id} className="card p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-slate-800">{note.title}</h4>
                    <span className="text-xs text-slate-400">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-4 whitespace-pre-wrap">{note.content}</p>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-50 py-1.5 px-3 rounded-full inline-flex">
                    <div className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                      {note.userId?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    {note.userId?._id === user._id ? 'You' : note.userId?.name}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center p-8 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <Book className="mx-auto text-slate-300 mb-3" size={32} />
                <p className="text-slate-500 text-sm">No notes have been shared yet. Start the conversation!</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Members Sidebar */}
        <div className="space-y-6">
          <div className="card p-5 sticky top-24">
            <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <Users size={18} className="text-slate-400" />
              Members List
            </h3>
            <ul className="space-y-3">
              {group.members.map(member => (
                <li key={member._id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-sm shrink-0">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-700">
                      {member.name} {member._id === user._id && '(You)'}
                    </span>
                    {member._id === group.createdBy._id && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 bg-primary-50 px-1.5 py-0.5 rounded inline-block w-max mt-0.5">
                        Creator
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupDetail;
