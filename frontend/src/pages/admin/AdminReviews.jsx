import { useEffect, useState } from 'react';
import { FiCheck, FiX, FiStar } from 'react-icons/fi';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get(`/reviews?status=${filter}`)
      .then(({ data }) => setReviews(data.reviews))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter]);

  const moderate = async (id, action) => {
    try {
      await api.put(`/reviews/${id}/moderate`, { action });
      toast.success(action === 'approve' ? 'Review approved' : 'Review rejected');
      load();
    } catch {
      toast.error('Action failed');
    }
  };

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <h1 className="font-playfair text-2xl">Reviews</h1>
        <div className="flex gap-2">
          {['pending', 'approved', 'rejected', ''].map((f) => (
            <button
              key={f || 'all'}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs rounded capitalize ${filter === f ? 'bg-primary text-white' : 'bg-white border text-gray-600 hover:border-primary'}`}
            >
              {f || 'All'}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="animate-pulse h-64 bg-gray-200 rounded" />
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center text-gray-500">
          No {filter || ''} reviews found
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review._id} className="bg-white rounded-lg shadow p-5">
              <div className="flex flex-wrap justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} size={14} className={i < review.rating ? 'text-gold fill-gold' : 'text-gray-300'} />
                      ))}
                    </div>
                    {review.isApproved && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Approved</span>}
                    {review.isRejected && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">Rejected</span>}
                    {!review.isApproved && !review.isRejected && (
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded">Pending</span>
                    )}
                  </div>
                  {review.title && <p className="font-medium mb-1">{review.title}</p>}
                  <p className="text-sm text-gray-700 mb-2">&ldquo;{review.comment}&rdquo;</p>
                  <div className="text-xs text-gray-500">
                    <span className="font-medium text-gray-700">{review.user?.firstName} {review.user?.lastName}</span>
                    {' · '}{review.user?.email}
                    {' · '}{new Date(review.createdAt).toLocaleDateString()}
                  </div>
                  {review.product && (
                    <p className="text-xs text-primary mt-1">Product: {review.product.title}</p>
                  )}
                </div>
                {!review.isApproved && !review.isRejected && (
                  <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => moderate(review._id, 'approve')}
                      className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white text-xs rounded hover:bg-green-700">
                      <FiCheck size={14} /> Approve
                    </button>
                    <button onClick={() => moderate(review._id, 'reject')}
                      className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white text-xs rounded hover:bg-red-600">
                      <FiX size={14} /> Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminReviews;
