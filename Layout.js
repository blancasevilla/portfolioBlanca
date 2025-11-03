import React, { useEffect, useState } from 'react';

export default function Layout({ children, currentPageName }) {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, [role="button"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
          cursor: none !important;
        }
        
        /* Ensure headings are extra bold */
        h1, h2, h3, h4, h5, h6 {
          font-weight: 700 !important;
          letter-spacing: -0.02em;
        }
        
        /* Body text slightly lighter */
        p, span, div {
          font-weight: 400;
        }
        
        /* Buttons and badges medium weight */
        button, .badge {
          font-weight: 500;
        }

        /* Smooth hover transitions */
        a, button, [role="button"] {
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        a:hover, button:hover, [role="button"]:hover {
          transform: scale(1.05);
        }
      `}</style>
      
      {/* Custom Cursor */}
      <div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.3s ease, height 0.3s ease'
        }}
      >
        <div 
          className={`bg-white rounded-full transition-all duration-300 ${
            isHovering ? 'w-16 h-16' : 'w-4 h-4'
          }`}
        />
      </div>

      <div>
        {children}
      </div>
    </>
  );
}