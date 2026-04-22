export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

export const fmt = (n) =>
  `R$ ${Number(n).toFixed(2).replace(".", ",")}`;

export const subtotal = (items, menu) =>
  items.reduce((total, item) => {
    const produto = menu.find(p => p.id === item.menuId);
    return total + (produto ? produto.price : 0) * item.qty;
  }, 0);