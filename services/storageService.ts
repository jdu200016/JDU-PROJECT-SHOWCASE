import { Project, Comment } from '../types';

const STORAGE_KEY = 'jdu_showcase_projects';

// Simple SVG placeholders to avoid external dependencies and random generation
const PLACEHOLDER_1 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect fill='%234F46E5' width='800' height='600'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='48' fill='white'%3ELibrary System%3C/text%3E%3C/svg%3E";
const PLACEHOLDER_2 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect fill='%230EA5E9' width='800' height='600'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='48' fill='white'%3ETourism Guide%3C/text%3E%3C/svg%3E";
const PLACEHOLDER_3 = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect fill='%2310B981' width='800' height='600'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='48' fill='white'%3EUI Kit%3C/text%3E%3C/svg%3E";

const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'University Library System',
    description: 'A comprehensive digital library management system allowing students to reserve books online and track their borrowing history. Built with modern web technologies to ensure speed and accessibility.',
    category: 'System',
    imageUrl: PLACEHOLDER_1,
    link: 'https://github.com',
    author: 'Sardor A.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    comments: [
      {
        id: 'c1',
        author: 'Professor Tanaka',
        text: 'Great work on the search functionality.',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ]
  },
  {
    id: '2',
    title: 'Tashkent Tourism Guide',
    description: 'A beautiful landing page showcasing the best tourist attractions in Tashkent. Features an interactive map and photo gallery.',
    category: 'Website',
    imageUrl: PLACEHOLDER_2,
    link: 'https://example.com',
    author: 'Madina K.',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    comments: []
  },
  {
    id: '3',
    title: 'E-Learning UI Kit',
    description: 'A complete design system for educational platforms. Includes buttons, inputs, and card components designed in Figma.',
    category: 'Design',
    imageUrl: PLACEHOLDER_3,
    link: 'https://figma.com',
    author: 'Oleg V.',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    comments: []
  }
];

export const getProjects = (): Project[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_PROJECTS));
    return MOCK_PROJECTS;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Failed to parse projects", e);
    return [];
  }
};

export const saveProject = (project: Project): void => {
  const projects = getProjects();
  const newProjects = [project, ...projects];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newProjects));
};

export const addCommentToProject = (projectId: string, comment: Comment): void => {
  const projects = getProjects();
  const updatedProjects = projects.map(p => {
    if (p.id === projectId) {
      return { ...p, comments: [comment, ...p.comments] };
    }
    return p;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProjects));
};

export const getProjectById = (id: string): Project | undefined => {
  const projects = getProjects();
  return projects.find(p => p.id === id);
};