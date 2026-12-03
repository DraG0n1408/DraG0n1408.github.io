async function saveProfile() {
  var msg = document.getElementById('pmsg');
  var groupField = document.getElementById('group');
  var grp = '';
  if (groupField) {
    grp = groupField.value;
  }
  var data = await api('profile', {
    fio: document.getElementById('fio').value,
    email: document.getElementById('email').value,
    grp: grp,
    newpass: document.getElementById('newpass').value
  });
  if (data.error) {
    msg.className = 'error';
    msg.innerHTML = data.error;
  } else {
    msg.className = 'ok';
    msg.innerHTML = 'Данные сохранены';
  }
}
