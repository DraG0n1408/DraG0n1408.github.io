function getBooks() {
  var data = localStorage.getItem('books');
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function saveBooks(books) {
  localStorage.setItem('books', JSON.stringify(books));
}

function getGoal() {
  var goal = localStorage.getItem('goal');
  if (goal) {
    return parseInt(goal);
  }
  return 0;
}

function saveGoal(goal) {
  localStorage.setItem('goal', goal);
}

function addExamples() {
  var year = getYear();
  var books = [
    { id: 1, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', year: 1967, genre: 'Классика', pages: 480, read: 480, status: 'Прочитана', rating: 5, finishedYear: year },
    { id: 2, title: 'Преступление и наказание', author: 'Фёдор Достоевский', year: 1866, genre: 'Классика', pages: 550, read: 200, status: 'Читаю', rating: 0, finishedYear: 0 },
    { id: 3, title: 'Дюна', author: 'Фрэнк Герберт', year: 1965, genre: 'Фантастика', pages: 700, read: 0, status: 'Хочу прочитать', rating: 0, finishedYear: 0 },
    { id: 4, title: 'Sapiens. Краткая история человечества', author: 'Юваль Ной Харари', year: 2011, genre: 'История', pages: 520, read: 520, status: 'Прочитана', rating: 4, finishedYear: year },
    { id: 5, title: 'Убийство в «Восточном экспрессе»', author: 'Агата Кристи', year: 1934, genre: 'Детектив', pages: 320, read: 0, status: 'Хочу прочитать', rating: 0, finishedYear: 0 }
  ];
  saveBooks(books);
  showBooks();
}
