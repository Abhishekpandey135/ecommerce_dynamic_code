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
  const shipping = total >= 2999 ? 0 : 99;
  const grandTotal = total + shipping;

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
      <div className={`max-w-4xl mx-auto px-3 sm:px-6 py-8 sm:py-12 ${items.length ? 'pb-32 lg:pb-12' : ''}`}>
        <h1 className="font-playfair text-3xl sm:text-4xl text-center mb-6 sm:mb-12">Your Cart</h1>

        {loading ? (
          <div className="space-y-3">
            {[...Array(2)].map((_, i) => <div key={i} className="skeleton h-28 sm:h-32" />)}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <p className="font-cormorant text-lg sm:text-xl text-dark/60 mb-6">Your cart is empty</p>
            <Link to="/shop" className="btn-primary">Continue Shopping</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2 space-y-3 sm:space-y-4">
              {items.map((item) => {
                const product = item.product;
                const image = product?.images?.[0]?.url || 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80';
                return (
                  <div key={item._id} className="card-luxury p-3 sm:p-4 flex gap-3 sm:gap-4">
                    <Link to={`/product/${product?.slug}`} className="flex-shrink-0">
                      <img src={image} alt={product?.title} className="w-20 h-28 sm:w-24 sm:h-32 object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${product?.slug}`} className="font-cormorant text-base sm:text-lg hover:text-primary line-clamp-2 leading-snug">
                        {product?.title}
                      </Link>
                      <p className="text-xs sm:text-sm text-dark/60 mt-1">
                        {item.size && `Size: ${item.size}`} {item.color && `• Color: ${item.color}`}
                      </p>
                      <p className="font-medium text-sm sm:text-base mt-1.5 sm:mt-2">
                        ₹{(item.price || product?.price)?.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-3 mt-2 sm:mt-3">
                        <div className="flex items-center border border-secondary">
                          <button type="button" onClick={() => handleUpdate(item._id, item.quantity - 1)} className="touch-target flex items-center justify-center !min-w-[40px] !min-h-[40px] !p-0">
                            <FiMinus size={14} />
                          </button>
                          <span className="px-2 text-sm min-w-[1.5rem] text-center">{item.quantity}</span>
                          <button type="button" onClick={() => handleUpdate(item._id, item.quantity + 1)} className="touch-target flex items-center justify-center !min-w-[40px] !min-h-[40px] !p-0">
                            <FiPlus size={14} />
                          </button>
                        </div>
                        <button type="button" onClick={() => handleRemove(item._id)} className="touch-target flex items-center justify-center text-accent hover:text-dark" aria-label="Remove">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:block card-luxury p-6 h-fit sticky top-24">
              <h3 className="font-playfair text-xl mb-6">Order Summary</h3>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                </div>
                <div className="border-t border-secondary/30 pt-3 flex justify-between font-medium text-base">
                  <span>Total</span>
                  <span>₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>
              <Link to="/checkout" className="btn-primary w-full text-center">Checkout</Link>
              <Link to="/shop" className="block text-center text-sm text-primary mt-4 hover:underline">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Sticky mobile checkout */}
      {items.length > 0 && (
        <div className="mobile-sticky-bar lg:hidden">
          <div className="flex items-center justify-between gap-4 max-w-4xl mx-auto">
            <div>
              <p className="text-[10px] tracking-wider uppercase text-dark/50">Total</p>
              <p className="font-medium text-lg leading-tight">₹{grandTotal.toLocaleString()}</p>
              <p className="text-[10px] text-dark/50">
                {shipping === 0 ? 'Free shipping' : `+ ₹${shipping} shipping`}
              </p>
            </div>
            <Link to="/checkout" className="btn-primary flex-1 max-w-[200px] text-center text-xs">
              Checkout
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
