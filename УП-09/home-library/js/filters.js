function getFiltered() {
  var books = getBooks();
  var text = document.getElementById('search').value.toLowerCase();
  var status = document.getElementById('fStatus').value;
  var genre = document.getElementById('fGenre').value;
  var sort = document.getElementById('sort').value;
  var result = [];
  for (var i = 0; i < books.length; i++) {
    var b = books[i];
    var ok = true;
    if (text != '' && (b.title + ' ' + b.author).toLowerCase().indexOf(text) < 0) {
      ok = false;
    }
    if (status != 'all' && b.status != status) {
      ok = false;
    }
    if (genre != 'all' && b.genre != genre) {
      ok = false;
    }
    if (ok) {
      result.push(b);
    }
  }
  if (sort == 'title') {
    result.sort(function (a, b) { return a.title.localeCompare(b.title); });
  } else if (sort == 'author') {
    result.sort(function (a, b) { return a.author.localeCompare(b.author); });
  } else if (sort == 'rating') {
    result.sort(function (a, b) { return b.rating - a.rating; });
  } else {
    result.sort(function (a, b) { return b.id - a.id; });
  }
  return result;
}
