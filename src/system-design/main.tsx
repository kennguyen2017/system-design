import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/tokens.css';
import '../styles/app.css';
import { App } from '../App';
import { CourseProvider } from '../course/CourseContext';
import { SYSTEM_DESIGN_COURSE } from '../courses/system-design/course';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CourseProvider config={SYSTEM_DESIGN_COURSE}>
      <App />
    </CourseProvider>
  </React.StrictMode>
);
