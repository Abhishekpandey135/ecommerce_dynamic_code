import { useEffect, useState } from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AdminSettings = () => {
  const [tab, setTab] = useState('general');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({});
  const [faqs, setFaqs] = useState([]);
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'general' });

  useEffect(() => {
    Promise.all([
      api.get('/settings/all'),
      api.get('/faqs?all=true'),
    ]).then(([sRes, fRes]) => {
      setSettings(sRes.data.settings || {});
      setFaqs(fRes.data.faqs || []);
    }).finally(() => setLoading(false));
  }, []);

  const handleChange = (section, field, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const handleRootChange = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/settings', settings);
      setSettings(data.settings);
      toast.success('Settings saved');
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  };

  const addFaq = async (e) => {
    e.preventDefault();
    try {
      await api.post('/faqs', faqForm);
      const { data } = await api.get('/faqs?all=true');
      setFaqs(data.faqs);
      setFaqForm({ question: '', answer: '', category: 'general' });
      toast.success('FAQ added');
    } catch {
      toast.error('Failed to add FAQ');
    }
  };

  const deleteFaq = async (id) => {
    if (!confirm('Delete this FAQ?')) return;
    try {
      await api.delete(`/faqs/${id}`);
      setFaqs(faqs.filter((f) => f._id !== id));
      toast.success('FAQ deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  if (loading) return <div className="animate-pulse h-64 bg-gray-200 rounded" />;

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'shipping', label: 'Shipping' },
    { id: 'payment', label: 'Payment' },
    { id: 'social', label: 'Social Media' },
    { id: 'seo', label: 'SEO' },
    { id: 'faqs', label: 'FAQs' },
  ];

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h1 className="font-playfair text-2xl">Settings</h1>
        {tab !== 'faqs' && (
          <button onClick={saveSettings} disabled={saving} className="bg-primary text-white px-5 py-2 rounded text-sm">
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-sm rounded ${tab === t.id ? 'bg-primary text-white' : 'bg-white border hover:border-primary'}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        {tab === 'general' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Site Name</label>
              <input value={settings.siteName || ''} onChange={(e) => handleRootChange('siteName', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Tagline</label>
              <input value={settings.tagline || ''} onChange={(e) => handleRootChange('tagline', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Contact Email</label>
              <input value={settings.contactEmail || ''} onChange={(e) => handleRootChange('contactEmail', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Contact Phone</label>
              <input value={settings.contactPhone || ''} onChange={(e) => handleRootChange('contactPhone', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium">Address</label>
              <textarea value={settings.address || ''} onChange={(e) => handleRootChange('address', e.target.value)}
                rows={2} className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
          </div>
        )}

        {tab === 'shipping' && (
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Free Shipping Threshold (₹)</label>
              <input type="number" value={settings.shipping?.freeShippingThreshold || ''}
                onChange={(e) => handleChange('shipping', 'freeShippingThreshold', Number(e.target.value))}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Standard Shipping Rate (₹)</label>
              <input type="number" value={settings.shipping?.standardRate || ''}
                onChange={(e) => handleChange('shipping', 'standardRate', Number(e.target.value))}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Express Shipping Rate (₹)</label>
              <input type="number" value={settings.shipping?.expressRate || ''}
                onChange={(e) => handleChange('shipping', 'expressRate', Number(e.target.value))}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Processing Time</label>
              <input value={settings.shipping?.processingDays || ''}
                onChange={(e) => handleChange('shipping', 'processingDays', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
          </div>
        )}

        {tab === 'payment' && (
          <div className="space-y-3">
            {['codEnabled', 'razorpayEnabled', 'stripeEnabled'].map((key) => (
              <label key={key} className="flex items-center gap-3 text-sm">
                <input type="checkbox" checked={settings.payment?.[key] !== false}
                  onChange={(e) => handleChange('payment', key, e.target.checked)} />
                {key.replace('Enabled', '').toUpperCase()} Payments Enabled
              </label>
            ))}
          </div>
        )}

        {tab === 'social' && (
          <div className="grid md:grid-cols-2 gap-4">
            {['instagram', 'facebook', 'pinterest', 'youtube', 'twitter'].map((platform) => (
              <div key={platform}>
                <label className="text-sm font-medium capitalize">{platform}</label>
                <input value={settings.socialMedia?.[platform] || ''}
                  onChange={(e) => setSettings((prev) => ({
                    ...prev,
                    socialMedia: { ...prev.socialMedia, [platform]: e.target.value },
                  }))}
                  placeholder={`https://${platform}.com/...`}
                  className="w-full border rounded px-3 py-2 text-sm mt-1" />
              </div>
            ))}
          </div>
        )}

        {tab === 'seo' && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Default Meta Title</label>
              <input value={settings.seo?.defaultTitle || ''}
                onChange={(e) => handleChange('seo', 'defaultTitle', e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Default Meta Description</label>
              <textarea value={settings.seo?.defaultDescription || ''}
                onChange={(e) => handleChange('seo', 'defaultDescription', e.target.value)}
                rows={3} className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Keywords (comma separated)</label>
              <input value={(settings.seo?.defaultKeywords || []).join(', ')}
                onChange={(e) => handleChange('seo', 'defaultKeywords', e.target.value.split(',').map((k) => k.trim()))}
                className="w-full border rounded px-3 py-2 text-sm mt-1" />
            </div>
          </div>
        )}

        {tab === 'faqs' && (
          <div className="space-y-6">
            <form onSubmit={addFaq} className="border rounded p-4 space-y-3 bg-gray-50">
              <h3 className="font-medium flex items-center gap-2"><FiPlus size={16} /> Add FAQ</h3>
              <input required value={faqForm.question} onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                placeholder="Question" className="w-full border rounded px-3 py-2 text-sm" />
              <textarea required value={faqForm.answer} onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                placeholder="Answer" rows={3} className="w-full border rounded px-3 py-2 text-sm" />
              <button type="submit" className="bg-primary text-white px-4 py-2 rounded text-sm">Add FAQ</button>
            </form>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <div key={faq._id} className="border rounded p-4 flex justify-between gap-4">
                  <div>
                    <p className="font-medium">{faq.question}</p>
                    <p className="text-sm text-gray-600 mt-1">{faq.answer}</p>
                  </div>
                  <button onClick={() => deleteFaq(faq._id)} className="text-accent hover:text-red-600 flex-shrink-0">
                    <FiTrash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSettings;
