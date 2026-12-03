async function loginUser() {
  var r = await api('login', {
    login: document.getElementById('login').value,
    pass: document.getElementById('pass').value
  });
  if (r.error) { document.getElementById('msg').innerHTML = r.error; return; }
  location.href = 'cabinet.html';
}
