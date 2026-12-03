var GENRES = ['Классика', 'Фантастика', 'Фэнтези', 'Детектив', 'Роман', 'История', 'Научная литература', 'Саморазвитие', 'Детская', 'Другое'];
var STATUSES = ['Хочу прочитать', 'Читаю', 'Прочитана'];

function getYear() {
  return new Date().getFullYear();
}

function esc(text) {
  var div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function nextId(books) {
  var max = 0;
  for (var i = 0; i < books.length; i++) {
    if (books[i].id > max) {
      max = books[i].id;
    }
  }
  return max + 1;
}

function percent(book) {
  return Math.round(book.read / book.pages * 100);
}

function fillSelect(id, items, allText) {
  var html = '';
  if (allText != '') {
    html += '<option value="all">' + allText + '</option>';
  }
  for (var i = 0; i < items.length; i++) {
    html += '<option>' + items[i] + '</option>';
  }
  document.getElementById(id).innerHTML = html;
}
