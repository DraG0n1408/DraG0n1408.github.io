function searchSpecialties() {
  var text = document.getElementById('search').value.toLowerCase();
  var rows = document.getElementById('specialties').getElementsByTagName('tr');
  var found = 0;
  for (var i = 1; i < rows.length; i++) {
    if (rows[i].innerText.toLowerCase().indexOf(text) >= 0) {
      rows[i].style.display = '';
      found++;
    } else {
      rows[i].style.display = 'none';
    }
  }
  if (found == 0) {
    document.getElementById('notfound').style.display = 'block';
  } else {
    document.getElementById('notfound').style.display = 'none';
  }
}
