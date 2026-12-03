async function cancelOrder(id) {
  await api('order_cancel', { id: id });
  showCabinet();
}

async function changeStatus(id, sel) {
  await api('order_status', { id: id, status: sel.value });
}
