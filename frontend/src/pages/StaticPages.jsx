import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO';
import ShippingInfo from '../components/common/ShippingInfo';
import { pageSEO } from '../utils/seo';
import api from '../utils/api';

const PolicyPage = ({ seo, title, children }) => (
  <>
    <SEO {...seo} title={seo?.title || title} />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-playfair text-4xl text-dark mb-8 text-center">{title}</h1>
      <div className="font-cormorant text-lg text-dark/80 leading-relaxed space-y-4">
        {children}
      </div>
    </div>
  </>
);

export const ShippingPolicy = () => (
  <>
    <SEO {...pageSEO.shipping} />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-playfair text-4xl text-dark mb-4 text-center">Shipping Policy</h1>
      <p className="font-cormorant text-lg text-primary tracking-widest uppercase text-center mb-10">
        Handcrafted With Soul — Delivered Worldwide
      </p>
      <div className="font-cormorant text-lg text-dark/80 leading-relaxed space-y-6">
        <p>
          At BohoBlockPrinted, we ship our boho clothing, hand block print apparel, resort wear,
          beachwear, quilted jackets, cotton duvet covers, and handmade home decor to customers
          around the world. Every order is carefully packed to preserve the beauty of our artisan
          pieces.
        </p>

        <div className="card-luxury p-6 space-y-4 not-prose">
          <h2 className="font-playfair text-2xl text-gold">Shipping Highlights</h2>
          <ul className="space-y-3 text-base">
            <li><strong>Worldwide Shipping</strong> — We deliver to most countries internationally.</li>
            <li><strong>Express Shipping Available</strong> — Faster delivery options at checkout.</li>
            <li><strong>Processing Time: 1–3 Business Days</strong> — Orders are prepared and dispatched within 1–3 business days.</li>
          </ul>
        </div>

        <h2 className="font-playfair text-2xl text-dark pt-4">Domestic Shipping (India)</h2>
        <p>
          Standard shipping within India typically takes 5–7 business days after dispatch.
          Free shipping is available on orders above ₹2,999.
        </p>

        <h2 className="font-playfair text-2xl text-dark pt-4">International Shipping</h2>
        <p>
          International delivery times vary by destination, usually 10–21 business days.
          Customs duties and import taxes may apply and are the responsibility of the recipient.
        </p>

        <h2 className="font-playfair text-2xl text-dark pt-4">Order Tracking</h2>
        <p>
          Once your order ships, you will receive a confirmation email with tracking details.
          You can also track your order on our{' '}
          <Link to="/track-order" className="text-primary hover:text-gold underline">Track Your Order</Link> page.
        </p>
      </div>
    </div>
    <ShippingInfo showLink={false} compact />
  </>
);

export const ReturnPolicy = () => (
  <PolicyPage seo={pageSEO.returns} title="Return Policy">
    <p>
      We want you to love your boho clothing and handmade home decor. If something isn&apos;t quite right,
      we accept returns within 14 days of delivery for unused items in original packaging with tags attached.
    </p>
    <p>
      To initiate a return, contact us at hello@bohoblockprinted.com with your order number and reason for return.
      Our team will guide you through the process.
    </p>
    <p>
      Refunds are processed within 7–10 business days after we receive and inspect the returned item.
      Shipping costs for returns are the customer&apos;s responsibility unless the item arrived damaged or incorrect.
    </p>
    <p>
      Sale items, custom orders, and intimate apparel may not be eligible for return. Please contact us
      if you have questions about a specific product.
    </p>
  </PolicyPage>
);

export const PrivacyPolicy = () => (
  <PolicyPage seo={pageSEO.privacy} title="Privacy Policy">
    <p>
      BohoBlockPrinted respects your privacy and is committed to protecting your personal data.
      Information collected during checkout, account registration, or newsletter signup is used solely
      for order processing, communication, and improving your shopping experience.
    </p>
    <p>
      We collect your name, email address, shipping address, phone number, and payment information
      when you place an order for our boho clothing or home decor products.
    </p>
    <p>
      We do not sell or share your personal information with third parties except as necessary to
      fulfill your order — such as shipping carriers and payment processors (Razorpay, Stripe).
    </p>
    <p>
      We use cookies to enhance site functionality and analyze traffic. You may request deletion of
      your data at any time by emailing hello@bohoblockprinted.com.
    </p>
  </PolicyPage>
);

export const Wholesale = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = () => {
    toast.success('Wholesale inquiry sent! Our team will contact you within 2–3 business days.');
    reset();
  };

  return (
    <>
      <SEO {...pageSEO.wholesale} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-4xl text-dark mb-2">Wholesale Inquiry</h1>
          <p className="font-cormorant text-lg text-primary tracking-widest uppercase">
            Partner with BohoBlockPrinted
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="font-cormorant text-lg text-dark/80 leading-relaxed space-y-4">
            <p>
              Interested in carrying BohoBlockPrinted in your boutique, resort store, or online shop?
              We offer wholesale pricing on our full range of boho clothing, hand block print apparel,
              resort wear, beachwear, quilted jackets, cotton duvet covers, and handmade home decor.
            </p>
            <p>
              Our artisan-made pieces resonate with customers who value bohemian fashion, ethical
              craftsmanship, and indian block print heritage. Minimum order quantities apply.
            </p>
            <p>
              Email us at wholesale@bohoblockprinted.com or fill out the form and we&apos;ll get back to you
              within 2–3 business days.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="card-luxury p-8 space-y-4">
            <input {...register('businessName', { required: true })} placeholder="Business Name" className="input-luxury" />
            <input {...register('contactName', { required: true })} placeholder="Contact Name" className="input-luxury" />
            <input {...register('email', { required: true })} type="email" placeholder="Email" className="input-luxury" />
            <input {...register('phone')} placeholder="Phone" className="input-luxury" />
            <input {...register('location')} placeholder="City / Country" className="input-luxury" />
            <textarea
              {...register('message', { required: true })}
              rows={4}
              placeholder="Tell us about your business and the products you're interested in"
              className="input-luxury resize-none"
            />
            <button type="submit" className="btn-primary w-full">Submit Inquiry</button>
          </form>
        </div>
      </div>
    </>
  );
};

const statusLabels = {
  pending: 'Order Placed',
  confirmed: 'Confirmed',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const TrackOrder = () => {
  const { register, handleSubmit } = useForm();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    setOrder(null);
    try {
      const { data: res } = await api.get('/orders/track', {
        params: { orderNumber: data.orderNumber, email: data.email },
      });
      setOrder(res.order);
    } catch {
      setError('Order not found. Please check your order number and email address.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO {...pageSEO.trackOrder} />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h1 className="font-playfair text-4xl text-dark mb-2">Track Your Order</h1>
          <p className="font-cormorant text-lg text-primary tracking-widest uppercase">
            Enter your details below
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="card-luxury p-8 space-y-4 mb-8">
          <input
            {...register('orderNumber', { required: true })}
            placeholder="Order Number (e.g. BBP-12345)"
            className="input-luxury"
          />
          <input
            {...register('email', { required: true })}
            type="email"
            placeholder="Email used at checkout"
            className="input-luxury"
          />
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
            {loading ? 'Searching...' : 'Track Order'}
          </button>
        </form>

        {error && (
          <p className="text-center text-accent font-cormorant text-lg mb-8">{error}</p>
        )}

        {order && (
          <div className="card-luxury p-8 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-dark/60">Order Number</p>
                <p className="font-playfair text-xl">{order.orderNumber}</p>
              </div>
              <span className="bg-gold/10 text-gold text-xs tracking-widest uppercase px-3 py-1">
                {statusLabels[order.status] || order.status}
              </span>
            </div>
            <div>
              <p className="text-sm text-dark/60">Order Date</p>
              <p className="font-cormorant text-lg">
                {new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}
              </p>
            </div>
            {order.trackingNumber && (
              <div>
                <p className="text-sm text-dark/60">Tracking Number</p>
                {order.trackingUrl ? (
                  <a href={order.trackingUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-gold underline">
                    {order.trackingNumber}
                  </a>
                ) : (
                  <p className="font-cormorant text-lg">{order.trackingNumber}</p>
                )}
              </div>
            )}
            <div>
              <p className="text-sm text-dark/60 mb-2">Items</p>
              <ul className="space-y-1 text-sm">
                {(order.items || []).map((item, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{item.title} × {item.quantity}</span>
                    <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <p className="text-center text-dark/60 mt-8 font-cormorant text-base">
          You will also receive tracking information via email once your order has been shipped.
          Processing time is 1–3 business days before dispatch.
        </p>
      </div>
      <ShippingInfo showLink={false} compact />
    </>
  );
};

export const Wishlist = () => (
  <PolicyPage seo={{ title: 'Wishlist', url: '/wishlist' }} title="Wishlist">
    <p>Sign in to save your favorite boho clothing and home decor items to your wishlist. Your saved items will be waiting whenever you&apos;re ready to shop.</p>
  </PolicyPage>
);

export const ForgotPassword = () => (
  <PolicyPage seo={{ title: 'Forgot Password', url: '/forgot-password' }} title="Forgot Password">
    <p>Enter your email address and we&apos;ll send you a link to reset your password.</p>
  </PolicyPage>
);
