import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/app.css';
import { App } from './App';
import { CourseProvider } from './course/CourseContext';
import { AI_ENGINEERING_COURSE } from './courses/ai-engineering/course';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CourseProvider config={AI_ENGINEERING_COURSE}>
      <App />
    </CourseProvider>
  </React.StrictMode>
);
