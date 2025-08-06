import React from 'react';

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4 hidden md:block">
      <nav>
        <ul>
          <li className="mb-2"><button className="w-full text-left">Dashboard</button></li>
          <li className="mb-2"><button className="w-full text-left">Settings</button></li>
          <li className="mb-2"><button className="w-full text-left">Help</button></li>
        </ul>
      </nav>
    </aside>
  );
};