import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import SEO from '../components/common/SEO';
import { pageSEO } from '../utils/seo';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Contact = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    toast.success('Message sent! We\'ll get back to you soon.');
    reset();
  };

  return (
    <>
      <SEO {...pageSEO.contact} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-4xl text-dark mb-2">Get in Touch</h1>
          <p className="font-cormorant text-lg text-primary tracking-widest uppercase">We&apos;d love to hear from you</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            {[
              { icon: FiMail, label: 'Email', value: 'hello@bohoblockprinted.com' },
              { icon: FiPhone, label: 'Phone', value: '+91 98765 43210' },
              { icon: FiMapPin, label: 'Studio', value: 'Jaipur, Rajasthan, India' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <item.icon className="text-gold mt-1" size={20} />
                <div>
                  <p className="text-sm text-dark/60">{item.label}</p>
                  <p className="font-cormorant text-lg">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="card-luxury p-8 space-y-4">
            <input {...register('name', { required: true })} placeholder="Your Name" className="input-luxury" />
            <input {...register('email', { required: true })} type="email" placeholder="Email" className="input-luxury" />
            <input {...register('subject')} placeholder="Subject" className="input-luxury" />
            <textarea {...register('message', { required: true })} rows={5} placeholder="Your Message" className="input-luxury resize-none" />
            <button type="submit" className="btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
