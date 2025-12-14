import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-indigo-900 text-white py-8 mt-12 border-t border-white/5">
      <div className="container mx-auto text-center space-y-4">
        {/* Branding */}
        <p className="text-lg font-semibold">Created by Bhardwaj Group</p>
        
        {/* Instagram */}
        <p className="text-blue-400">
          Instagram: 
          <a 
            href="https://www.instagram.com/harshitsingh.3.3/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="ml-1 hover:underline"
          >
            @harshitsingh.3.3
          </a>
        </p>
        
        {/* Contact */}
        <p className="text-gray-300">
          Contact: xyz@email.com | +91 1234567890
        </p>

        {/* Website credit */}
        <p className="text-sm text-gray-400 mt-4">
          &copy; {new Date().getFullYear()} Bhardwaj Group. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};