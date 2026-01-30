import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { User, MessageSquare, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { t } = useLanguage();

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-indigo-600 shadow-sm">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-1">
          {project.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <User className="w-3.5 h-3.5" />
            <span className="font-medium">{project.author}</span>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-1 text-slate-400 text-xs">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{project.comments.length}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
           <Link 
            to={`/project/${project.id}`}
            className="flex-1 text-center py-2 px-4 rounded-lg bg-slate-50 text-indigo-600 font-medium text-sm hover:bg-indigo-50 transition-colors"
          >
            {t('readMore')}
          </Link>
          {project.link && (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
              title={t('visitLink')}
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};