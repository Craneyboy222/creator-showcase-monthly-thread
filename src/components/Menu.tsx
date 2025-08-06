import React from 'react';
import { Menu as HeadlessMenu } from '@headlessui/react';
import { Fragment } from 'react';

interface MenuItem {
  label: string;
  onClick: () => void;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <HeadlessMenu as="div" className="relative inline-block text-left">
      <div>
        <HeadlessMenu.Button className="inline-flex justify-center w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-500 focus:outline-none">
          Options
        </HeadlessMenu.Button>
      </div>

      <HeadlessMenu.Items className="absolute right-0 w-56 mt-2 origin-top-right bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
        <div className="py-1">
          {items.map((item) => (
            <HeadlessMenu.Item key={item.label} as={Fragment}>
              {({ active }) => (
                <button
                  onClick={item.onClick}
                  className={`$ {
                    active ? 'bg-gray-100' : 'text-gray-900'
                  } group flex items-center w-full px-2 py-2 text-sm`}
                >
                  {item.label}
                </button>
              )}
            </HeadlessMenu.Item>
          ))}
        </div>
      </HeadlessMenu.Items>
    </HeadlessMenu>
  );
};

export default Menu;
