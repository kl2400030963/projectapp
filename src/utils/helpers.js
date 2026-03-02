export const todayDate = () => new Date().toISOString().slice(0, 10);

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

export const stars = (r) =>
  '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

export const filterItems = (items, query, keys) => {
  const q = query.toLowerCase().trim();
  if (!q) return items;
  return items.filter((item) =>
    keys.some((k) => String(item[k] || '').toLowerCase().includes(q))
  );
};
