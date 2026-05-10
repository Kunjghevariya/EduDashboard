export const getPasswordStrength = (
  password = ""
) => {
  if (!password) {
    return {
      score: 0,
      label: "Add a password",
      hint: "Use at least 8 characters with mixed case and numbers.",
    };
  }

  let score = 0;

  if (password.length >= 8) {
    score += 1;
  }

  if (/[A-Z]/.test(password)) {
    score += 1;
  }

  if (/[0-9]/.test(password)) {
    score += 1;
  }

  if (/[^A-Za-z0-9]/.test(password)) {
    score += 1;
  }

  const labels = [
    "Weak",
    "Basic",
    "Fair",
    "Strong",
    "Excellent",
  ];

  const hints = [
    "Use at least 8 characters with mixed case and numbers.",
    "Add uppercase letters or symbols.",
    "Add a symbol for a stronger password.",
    "Strong password. A unique passphrase is even better.",
    "Excellent. This password is ready to use.",
  ];

  return {
    score,
    label: labels[score],
    hint: hints[score],
  };
};
