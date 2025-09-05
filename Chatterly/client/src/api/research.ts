import api from './api';
import { Researcher, ResearchProject, ResearchRecommendation, ResearchIdea } from '../types/research';

// Description: Get researcher profile
// Endpoint: GET /api/researcher/profile
// Request: {}
// Response: { researcher: Researcher }
export const getResearcherProfile = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        researcher: {
          _id: 'researcher_1',
          name: 'Dr. Анна Иванова',
          email: 'anna.ivanova@university.ru',
          country: 'Россия',
          city: 'Москва',
          languages: ['Русский', 'Английский'],
          educationLevel: 'phd',
          institution: 'МГУ им. М.В. Ломоносова',
          faculty: 'Факультет вычислительной математики и кибернетики',
          department: 'Кафедра системного программирования',
          position: 'Доцент',
          mainField: 'Компьютерные науки',
          subFields: ['Машинное обучение', 'Обработка естественного языка', 'Нейронные сети'],
          methodologies: ['Статистический анализ', 'Экспериментальные исследования'],
          tools: ['Python', 'R', 'TensorFlow', 'PyTorch'],
          publications: [],
          books: [],
          conferences: [],
          patents: [],
          goals: ['Защитить докторскую диссертацию', 'Опубликоваться в Q1 журнале'],
          preferredJournals: ['Nature Machine Intelligence', 'JMLR'],
          academicWritingLevel: 'advanced',
          statisticsLevel: 'advanced',
          programmingSkills: ['Python', 'R', 'MATLAB'],
          preferredLanguage: 'ru',
          notificationSettings: {
            newPublications: true,
            deadlines: true,
            grants: true,
            collaborations: true,
            emailFrequency: 'weekly'
          },
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date()
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/researcher/profile');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Update researcher profile
// Endpoint: PUT /api/researcher/profile
// Request: { researcher: Partial<Researcher> }
// Response: { researcher: Researcher }
export const updateResearcherProfile = async (data: Partial<Researcher>) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        researcher: { ...data, updatedAt: new Date() }
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put('/api/researcher/profile', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get research recommendations
// Endpoint: GET /api/research/recommendations
// Request: {}
// Response: { recommendations: ResearchRecommendation[] }
export const getResearchRecommendations = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        recommendations: [
          {
            _id: 'rec_1',
            type: 'publication',
            title: 'Новые методы в области машинного обучения',
            description: 'Статья о современных подходах к обучению нейронных сетей',
            relevanceScore: 0.95,
            source: 'arXiv',
            url: 'https://arxiv.org/abs/2024.12345',
            createdAt: new Date()
          },
          {
            _id: 'rec_2',
            type: 'grant',
            title: 'Грант РНФ по искусственному интеллекту',
            description: 'Конкурс на получение гранта для исследований в области ИИ',
            relevanceScore: 0.88,
            source: 'РНФ',
            deadline: new Date('2024-03-15'),
            createdAt: new Date()
          }
        ]
      });
    }, 600);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/research/recommendations');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Generate research ideas
// Endpoint: POST /api/research/generate-ideas
// Request: { field: string, keywords: string[] }
// Response: { ideas: ResearchIdea[] }
export const generateResearchIdeas = async (field: string, keywords: string[]) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ideas: [
          {
            _id: 'idea_1',
            title: 'Применение трансформеров для анализа научных текстов',
            description: 'Исследование возможностей использования архитектуры трансформеров для автоматического анализа и классификации научных публикаций',
            field: field,
            keywords: keywords,
            noveltyScore: 0.85,
            feasibilityScore: 0.78,
            generatedAt: new Date()
          },
          {
            _id: 'idea_2',
            title: 'Федеративное обучение для медицинских данных',
            description: 'Разработка методов федеративного обучения для обработки конфиденциальных медицинских данных без их централизации',
            field: field,
            keywords: keywords,
            noveltyScore: 0.92,
            feasibilityScore: 0.65,
            generatedAt: new Date()
          }
        ]
      });
    }, 1500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/research/generate-ideas', { field, keywords });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get research projects
// Endpoint: GET /api/research/projects
// Request: {}
// Response: { projects: ResearchProject[] }
export const getResearchProjects = async () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        projects: [
          {
            _id: 'project_1',
            title: 'Разработка системы автоматического реферирования научных статей',
            description: 'Создание ИИ-системы для автоматического создания рефератов научных публикаций с использованием методов NLP',
            stage: 'analysis',
            deadline: new Date('2024-06-30'),
            collaborators: ['Dr. Петров И.И.', 'Сидорова М.А.'],
            tags: ['NLP', 'Машинное обучение', 'Автоматическое реферирование'],
            createdAt: new Date('2024-01-15'),
            updatedAt: new Date()
          }
        ]
      });
    }, 400);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/research/projects');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};