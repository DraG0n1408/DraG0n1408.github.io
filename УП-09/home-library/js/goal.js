function showGoal() {
  var goal = getGoal();
  var year = getYear();
  var books = getBooks();
  var count = 0;
  for (var i = 0; i < books.length; i++) {
    if (books[i].finishedYear == year) {
      count++;
    }
  }
  var box = document.getElementById('goal');
  if (goal == 0) {
    box.innerHTML = '<p>Цель на ' + year + ' год пока не задана.</p>';
    return;
  }
  var p = Math.round(count / goal * 100);
  if (p > 100) {
    p = 100;
  }
  var html = '<p>Прочитано в ' + year + ' году: <b>' + count + ' из ' + goal + '</b> (' + p + '%)</p>';
  html += '<div class="bar bigbar"><div class="fill" style="width:' + p + '%"></div></div>';
  if (count >= goal) {
    html += '<p class="ok">Цель выполнена!</p>';
  }
  box.innerHTML = html;
  document.getElementById('goalInput').value = goal;
}

function saveGoalClick() {
  var msg = document.getElementById('goalMsg');
  var goal = parseInt(document.getElementById('goalInput').value);
  if (isNaN(goal) || goal < 1 || goal > 365) {
    msg.className = 'error';
    msg.innerHTML = 'Введите число книг от 1 до 365';
    return;
  }
  saveGoal(goal);
  msg.innerHTML = '';
  showGoal();
}
