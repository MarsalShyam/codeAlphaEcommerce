// frontend/src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-blue-400 mb-4">ShopX</h3>
          <p className="text-gray-400 mb-4">
            Your one-stop shop for premium tech & lifestyle products.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition">📘</a>
            <a href="#" className="text-gray-400 hover:text-white transition">🐦</a>
            <a href="#" className="text-gray-400 hover:text-white transition">📸</a>
            <a href="#" className="text-gray-400 hover:text-white transition">💼</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/cart" className="hover:text-white transition">Cart</a></li>
            <li><a href="/login" className="hover:text-white transition">Login</a></li>
            <li><a href="/checkout" className="hover:text-white transition">Checkout</a></li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h4 className="font-semibold mb-4">Popular</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white transition">Laptops</a></li>
            <li><a href="#" className="hover:text-white transition">Phones</a></li>
            <li><a href="#" className="hover:text-white transition">Headphones</a></li>
            <li><a href="#" className="hover:text-white transition">Wearables</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <p className="text-gray-400 mb-2">📧 support@shopx.com</p>
          <p className="text-gray-400 mb-2">📞 +91 95088 68365</p>
          <p className="text-gray-400">📍 Bihar,India</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-6 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} ShopX. All rights reserved. Made with Shyam
      </div>
    </footer>
  );
}