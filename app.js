
function decreaseQty() {
  const qty = document.getElementById('quantity');
  let value = parseInt(qty.value);
  if (value > 1) qty.value = value - 1;
}

function increaseQty() {
  const qty = document.getElementById('quantity');
  let value = parseInt(qty.value);
  qty.value = value + 1;
}
