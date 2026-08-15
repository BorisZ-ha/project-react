import React from 'react';

export function BookForm({
  title,
  setTitle,
  author,
  setAuthor,
  description,
  setDescription,
  coverImage,
  setCoverImage,
  editingBook,
  onSubmit
}) {
  return (
    <form 
      onSubmit={onSubmit} 
      style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '30px' }}
    >
      <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>
        {editingBook ? '✏️ Редактировать книгу' : '➕ Добавить новую книгу'}
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
        <input 
          type="text" 
          placeholder="Название книги" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <input 
          type="text" 
          placeholder="Автор" 
          value={author} 
          onChange={(e) => setAuthor(e.target.value)}
          required
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px', marginBottom: '15px' }}>
        <input 
          type="text" 
          placeholder="URL обложки (ссылка на картинку)" 
          value={coverImage} 
          onChange={(e) => setCoverImage(e.target.value)}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
        <textarea 
          placeholder="Описание книги" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', height: '60px' }}
        />
      </div>
      <button 
        type="submit" 
        style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        {editingBook ? 'Сохранить изменения 💾' : 'Сохранить книгу 💾'}
      </button>
    </form>
  );
}