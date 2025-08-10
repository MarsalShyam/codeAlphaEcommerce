import { useCart } from '../context/CartContext';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../utils/firebaseConfig';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart, clearCart, getTotalPrice } = useCart();
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      alert("Please login first!");
      navigate('/login');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/orders', {
        userId: user.uid,
        items: cart,
        total: getTotalPrice(),
        date: new Date().toISOString()
      });

      clearCart();
      alert("Order placed successfully!");
      navigate('/');
    } catch (err) {
      alert("Failed to place order. Try again.");
    }
  };

  if (cart.length === 0) {
    return <div className="text-center py-10">Your cart is empty.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <p>Logged in as: <strong>{user?.email || 'Not logged in'}</strong></p>
      <div className="mt-4">
        <h3 className="font-semibold">Order Summary</h3>
        {cart.map(item => (
          <p key={item.id}>{item.name} x {item.qty} = ${item.price * item.qty}</p>
        ))}
        <p className="font-bold mt-2">Total: ${getTotalPrice()}</p>
      </div>
      <button
        onClick={handleCheckout}
        className="w-full mt-6 bg-green-600 text-white py-3 rounded hover:bg-green-700"
      >
        Place Order
      </button>
    </div>
  );
}