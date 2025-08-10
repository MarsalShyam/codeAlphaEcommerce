import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const { cart, removeFromCart, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-xl">Your cart is empty</p>
        <Link to="/" className="text-blue-600">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      {cart.map(item => (
        <div key={item.id} className="flex items-center gap-4 bg-white p-4 mb-4 rounded shadow">
          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
          <div className="flex-1">
            <h3 className="font-semibold">{item.name}</h3>
            <p>${item.price} x {item.qty}</p>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500"
          >
            🗑️
          </button>
        </div>
      ))}
      <div className="mt-6 text-right">
        <p className="text-xl font-bold">Total: ${getTotalPrice()}</p>
        <Link to="/checkout" className="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}