export function validateName(value) {
  if (typeof value !== 'string') throw new Error('Name is required');
  const name = value.trim();
  if (!name || name.length > 100) throw new Error('Use 1–100 characters');
  return name;
}
