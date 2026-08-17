import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO';
import api from '../utils/api';
import { selectCartTotal } from '../store/cartSlice';
import { fetchCart } from '../store/cartSlice';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);
  const subtotal = useSelector(selectCartTotal);
  const shipping = subtotal >= 2999 ? 0 : 99;
  const total = subtotal + shipping;

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : '',
    phone: user?.phone || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    paymentMethod: 'cod',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!items.length) {
      toast.error('Your cart is empty');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/orders', {
        shippingAddress: form,
        paymentMethod: form.paymentMethod,
        sessionId: localStorage.getItem('sessionId'),
      });
      await dispatch(fetchCart());
      toast.success('Order placed successfully!');
      navigate(`/order-success/${data.order._id}`, { state: { order: data.order } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  if (!items.length) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="font-playfair text-2xl mb-4">Your cart is empty</h1>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <>
      <SEO title="Checkout" url="/checkout" />
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-8 sm:py-12 pb-28 lg:pb-12">
        <h1 className="font-playfair text-2xl sm:text-3xl text-center mb-6 sm:mb-10">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-5 lg:gap-8">
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="card-luxury p-4 sm:p-6">
              <h2 className="font-playfair text-lg sm:text-xl mb-3 sm:mb-4">Shipping Address</h2>
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                <input name="fullName" required value={form.fullName} onChange={handleChange} placeholder="Full Name *" className="input-luxury sm:col-span-2" autoComplete="name" />
                <input name="phone" required value={form.phone} onChange={handleChange} placeholder="Phone *" className="input-luxury" type="tel" autoComplete="tel" />
                <input name="postalCode" required value={form.postalCode} onChange={handleChange} placeholder="PIN Code *" className="input-luxury" inputMode="numeric" autoComplete="postal-code" />
                <input name="addressLine1" required value={form.addressLine1} onChange={handleChange} placeholder="Address Line 1 *" className="input-luxury sm:col-span-2" autoComplete="address-line1" />
                <input name="addressLine2" value={form.addressLine2} onChange={handleChange} placeholder="Address Line 2" className="input-luxury sm:col-span-2" autoComplete="address-line2" />
                <input name="city" required value={form.city} onChange={handleChange} placeholder="City *" className="input-luxury" autoComplete="address-level2" />
                <input name="state" required value={form.state} onChange={handleChange} placeholder="State *" className="input-luxury" autoComplete="address-level1" />
              </div>
            </div>

            <div className="card-luxury p-4 sm:p-6">
              <h2 className="font-playfair text-lg sm:text-xl mb-3 sm:mb-4">Payment Method</h2>
              <label className="flex items-center gap-3 p-4 border border-primary bg-primary/5 rounded cursor-pointer min-h-[56px]">
                <input type="radio" name="paymentMethod" value="cod" checked={form.paymentMethod === 'cod'} onChange={handleChange} className="w-4 h-4" />
                <div>
                  <p className="font-medium text-sm sm:text-base">Cash on Delivery (COD)</p>
                  <p className="text-xs sm:text-sm text-dark/60">Pay when your order arrives</p>
                </div>
              </label>
            </div>
          </div>

          <div className="card-luxury p-4 sm:p-6 h-fit lg:sticky lg:top-24">
            <h2 className="font-playfair text-lg sm:text-xl mb-3 sm:mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4 max-h-40 sm:max-h-48 overflow-y-auto">
              {items.map((item) => (
                <div key={item._id} className="flex justify-between text-sm gap-2">
                  <span className="flex-1 pr-2 line-clamp-1">{item.product?.title} × {item.quantity}</span>
                  <span className="flex-shrink-0">₹{((item.price || item.product?.price) * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm border-t pt-4">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{shipping ? `₹${shipping}` : 'Free'}</span></div>
              <div className="flex justify-between font-medium text-base pt-2 border-t">
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-5 sm:mt-6">
              {loading ? 'Placing Order...' : `Place Order · ₹${total.toLocaleString()}`}
            </button>
            <Link to="/cart" className="block text-center text-sm text-primary mt-3 hover:underline py-2">← Back to cart</Link>
          </div>
        </form>
      </div>
    </>
  );
};

export default Checkout;
