import { useState, useEffect } from 'react';
import { BookCard } from './BookCard';
import { SearchBar } from './SearchBar';
import { BookForm } from './BookForm';

function App() {
  const [books, setBooks] = useState([]);

  // Состояния для полей формы
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Управление формой и редактированием
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  // 1. Загрузка данных с сервера (READ)
  useEffect(() => {
    fetch('https://6a77128f63e9caf860c35191.mockapi.io/books')
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error('Ошибка при загрузке:', error));
  }, []);

  // Вспомогательная функция для сброса формы 🧹
  const resetForm = () => {
    setTitle('');
    setAuthor('');
    setDescription('');
    setCoverImage('');
    setEditingBook(null);
    setIsFormOpen(false);
  };

  // 2. Функция для удаления книги (DELETE)
  const handleDeleteBook = (id) => {
    fetch(`https://6a77128f63e9caf860c35191.mockapi.io/books/${id}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (res.ok) {
          setBooks(books.filter((book) => book.id !== id));
        }
      })
      .catch((error) => console.error('Ошибка при удалении:', error));
  };

  // 3. Единая функция для сохранения (CREATE / UPDATE)
  const handleSubmitBook = (e) => {
    e.preventDefault();

    const bookData = {
      title,
      author,
      description,
      coverImage,
      isFavorite: editingBook ? editingBook.isFavorite : false,
    };

    if (editingBook) {
      // Режим редактирования (PUT)
      fetch(`https://6a77128f63e9caf860c35191.mockapi.io/books/${editingBook.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData),
      })
        .then((res) => res.json())
        .then((updatedBook) => {
          setBooks(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
          resetForm();
        })
        .catch((error) => console.error('Ошибка при обновлении:', error));
    } else {
      // Режим создания (POST)
      fetch('https://6a77128f63e9caf860c35191.mockapi.io/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData),
      })
        .then((res) => res.json())
        .then((createdBook) => {
          setBooks([...books, createdBook]);
          resetForm();
        })
        .catch((error) => console.error('Ошибка при добавлении:', error));
    }
  };

  // 4. Переключение избранного (UPDATE)
  const handleToggleFavorite = (book) => {
    const updatedBook = { ...book, isFavorite: !book.isFavorite };

    fetch(`https://6a77128f63e9caf860c35191.mockapi.io/books/${book.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedBook),
    })
      .then((res) => res.json())
      .then((savedBook) => {
        setBooks(books.map((item) => (item.id === savedBook.id ? savedBook : item)));
      })
      .catch((error) => console.error('Ошибка при обновлении:', error));
  };

  // 5. Начало редактирования
  const handleStartEdit = (book) => {
    setEditingBook(book);
    setTitle(book.title);
    setAuthor(book.author);
    setDescription(book.description || '');
    setCoverImage(book.coverImage || '');
    setIsFormOpen(true);
  };

  // Фильтрация
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#2563eb',fontSize: '32px' }}>📚 My Book Archive</h1>
      <p style={{ textAlign: 'center', color: '#666', fontSize: '24px' }}>Загружено книг: {books.length}</p>

      {/* Поиск */}
      <SearchBar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
      />

      {/* Кнопка открытия/закрытия формы */}
      <button 
        onClick={() => {
          if (isFormOpen) {
            resetForm();
          } else {
            resetForm();
            setIsFormOpen(true);
          }
        }}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium shadow hover:bg-blue-700 transition"
      >
        {isFormOpen ? '❌ Закрыть форму' : '➕ Добавить новую книгу'}
      </button>

      {/* Форма добавления/редактирования */}
      {isFormOpen && (
        <BookForm
          title={title}
          setTitle={setTitle}
          author={author}
          setAuthor={setAuthor}
          description={description}
          setDescription={setDescription}
          coverImage={coverImage}
          setCoverImage={setCoverImage}
          editingBook={editingBook}
          onSubmit={handleSubmitBook}
        />
      )}

      {/* Сетка карточек */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onToggleFavorite={handleToggleFavorite}
            onDelete={handleDeleteBook}
            onStartEdit={handleStartEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default App;