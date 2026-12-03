async function register() {
  var msg = document.getElementById('msg');
  var pass = document.getElementById('pass').value;
  msg.className = 'error';
  if (pass !== document.getElementById('pass2').value) { msg.innerHTML = 'Пароли не совпадают'; return; }
  var r = await api('register', {
    fio: document.getElementById('fio').value,
    email: document.getElementById('email').value,
    grp: document.getElementById('group').value,
    login: document.getElementById('login').value,
    pass: pass
  });
  if (r.error) { msg.innerHTML = r.error; return; }
  msg.className = 'ok';
  msg.innerHTML = 'Регистрация прошла успешно! <a href="login.html">Войти</a>';
}
