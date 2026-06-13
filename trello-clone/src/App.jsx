import React, { useState, useEffect } from 'react';

function App() {
  const [boards, setBoards] = useState(() => {
    const saved = localStorage.getItem('trello_boards');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'В планах', cards: [{ id: 101, text: 'Анализ спецификации и структуры модулей проекта' }, { id: 102, text: 'Развертывание локальной среды разработки в VS Code' }] },
      { id: 2, title: 'В работе', cards: [{ id: 201, text: 'Интеграция хуков React и отладка бизнес-логики стейта' }] },
      { id: 3, title: 'Готово', cards: [{ id: 301, text: 'Проведение инспектирования кода на соответствие стандартам' }] }
    ];
  });

  const [inputValues, setInputValues] = useState({});

  useEffect(() => {
    localStorage.setItem('trello_boards', JSON.stringify(boards));
  }, [boards]);

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      body, html {
        margin: 0 !important;
        padding: 0 !important;
        width: 100% !important;
        max-width: 100% !important;
        overflow-x: hidden;
        background-color: #0f172a;
      }
      #root {
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const addCard = (boardId) => {
    const text = inputValues[boardId]?.trim();
    if (!text) return;

    setBoards(boards.map(b => {
      if (b.id === boardId) {
        return { ...b, cards: [...b.cards, { id: Date.now(), text }] };
      }
      return b;
    }));

    setInputValues({ ...inputValues, [boardId]: '' });
  };

  const deleteCard = (boardId, cardId) => {
    setBoards(boards.map(b => {
      if (b.id === boardId) {
        return { ...b, cards: b.cards.filter(c => c.id !== cardId) };
      }
      return b;
    }));
  };

  return (
    <div style={{ 
      padding: '40px', 
      backgroundColor: '#0f172a',
      backgroundImage: 'radial-gradient(circle at top right, rgba(245, 158, 11, 0.15), transparent 1000px)',
      minHeight: '100vh', 
      width: '100%',
      fontFamily: 'system-ui, -apple-system, sans-serif', 
      color: '#f8fafc',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <header style={{ 
          marginBottom: '40px', 
          padding: '24px',
          borderRadius: '16px',
          backgroundColor: 'rgba(30, 41, 59, 0.4)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)',
          width: '100%',
          maxWidth: '1010px',
          boxSizing: 'border-box'
        }}>
          <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#f59e0b', letterSpacing: '-0.02em', margin: '0 0 6px 0' }}>
            Разработка и интеграция программных модулей Канбан-доски
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>
            Производственная практика по ПМ.02 — Фронтенд-компоненты (React.js)
          </p>
        </header>

        <div style={{ 
          display: 'flex', 
          gap: '24px', 
          justifyContent: 'center',
          alignItems: 'flex-start',
          overflowX: 'auto',
          paddingBottom: '20px',
          width: '100%'
        }}>
          {boards.map(board => (
            <div key={board.id} style={{ 
              backgroundColor: 'rgba(30, 41, 59, 0.45)', 
              backdropFilter: 'blur(16px)', 
              WebkitBackdropFilter: 'blur(16px)',
              borderRadius: '14px', 
              padding: '20px', 
              width: '320px', 
              flexShrink: 0,
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
              boxSizing: 'border-box'
            }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#f1f5f9', margin: 0 }}>{board.title}</h2>
                <span style={{ backgroundColor: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', fontSize: '12px', padding: '2px 8px', borderRadius: '20px', fontWeight: '600' }}>
                  {board.cards.length}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                {board.cards.map(card => (
                  <div key={card.id} style={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.6)', 
                    padding: '14px', 
                    borderRadius: '10px', 
                    border: '1px solid rgba(255, 255, 255, 0.05)', 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'flex-start', 
                    gap: '10px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    boxSizing: 'border-box'
                  }}>
                    <span style={{ color: '#cbd5e1', fontSize: '14px', lineHeight: '1.5', wordBreak: 'break-word' }}>
                      {card.text}
                    </span>
                    <button 
                      onClick={() => deleteCard(board.id, card.id)}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '18px', padding: '0 2px', lineHeight: '1', display: 'flex', alignItems: 'center' }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  placeholder="Новая задача..." 
                  value={inputValues[board.id] || ''}
                  onChange={(e) => setInputValues({ ...inputValues, [board.id]: e.target.value })}
                  style={{ 
                    flex: 1, 
                    padding: '10px 12px', 
                    borderRadius: '8px', 
                    border: '1px solid rgba(255, 255, 255, 0.1)', 
                    backgroundColor: 'rgba(15, 23, 42, 0.5)', 
                    color: '#f8fafc', 
                    fontSize: '13px', 
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
                <button 
                  onClick={() => addCard(board.id)} 
                  style={{ 
                    backgroundColor: '#f59e0b', 
                    color: '#0f172a', 
                    border: 'none', 
                    padding: '10px 14px', 
                    borderRadius: '8px', 
                    cursor: 'pointer', 
                    fontWeight: '700', 
                    fontSize: '14px',
                    boxShadow: '0 2px 10px rgba(245, 158, 11, 0.3)',
                    flexShrink: 0
                  }}
                >
                  +
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;