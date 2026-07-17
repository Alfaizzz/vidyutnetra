import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedDate, setSelectedDate] = useState('May 21, 2026');
  const [notifications, setNotifications] = useState(5);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const value = useMemo(
    () => ({
      sidebarOpen,
      setSidebarOpen,
      toggleSidebar,
      selectedRegion,
      setSelectedRegion,
      selectedDate,
      setSelectedDate,
      notifications,
      setNotifications,
    }),
    [sidebarOpen, selectedRegion, selectedDate, notifications, toggleSidebar]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
