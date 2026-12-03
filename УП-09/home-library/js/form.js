function loadForm() {
  var id = location.search.replace('?id=', '');
  if (id == '') {
    return;
  }
  var books = getBooks();
  for (var i = 0; i < books.length; i++) {
    if (books[i].id == id) {
      var b = books[i];
      document.getElementById('formTitle').innerHTML = 'Редактирование книги';
      document.getElementById('bookId').value = b.id;
      document.getElementById('title').value = b.title;
      document.getElementById('author').value = b.author;
      document.getElementById('year').value = b.year;
      document.getElementById('genre').value = b.genre;
      document.getElementById('pages').value = b.pages;
      document.getElementById('read').value = b.read;
      document.getElementById('status').value = b.status;
      document.getElementById('rating').value = b.rating;
    }
  }
}

function saveBook() {
  var msg = document.getElementById('msg');
  msg.className = 'error';
  var title = document.getElementById('title').value.trim();
  var author = document.getElementById('author').value.trim();
  var year = parseInt(document.getElementById('year').value);
  var pages = parseInt(document.getElementById('pages').value);
  var readText = document.getElementById('read').value;
  var read = 0;
  if (readText != '') {
    read = parseInt(readText);
  }
  var status = document.getElementById('status').value;

  if (title == '' || author == '') {
    msg.innerHTML = 'Заполните название и автора';
    return;
  }
  if (isNaN(year) || year < 1000 || year > getYear()) {
    msg.innerHTML = 'Год издания должен быть от 1000 до ' + getYear();
    return;
  }
  if (isNaN(pages) || pages < 1 || pages > 10000) {
    msg.innerHTML = 'Количество страниц должно быть от 1 до 10000';
    return;
  }
  if (isNaN(read) || read < 0 || read > pages) {
    msg.innerHTML = 'Прочитано страниц должно быть от 0 до ' + pages;
    return;
  }
  if (status == 'Хочу прочитать' && read > 0) {
    msg.innerHTML = 'Для статуса «Хочу прочитать» прочитано страниц должно быть 0';
    return;
  }
  if (status == 'Прочитана') {
    read = pages;
  }

  var books = getBooks();
  var id = document.getElementById('bookId').value;
  var book = {
    id: 0, title: title, author: author, year: year,
    genre: document.getElementById('genre').value,
    pages: pages, read: read, status: status,
    rating: parseInt(document.getElementById('rating').value),
    finishedYear: 0
  };
  if (status == 'Прочитана') {
    book.finishedYear = getYear();
  }

  if (id == '') {
    book.id = nextId(books);
    books.push(book);
  } else {
    for (var i = 0; i < books.length; i++) {
      if (books[i].id == id) {
        book.id = books[i].id;
        if (status == 'Прочитана' && books[i].finishedYear > 0) {
          book.finishedYear = books[i].finishedYear;
        }
        books[i] = book;
      }
    }
  }
  saveBooks(books);
  location.href = 'catalog.html';
}
