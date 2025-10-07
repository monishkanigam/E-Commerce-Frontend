import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4 mt-4">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} MyEcommerce. All rights reserved.
        </p>
        <p className="text-sm">
          Designed with ❤️ by Yanshika
        </p>
      </div>
    </footer>
  );
};

export default Footer;
