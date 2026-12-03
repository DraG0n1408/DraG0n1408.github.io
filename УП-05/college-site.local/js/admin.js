var roleCodes = ['student', 'staff', 'admin'];
var roleNames = ['Студент', 'Сотрудник учебной части', 'Администратор'];

async function showUsers() {
  var box = document.getElementById('users');
  if (user == null || user.role != 'admin') {
    box.innerHTML = '<p>Страница доступна только администратору.</p>';
    return;
  }
  var data = await api('users');
  var users = data.users;

  var html = '<table><tr><th>№</th><th>ФИО</th><th>Логин</th><th>Группа</th><th>Роль</th><th></th></tr>';
  for (var i = 0; i < users.length; i++) {
    var u = users[i];
    html += '<tr><td>' + u.id + '</td><td>' + esc(u.fio) + '</td><td>' + esc(u.login) + '</td><td>' + esc(u.grp) + '</td><td>';
    if (u.id == user.id) {
      html += 'Вы (администратор)</td><td></td></tr>';
    } else {
      html += '<select onchange="changeRole(' + u.id + ', this)">';
      for (var j = 0; j < roleCodes.length; j++) {
        if (roleCodes[j] == u.role) {
          html += '<option value="' + roleCodes[j] + '" selected>' + roleNames[j] + '</option>';
        } else {
          html += '<option value="' + roleCodes[j] + '">' + roleNames[j] + '</option>';
        }
      }
      html += '</select></td><td><button onclick="deleteUser(' + u.id + ')">Удалить</button></td></tr>';
    }
  }
  box.innerHTML = html + '</table>';
}

async function changeRole(id, select) {
  var data = await api('user_role', { id: id, role: select.value });
  if (data.error) {
    alert(data.error);
  }
}

async function deleteUser(id) {
  if (confirm('Удалить пользователя и все его заявки?')) {
    await api('user_delete', { id: id });
    showUsers();
  }
}
