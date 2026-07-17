import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const AuthContext = createContext(null);

const defaultUser = {
  name: 'Admin',
  role: 'DISCOM Administrator',
  avatar: null,
  status: 'Online',
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(defaultUser);

  const login = useCallback((user) => {
    setCurrentUser({
      name: user.name || 'Admin',
      role: user.role || 'DISCOM Administrator',
      avatar: user.avatar || null,
      status: 'Online',
      ...user,
    });
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const isAuthenticated = currentUser !== null;

  const value = useMemo(
    () => ({
      currentUser,
      login,
      logout,
      isAuthenticated,
    }),
    [currentUser, login, logout, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
