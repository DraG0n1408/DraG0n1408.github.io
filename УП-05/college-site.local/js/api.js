var STATUSES = ['Новая', 'В обработке', 'Готова', 'Выдана', 'Отклонена', 'Отменена'];
var user = null;

async function api(name, data) {
  var options = {};
  if (data) {
    options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    };
  }
  try {
    var response = await fetch('php/' + name + '.php', options);
    return await response.json();
  } catch (e) {
    return { error: 'Ошибка связи с сервером' };
  }
}

function esc(text) {
  var div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
