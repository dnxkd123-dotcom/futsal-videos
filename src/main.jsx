import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { isXmas } from './season.js';
import './index.css';
import './christmas.css';

if (isXmas) {
  document.documentElement.classList.add('xmas');
  // 폰 브라우저 위쪽 띠도 틀과 같은 초록으로
  const meta = document.createElement('meta');
  meta.name = 'theme-color';
  meta.content = '#16402f';
  document.head.append(meta);
}

createRoot(document.getElementById('root')).render(<App />);
