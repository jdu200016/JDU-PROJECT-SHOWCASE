export enum Language {
  JP = 'JP',
  UZ = 'UZ',
  RU = 'RU'
}

export type Category = 'Website' | 'System' | 'Design' | 'Mobile' | 'Other';

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;
  imageUrl: string;
  link?: string;
  author: string;
  createdAt: string;
  comments: Comment[];
}

export type TranslationKey = 
  | 'appTitle'
  | 'home'
  | 'addProject'
  | 'searchPlaceholder'
  | 'filterAll'
  | 'readMore'
  | 'back'
  | 'visitLink'
  | 'comments'
  | 'addComment'
  | 'submit'
  | 'title'
  | 'description'
  | 'category'
  | 'author'
  | 'projectLink'
  | 'imageUrl'
  | 'uploadImage'
  | 'required'
  | 'successAdd'
  | 'noProjects'
  | 'projectDetails';

export type Translations = Record<Language, Record<TranslationKey, string>>;