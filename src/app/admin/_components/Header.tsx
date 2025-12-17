"use client"
import { FaSignOutAlt } from 'react-icons/fa';
import { ModeToggle } from "@/components/mode-toggle";

export default function Header() {
  const handleLogout = () => {
    // Add logout logic here
    console.log('Logout clicked');
  };

  return (
    <header className="bg-background border-b border-border p-4 flex items-center justify-between">
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <input
          type="text"
          placeholder="Search content, users...."
          className="w-full p-2 rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Admin Profile & Notifications */}
      <div className="flex items-center space-x-4">
        <button className="text-muted-foreground hover:text-primary">
          🔔
        </button>
        <div className="flex items-center space-x-2">
          <img
            src="/admin-avatar.png"
            alt="Admin"
            className="w-8 h-8 rounded-full"
          />
          <span className="text-foreground">Admin</span>
        </div>
        <div className="flex space-x-4 items-center">
          <ModeToggle />
          <button
            onClick={handleLogout}
            className="flex items-center py-2 px-4 bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-destructive"
          >
            <FaSignOutAlt className="mr-2" /> Logout
          </button>
        </div>
      </div>
    </header>
  );
}