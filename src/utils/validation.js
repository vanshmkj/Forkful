export function validateEmail(value) {
  const email = String(value ?? '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

export function validatePassword(value) {
  const password = String(value ?? '');
  return password.length >= 8 && password.length <= 128 &&
    /[A-Za-z]/.test(password) && /\d/.test(password);
}

export function validatePhone(value) {
  const phone = String(value ?? '').trim();
  return /^\+?[0-9\s().-]{7,20}$/.test(phone);
}

export function validateRequired(value, maxLength = 500) {
  const text = String(value ?? '').trim();
  return text.length > 0 && text.length <= maxLength;
}

export function validateQuantity(value) {
  const quantity = Number(value);
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= 99;
}

export function validateFileUpload(file, options = {}) {
  if (!file) return 'Choose a file.';

  const allowedTypes = options.allowedTypes ?? ['image/jpeg', 'image/png', 'image/webp'];
  const maxBytes = options.maxBytes ?? 5 * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) return 'Only JPEG, PNG, or WebP images are allowed.';
  if (file.size <= 0) return 'The selected file is empty.';
  if (file.size > maxBytes) return 'The selected file exceeds the 5 MB limit.';
  return '';
}
