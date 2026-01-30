import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { getProjectById, addCommentToProject } from '../services/storageService';
import { Project, Comment } from '../types';
import { ArrowLeft, ExternalLink, Calendar, User, MessageSquare, Send } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [project, setProject] = useState<Project | null>(null);
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState('');

  useEffect(() => {
    if (id) {
      const found = getProjectById(id);
      if (found) {
        setProject(found);
      } else {
        navigate('/');
      }
    }
  }, [id, navigate]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !newComment.trim() || !authorName.trim()) return;

    const comment: Comment = {
      id: uuidv4(),
      text: newComment,
      author: authorName,
      createdAt: new Date().toISOString()
    };

    addCommentToProject(project.id, comment);
    
    // Refresh local state
    setProject(prev => prev ? {
      ...prev,
      comments: [comment, ...prev.comments]
    } : null);

    setNewComment('');
    setAuthorName('');
  };

  if (!project) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('back')}
      </button>

      <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200">
        
        {/* 1. Project Image */}
        <div className="h-64 md:h-96 w-full relative group bg-slate-100">
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-0 left-0 p-8 text-white w-full">
             <span className="inline-block px-3 py-1 bg-indigo-600 text-xs font-bold rounded-full mb-3 shadow-lg">
              {project.category}
            </span>
            {/* 2. Project Title (Integrated into header visual) */}
            <h1 className="text-3xl md:text-5xl font-bold mb-2 text-white drop-shadow-md">{project.title}</h1>
            <div className="flex items-center gap-6 text-white/90 text-sm font-medium">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {project.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(project.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12">
          {/* 3. Project Description */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">{t('description')}</h2>
            <p className="text-slate-600 leading-relaxed whitespace-pre-wrap text-lg">
              {project.description}
            </p>
          </section>

          {/* 4. External Link */}
          {project.link && (
            <div className="mb-12">
              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                {t('visitLink')}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* 5. Comments / Questions Section */}
          <div className="border-t border-slate-100 pt-12">
             <div className="bg-indigo-50/50 p-6 md:p-8 rounded-2xl border border-indigo-100">
                <h3 className="font-bold text-indigo-900 flex items-center gap-2 mb-6 text-xl">
                  <MessageSquare className="w-6 h-6" />
                  {t('comments')}
                </h3>
                
                <form onSubmit={handleAddComment} className="space-y-4 mb-8">
                  <input
                    required
                    placeholder={t('author')}
                    value={authorName}
                    onChange={e => setAuthorName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm outline-none"
                  />
                  <textarea
                    required
                    placeholder={t('addComment')}
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm outline-none resize-none"
                  />
                  <button 
                    type="submit"
                    className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors flex justify-center items-center gap-2 shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    {t('submit')}
                  </button>
                </form>

                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {project.comments.length === 0 && (
                    <p className="text-slate-400 text-lg text-center italic py-8">No comments yet. Be the first to ask a question!</p>
                  )}
                  {project.comments.map(comment => (
                    <div key={comment.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-slate-800 text-base">{comment.author}</span>
                        <span className="text-xs text-slate-400">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{comment.text}</p>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};