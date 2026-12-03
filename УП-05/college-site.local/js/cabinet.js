async function showCabinet() {
  var box = document.getElementById('cabinet');
  if (user == null) {
    box.innerHTML = '<p>Для доступа в личный кабинет нужно <a href="login.html">войти</a>.</p>';
    return;
  }
  var data = await api('orders');
  var orders = [];
  if (data.orders) {
    orders = data.orders;
  }

  var html = '<p>Вы вошли как: <b>' + esc(user.fio) + '</b></p>';
  html += profileHtml();
  if (user.role == 'student') {
    html += studentHtml(orders);
  } else {
    html += staffHtml(orders);
  }
  box.innerHTML = html;
}

function profileHtml() {
  var html = '<h2>Профиль</h2><div class="box">';
  html += '<label>ФИО:</label><input id="fio" value="' + esc(user.fio) + '">';
  html += '<label>Email:</label><input id="email" value="' + esc(user.email) + '">';
  if (user.role == 'student') {
    html += '<label>Группа:</label><input id="group" value="' + esc(user.grp) + '">';
  }
  html += '<label>Новый пароль (если нужно сменить):</label><input type="password" id="newpass">';
  html += '<br><button onclick="saveProfile()">Сохранить</button><div id="pmsg"></div></div>';
  return html;
}

function studentHtml(orders) {
  var html = '<h2>Мои заявки</h2>';
  if (orders.length == 0) {
    html += '<p>Заявок пока нет. <a href="order.html">Заказать справку</a></p>';
  } else {
    html += '<table><tr><th>№</th><th>Дата</th><th>Справка</th><th>Кол-во</th><th>Способ</th><th>Статус</th><th></th></tr>';
    for (var i = 0; i < orders.length; i++) {
      var o = orders[i];
      html += '<tr><td>' + o.id + '</td><td>' + o.date + '</td><td>' + o.type + '</td><td>' + o.copies + '</td><td>' + o.method + '</td><td>' + o.status + '</td><td>';
      if (o.status == 'Новая') {
        html += '<button onclick="cancelOrder(' + o.id + ')">Отменить</button>';
      }
      html += '</td></tr>';
    }
    html += '</table>';
  }

  html += '<h2>Уведомления</h2>';
  var count = 0;
  for (var i = 0; i < orders.length; i++) {
    var o = orders[i];
    if (o.status == 'В обработке') {
      html += '<p>Заявка №' + o.id + ' принята в обработку.</p>';
      count++;
    } else if (o.status == 'Готова') {
      html += '<p>Заявка №' + o.id + ': справка готова, можно забрать или скачать.</p>';
      count++;
    } else if (o.status == 'Отклонена') {
      html += '<p>Заявка №' + o.id + ' отклонена: данные не совпадают с учётными записями колледжа.</p>';
      count++;
    }
  }
  if (count == 0) {
    html += '<p>Новых уведомлений нет.</p>';
  }
  return html;
}

function staffHtml(orders) {
  var html = '<h2>Все заявки</h2>';
  if (orders.length == 0) {
    return html + '<p>Заявок нет.</p>';
  }
  html += '<table><tr><th>№</th><th>Студент</th><th>Группа</th><th>Справка</th><th>Кол-во</th><th>Цель</th><th>Статус</th></tr>';
  for (var i = 0; i < orders.length; i++) {
    var o = orders[i];
    html += '<tr><td>' + o.id + '</td><td>' + esc(o.fio) + '</td><td>' + esc(o.grp) + '</td><td>' + o.type + '</td><td>' + o.copies + '</td><td>' + esc(o.purpose) + '</td>';
    html += '<td><select onchange="changeStatus(' + o.id + ', this)">';
    for (var j = 0; j < STATUSES.length; j++) {
      if (STATUSES[j] == o.status) {
        html += '<option selected>' + STATUSES[j] + '</option>';
      } else {
        html += '<option>' + STATUSES[j] + '</option>';
      }
    }
    html += '</select></td></tr>';
  }
  return html + '</table>';
}
