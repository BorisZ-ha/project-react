import React from 'react';

export function BookCard({ book, onToggleFavorite, onDelete, onStartEdit }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <img 
          src={book.coverImage || 'https://via.placeholder.com/150'} 
          alt={book.title} 
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }}
        />
        <h2 style={{ fontSize: '18px', margin: '10px 0 5px 0' }}>{book.title}</h2>
        <p style={{ color: '#555', fontWeight: 'bold', margin: '0 0 10px 0' }}>{book.author}</p>
        <p style={{ color: '#777', fontSize: '14px' }}>{book.description}</p>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', paddingTop: '10px', borderTop: '1px solid #eee' }}>
        <button
          onClick={() => onToggleFavorite(book)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}
        >
          {book.isFavorite ? '❤️' : '🤍'}
        </button>

        <button 
          onClick={() => onStartEdit(book)}
          style={{ background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Редактировать ✏️
        </button>
        
        <button 
          onClick={() => onDelete(book.id)}
          style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Удалить 🗑️
        </button>
      </div>
    </div>
  );
}