import React, { useState } from 'react';
import { ArrowLeft, ZoomIn, ZoomOut, Moon, Sun } from 'lucide-react';

const BookReader = ({ book, onBack }) => {
  const [fontSize, setFontSize] = useState(18);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const increaseFont = () => setFontSize(prev => Math.min(prev + 2, 32));
  const decreaseFont = () => setFontSize(prev => Math.max(prev - 2, 12));
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`reader-container ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="reader-header-bar">
        <button className="back-btn-simple" onClick={onBack}>
          <ArrowLeft size={20} /> Артка кайтуу
        </button>
        
        <div className="reader-toolbar">
          <button className="tool-btn" onClick={decreaseFont} title="Шрифтти кичирейтүү">
            <ZoomOut size={18} />
          </button>
          <span style={{fontFamily: 'monospace', fontSize: '1rem'}}>{fontSize}px</span>
          <button className="tool-btn" onClick={increaseFont} title="Шрифтти чоңойтуу">
            <ZoomIn size={18} />
          </button>
          <div style={{width: '1px', height: '20px', backgroundColor: isDarkMode ? '#444' : '#ccc', margin: '0 0.5rem'}}></div>
          <button className="tool-btn" onClick={toggleTheme} title="Теманы өзгөртүү">
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      <div className="reader-content-wrapper">
        <div className="reader-content">
          <h1 className="reader-book-title">{book.title}</h1>
          <p className="reader-book-author">{book.author}</p>
          
          <div 
            className="reader-text" 
            style={{ fontSize: `${fontSize}px` }}
          >
            {book.content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookReader;
