import React, { useState } from 'react';
import TopBar from './TopBar';
import Sidebar from './Sidebar';
import PageHeader from './PageHeader';
import BottomActionBar from './BottomActionBar';

export default function DashboardLayout({
  sidebarItems = [],
  navTabs,
  pageTitle = '',
  pageSubtitle = '',
  pageIcon,
  pageBadge,
  breadcrumb,
  headerRight,
  showDatePicker = false,
  showRegionSelector = false,
  actionButtons = [],
  userName = 'Admin',
  userRole = 'Administrator',
  children,
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const sidebarWidth = sidebarCollapsed ? 60 : 220;

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      {/* Top Bar */}
      <TopBar navTabs={navTabs} />

      {/* Sidebar */}
      <Sidebar
        items={sidebarItems}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content Area */}
      <main
        className="pt-[60px] transition-all duration-300 min-w-0"
        style={{ marginLeft: `${sidebarWidth}px`, width: `calc(100% - ${sidebarWidth}px)` }}
      >
        {/* Page Header */}
        {pageTitle && (
          <PageHeader
            icon={pageIcon}
            title={pageTitle}
            subtitle={pageSubtitle}
            badge={pageBadge}
            breadcrumb={breadcrumb}
            showDatePicker={showDatePicker}
            showRegionSelector={showRegionSelector}
            rightContent={headerRight}
            userName={userName}
            userRole={userRole}
          />
        )}

        {/* Page Content */}
        <div className="dashboard-content p-1 lg:p-4 min-w-0 pt-1 pb-3">{children}</div>

        {/* Bottom Action Buttons */}
        {actionButtons.length > 0 && (
          <BottomActionBar actions={actionButtons} />
        )}
      </main>
    </div>
  );
}
