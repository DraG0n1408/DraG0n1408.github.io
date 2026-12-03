function initOrderPage() {
  if (!user || user.role !== 'student') {
    document.getElementById('orderform').style.display = 'none';
    document.getElementById('noaccess').style.display = 'block';
  }
}

async function sendOrder() {
  var msg = document.getElementById('msg');
  var r = await api('order_create', {
    type_id: document.getElementById('type').value,
    copies: document.getElementById('count').value,
    purpose: document.getElementById('purpose').value,
    method: document.getElementById('method').value
  });
  if (r.error) { msg.className = 'error'; msg.innerHTML = r.error; return; }
  msg.className = 'ok';
  msg.innerHTML = 'Заявка №' + r.id + ' отправлена. Статус: «Новая». Следите за ней в <a href="cabinet.html">личном кабинете</a>.';
  document.getElementById('purpose').value = '';
}
