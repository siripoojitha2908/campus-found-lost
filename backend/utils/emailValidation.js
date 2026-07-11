export function isValidGitamEmail(email) {
  return /^[a-zA-Z0-9._%+-]+@(student\.gitam\.edu|gitam\.edu)$/.test(email);
}
