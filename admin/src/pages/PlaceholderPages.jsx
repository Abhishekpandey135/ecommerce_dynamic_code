const PlaceholderPage = ({ title }) => (
  <div className="bg-white rounded-lg shadow p-8 text-center">
    <h1 className="font-playfair text-2xl mb-2">{title}</h1>
    <p className="text-gray-500">Manage {title.toLowerCase()} from this section.</p>
  </div>
);

export const Customers = () => <PlaceholderPage title="Customers" />;
export const Coupons = () => <PlaceholderPage title="Coupons" />;
export const Reviews = () => <PlaceholderPage title="Reviews" />;
export const Settings = () => <PlaceholderPage title="Settings" />;
