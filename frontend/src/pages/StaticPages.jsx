import SEO from '../components/common/SEO';

const PolicyPage = ({ title, children }) => (
  <>
    <SEO title={title} />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-playfair text-4xl text-dark mb-8 text-center">{title}</h1>
      <div className="font-cormorant text-lg text-dark/80 leading-relaxed space-y-4">
        {children}
      </div>
    </div>
  </>
);

export const ShippingPolicy = () => (
  <PolicyPage title="Shipping Policy">
    <p>We offer worldwide shipping on all orders. Standard shipping within India takes 5-7 business days. Express shipping is available for an additional fee.</p>
    <p>Free shipping on orders above ₹2,999. Processing time is 1-3 business days before dispatch.</p>
    <p>International orders may be subject to customs duties and taxes, which are the responsibility of the recipient.</p>
  </PolicyPage>
);

export const ReturnPolicy = () => (
  <PolicyPage title="Return Policy">
    <p>We accept returns within 14 days of delivery for unused items in original packaging with tags attached.</p>
    <p>To initiate a return, please contact us at hello@bohoblockprinted.com with your order number.</p>
    <p>Refunds are processed within 7-10 business days after we receive the returned item.</p>
  </PolicyPage>
);

export const PrivacyPolicy = () => (
  <PolicyPage title="Privacy Policy">
    <p>We respect your privacy and are committed to protecting your personal data. Information collected is used solely for order processing, communication, and improving your shopping experience.</p>
    <p>We do not sell or share your personal information with third parties except as necessary to fulfill your order (shipping carriers, payment processors).</p>
    <p>You may request deletion of your data at any time by contacting us.</p>
  </PolicyPage>
);

export const Wholesale = () => (
  <PolicyPage title="Wholesale Inquiry">
    <p>Interested in carrying BohoBlockPrinted in your boutique or store? We offer wholesale pricing for qualified retailers.</p>
    <p>Please email us at wholesale@bohoblockprinted.com with details about your business, location, and the products you&apos;re interested in.</p>
    <p>Minimum order quantities apply. We look forward to partnering with you!</p>
  </PolicyPage>
);

export const TrackOrder = () => (
  <PolicyPage title="Track Your Order">
    <p>Enter your order number and email on our track order page to see the latest status of your shipment.</p>
    <p>You will also receive tracking information via email once your order has been shipped.</p>
  </PolicyPage>
);

export const Wishlist = () => (
  <PolicyPage title="Wishlist">
    <p>Sign in to save your favorite items to your wishlist. Your saved items will be waiting whenever you&apos;re ready to shop.</p>
  </PolicyPage>
);

export const Dashboard = () => (
  <PolicyPage title="My Account">
    <p>Manage your profile, addresses, orders, wishlist, and notifications from your account dashboard.</p>
  </PolicyPage>
);

export const Checkout = () => (
  <PolicyPage title="Checkout">
    <p>Complete your purchase with Razorpay, Stripe, or Cash on Delivery. Sign in to proceed with checkout.</p>
  </PolicyPage>
);

export const ForgotPassword = () => (
  <PolicyPage title="Forgot Password">
    <p>Enter your email address and we&apos;ll send you a link to reset your password.</p>
  </PolicyPage>
);
