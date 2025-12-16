export const isAuthenticated = () => {
  const token = localStorage.getItem('access');
  return Boolean(token);
};

export const logout = () => {
  localStorage.removeItem('access');
  localStorage.removeItem('refresh');
};
