import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

// [AI] - START
// Block the right-click menu (Save / Copy image) and drag-to-desktop on every image.
const blockOnImages = (event: Event) => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
};
document.addEventListener('contextmenu', blockOnImages);
document.addEventListener('dragstart', blockOnImages);
// [AI] - END

createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
