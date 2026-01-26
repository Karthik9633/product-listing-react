 function Footer() {
  return (
    <footer className="bg-indigo-600 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-3">Urban Store</h2>
          <p className="text-sm text-indigo-100">
            A modern product listing app built with React and Tailwind CSS.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-200 cursor-pointer">Home</li>
            <li className="hover:text-gray-200 cursor-pointer">About</li>
            <li className="hover:text-gray-200 cursor-pointer">Products</li>
            <li className="hover:text-gray-200 cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-200 cursor-pointer">Help Center</li>
            <li className="hover:text-gray-200 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-gray-200 cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-sm text-indigo-100">Email: support@urbanstore.com</p>
          <p className="text-sm text-indigo-100">Phone: +91 98765 43210</p>
        </div>
      </div>

    
      <div className="border-t border-indigo-500 py-4 text-center text-sm text-indigo-100">
        © 2026 UrbanStore Store. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer
