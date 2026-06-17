import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO';
import { fetchCart, updateCartItem, removeFromCart, selectCartTotal } from '../store/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.cart);
  const total = useSelector(selectCartTotal);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleUpdate = async (itemId, quantity) => {
    try {
      await dispatch(updateCartItem({ itemId, quantity })).unwrap();
    } catch {
      toast.error('Failed to update cart');
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await dispatch(removeFromCart(itemId)).unwrap();
      toast.success('Item removed');
    } catch {
      toast.error('Failed to remove item');
    }
  };

  return (
    <>
      <SEO title="Shopping Cart" url="/cart" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="font-playfair text-4xl text-center mb-12">Your Cart</h1>

        {loading ? (
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => <div key={i} className="skeleton h-32" />)}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-cormorant text-xl text-dark/60 mb-6">Your cart is empty</p>
            <Link to="/shop" className="btn-primary">Continue Shopping</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const product = item.product;
                const image = product?.images?.[0]?.url || 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80';
                return (
                  <div key={item._id} className="card-luxury p-4 flex gap-4">
                    <img src={image} alt={product?.title} className="w-24 h-32 object-cover" />
                    <div className="flex-1">
                      <Link to={`/product/${product?.slug}`} className="font-cormorant text-lg hover:text-primary">
                        {product?.title}
                      </Link>
                      <p className="text-sm text-dark/60 mt-1">
                        {item.size && `Size: ${item.size}`} {item.color && `• Color: ${item.color}`}
                      </p>
                      <p className="font-medium mt-2">₹{(item.price || product?.price)?.toLocaleString()}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center border border-secondary">
                          <button onClick={() => handleUpdate(item._id, item.quantity - 1)} className="p-1.5">
                            <FiMinus size={14} />
                          </button>
                          <span className="px-3 text-sm">{item.quantity}</span>
                          <button onClick={() => handleUpdate(item._id, item.quantity + 1)} className="p-1.5">
                            <FiPlus size={14} />
                          </button>
                        </div>
                        <button onClick={() => handleRemove(item._id)} className="text-accent hover:text-dark">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="card-luxury p-6 h-fit sticky top-24">
              <h3 className="font-playfair text-xl mb-6">Order Summary</h3>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{total >= 2999 ? 'Free' : '₹99'}</span>
                </div>
                <div className="border-t border-secondary/30 pt-3 flex justify-between font-medium text-base">
                  <span>Total</span>
                  <span>₹{(total + (total >= 2999 ? 0 : 99)).toLocaleString()}</span>
                </div>
              </div>
              <Link to="/checkout" className="btn-primary w-full text-center block">Checkout</Link>
              <Link to="/shop" className="block text-center text-sm text-primary mt-4 hover:underline">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
