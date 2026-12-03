function showStats() {
  var books = getBooks();
  var planned = 0, reading = 0, done = 0, pages = 0;
  for (var i = 0; i < books.length; i++) {
    if (books[i].status == 'Хочу прочитать') { planned++; }
    if (books[i].status == 'Читаю') { reading++; }
    if (books[i].status == 'Прочитана') { done++; }
    pages += books[i].read;
  }
  var html = '<div class="stat"><b>' + books.length + '</b>всего книг</div>';
  html += '<div class="stat"><b>' + planned + '</b>хочу прочитать</div>';
  html += '<div class="stat"><b>' + reading + '</b>читаю</div>';
  html += '<div class="stat"><b>' + done + '</b>прочитано</div>';
  html += '<div class="stat"><b>' + pages + '</b>страниц прочитано</div>';
  document.getElementById('stats').innerHTML = html;
}

function showBooks() {
  var all = getBooks();
  var list = getFiltered();
  var box = document.getElementById('books');
  if (all.length == 0) {
    document.getElementById('count').innerHTML = '';
    box.innerHTML = '<p>В библиотеке пока нет книг. <a href="book.html">Добавить книгу</a></p><button onclick="addExamples()">Добавить примеры книг</button>';
    return;
  }
  document.getElementById('count').innerHTML = 'Найдено книг: ' + list.length + ' из ' + all.length;
  if (list.length == 0) {
    box.innerHTML = '<p>Ничего не найдено. Измените условия поиска.</p>';
    return;
  }
  var html = '<table><tr><th>Название</th><th>Автор</th><th>Жанр</th><th>Год</th><th>Прогресс</th><th>Статус</th><th>Оценка</th><th></th></tr>';
  for (var i = 0; i < list.length; i++) {
    var b = list[i];
    var stars = '';
    for (var j = 0; j < b.rating; j++) {
      stars += '★';
    }
    if (stars == '') {
      stars = '—';
    }
    html += '<tr><td>' + esc(b.title) + '</td><td>' + esc(b.author) + '</td><td>' + b.genre + '</td><td>' + b.year + '</td>';
    html += '<td><div class="bar"><div class="fill" style="width:' + percent(b) + '%"></div></div>' + b.read + ' из ' + b.pages + ' стр.</td>';
    html += '<td>' + b.status + '</td><td>' + stars + '</td>';
    html += '<td><a href="book.html?id=' + b.id + '"><button>Изменить</button></a> <button onclick="deleteBook(' + b.id + ')">Удалить</button></td></tr>';
  }
  box.innerHTML = html + '</table>';
}

function deleteBook(id) {
  if (!confirm('Удалить книгу из библиотеки?')) {
    return;
  }
  var books = getBooks();
  var result = [];
  for (var i = 0; i < books.length; i++) {
    if (books[i].id != id) {
      result.push(books[i]);
    }
  }
  saveBooks(result);
  showBooks();
}
