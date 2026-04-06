import React from 'react';
import UserNavbar from './UserNavbar';

const UserAbout = () => {
  return (
        <div style={{background:"#0e1420"}} className="mt-5 min-w-screen text-gray-200 p-4">
  <div className="max-w-4xl mx-auto pt-5">
    <h1 className="text-4xl font-bold mb-6 text-center ">🛒 eKart – eCommerce Website</h1>

    {/* Description */}
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-2">📘 Description</h2>
      <p className="text-base leading-relaxed">
        The <strong>eKart eCommerce Website</strong> is a full-featured online shopping platform designed to efficiently manage products and provide a seamless shopping experience. 
        It includes two panels – <strong>Admin</strong> and <strong>User</strong> – with authentication and role-based access. 
        Users can browse, filter, and add products to their cart, while admins can manage the entire product inventory with CRUD functionality. 
        The platform is built with a responsive UI, smooth transitions, and a video background for an engaging user experience.
      </p>
    </section>

    {/* Features */}
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-2">✨ Features</h2>
      <ul className="list-disc list-inside space-y-2">
        <li>🔑 Authentication & Role Management (Admin & User login)</li>
        <li>🛍️ User Panel: Browse, filter, and add products to cart</li>
        <li>🛠️ Admin Panel: Add, view, update, and delete products</li>
        <li>🔎 Product Filtering & Searching for better accessibility</li>
        <li>🛒 Add to Cart & Manage Cart functionality</li>
        <li>📱 Responsive UI with mobile-first design</li>
        <li>🎥 Video background and smooth UI transitions</li>
      </ul>
    </section>

    {/* Technologies */}
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-2">🛠️ Technologies Used</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm text-center">React.js</span>
        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm text-center">Tailwind CSS</span>
        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm text-center">JavaScript</span>
        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm text-center">React Router</span>
        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm text-center">HTML5</span>
        <span className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm text-center">CSS3</span>
      </div>
    </section>

    {/* APIs / Backend */}
    <section>
      <h2 className="text-2xl font-semibold mb-2">🌐 APIs / Backend Logic</h2>
      <ul className="list-disc list-inside space-y-2">
        <li>
          <strong>Custom API:</strong>  mockapi.io
        </li>
        <li>
          <strong>Authentication API:</strong> For login/signup (User & Admin)
        </li>
        <li>
          <strong>Custom Logic:</strong> For cart handling and filtering
        </li>
      </ul>
    </section>
  </div>
</div>

  );
};

export default UserAbout;
