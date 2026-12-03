async function buildMenu() {
  var data = await api('me');
  user = data.user;
  var html = '<a href="index.html">Главная</a><a href="catalog.html">Каталог</a>';
  if (user) {
    if (user.role == 'student') {
      html += '<a href="order.html">Заказ справки</a>';
    }
    if (user.role == 'admin') {
      html += '<a href="admin.html">Пользователи</a>';
    }
    html += '<a href="cabinet.html">Личный кабинет</a>';
    html += '<a href="#" onclick="logout(); return false;">Выйти (' + esc(user.login) + ')</a>';
  } else {
    html += '<a href="register.html">Регистрация</a><a href="login.html">Вход</a>';
  }
  document.getElementById('menu').innerHTML = html;
}

async function logout() {
  await api('logout', {});
  location.href = 'index.html';
}
