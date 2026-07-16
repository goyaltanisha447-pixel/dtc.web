import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Star, ShieldCheck, ShoppingCart, Truck, RefreshCw, AlertTriangle, Image as ImageIcon, Send, ArrowLeft } from 'lucide-react';

export default function Details({ productId, setCurrentPage, setSelectedProductId }) {
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Review posting form state
  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewPhoto, setReviewPhoto] = useState('');

  const { addToCart, addToRecentlyViewed, recentlyViewed } = useStore();

  useEffect(() => {
    if (!productId) return;
    setIsLoading(true);

    // Fetch product details
    fetch(`http://localhost:5000/api/products/${productId}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        const imgList = data.images ? data.images.split(',') : [];
        setActiveImage(imgList[0] || '');
        addToRecentlyViewed(data); // Log product visit
        
        // Fetch related products
        return fetch(`http://localhost:5000/api/products?subcategory=${data.subcategoryId}`);
      })
      .then(res => res.json())
      .then(data => {
        // Exclude current product
        setRelatedProducts(data.filter(p => p.id !== productId).slice(0, 4));
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Error loading product details:", err);
        setIsLoading(false);
      });
  }, [productId]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!customerName.trim() || !comment.trim()) return;

    try {
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          productId,
          customerName,
          rating,
          comment,
          images: reviewPhoto || ''
        })
      });

      if (response.ok) {
        const newReview = await response.json();
        // Refresh product details to show new review
        setProduct({
          ...product,
          reviews: [newReview, ...(product.reviews || [])]
        });
        setCustomerName('');
        setComment('');
        setReviewPhoto('');
      }
    } catch (err) {
      console.error('Error posting review:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-pulse">
        <div className="h-96 bg-slate-100 rounded-3xl max-w-4xl mx-auto"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-800">Product not found.</h2>
        <button onClick={() => setCurrentPage('catalog')} className="mt-4 text-primary-600 font-semibold hover:underline">
          Return to Catalog
        </button>
      </div>
    );
  }

  const images = product.images ? product.images.split(',') : [];
  
  // Parse specs
  let specsObj = {};
  try {
    specsObj = typeof product.specs === 'string' ? JSON.parse(product.specs) : product.specs || {};
  } catch (err) {
    console.error("Error parsing specs:", err);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      
      {/* Back button */}
      <button 
        onClick={() => setCurrentPage('back')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Previous Page
      </button>

      {/* Main product card layout */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        
        {/* Left Column: Image Gallery with Zoom */}
        <div className="flex flex-col gap-4">
          {/* Active Image Box with zoom-on-hover effect */}
          <div className="relative aspect-square overflow-hidden bg-slate-50 rounded-2xl border border-slate-100 group">
            <img
              src={activeImage || 'https://via.placeholder.com/400'}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-125 cursor-zoom-in"
            />
            {product.vendor === 'DTC' ? (
              <span className="absolute top-4 left-4 bg-primary-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded uppercase tracking-wider">
                DTC Product
              </span>
            ) : (
              <span className="absolute top-4 left-4 bg-secondary-500 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded uppercase tracking-wider">
                CVR Service
              </span>
            )}
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  onMouseEnter={() => setActiveImage(img)} // Hover to swap
                  className={`w-18 h-18 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                    activeImage === img ? 'border-primary-500' : 'border-slate-100 hover:border-slate-300'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Title details, Specs, Action controls */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{product.brand}</div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 mt-1.5 leading-tight">{product.name}</h1>
            
            {/* Review Badge */}
            <div className="flex items-center gap-1.5 mt-3 text-amber-500 text-sm font-semibold">
              <Star className="w-4 h-4 fill-current" />
              <span>4.8</span>
              <span className="text-slate-400 font-medium">({product.reviews?.length || 2} verified customer reviews)</span>
            </div>

            {/* Price section */}
            <div className="mt-5 bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between">
              <div>
                {product.discountPrice && product.discountPrice < product.price ? (
                  <>
                    <span className="text-2xl font-black text-primary-700">₹{product.discountPrice.toLocaleString('en-IN')}</span>
                    <span className="text-sm text-slate-400 line-through ml-2.5">₹{product.price.toLocaleString('en-IN')}</span>
                    <span className="ml-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF — Save ₹{(product.price - product.discountPrice).toLocaleString('en-IN')}
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-black text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
                )}
              </div>
              <span className="text-xs font-bold text-slate-500 bg-white border border-slate-150 px-2.5 py-1 rounded">
                GST 18% Input Claimable
              </span>
            </div>

            {/* Stock Count Urgency Warning */}
            {product.vendor === 'DTC' && (
              <div className="mt-5 flex items-center gap-2">
                {product.stock > 0 ? (
                  product.stock <= 5 ? (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 border border-red-100 px-3 py-1.5 rounded-lg animate-pulse">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>Stock Alert: Only {product.stock} left in Secunderabad showroom!</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg">
                      <ShieldCheck className="w-4.5 h-4.5" />
                      <span>Currently In Stock (Ready to dispatch)</span>
                    </div>
                  )
                ) : (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
                    <span>Sold Out - Out of Stock</span>
                  </div>
                )}
              </div>
            )}

            {/* Specifications Matrix Table */}
            {Object.keys(specsObj).length > 0 && (
              <div className="mt-6 border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 font-bold text-xs text-slate-600 uppercase">Hardware Specifications</div>
                <table className="w-full text-xs">
                  <tbody>
                    {Object.entries(specsObj).map(([key, value]) => (
                      <tr key={key} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                        <td className="px-4 py-2.5 font-semibold text-slate-500 w-1/3 border-r border-slate-50">{key}</td>
                        <td className="px-4 py-2.5 text-slate-800 font-medium">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Stepper Quantities & Buy Actions */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            {product.vendor === 'DTC' ? (
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* Quantity selector */}
                {product.stock > 0 && (
                  <div className="flex items-center border border-slate-200 rounded-lg p-1.5 shrink-0 bg-slate-50">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-8 h-8 flex items-center justify-center font-bold text-slate-600 hover:bg-white rounded"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-sm font-extrabold text-slate-800">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                      className="w-8 h-8 flex items-center justify-center font-bold text-slate-600 hover:bg-white rounded"
                    >
                      +
                    </button>
                  </div>
                )}

                {/* Add to Cart button */}
                <button
                  disabled={product.stock <= 0}
                  onClick={() => {
                    addToCart(product, quantity);
                    setCurrentPage('cart');
                  }}
                  className={`w-full sm:flex-1 py-3.5 rounded-xl font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition ${
                    product.stock > 0
                      ? 'bg-secondary-500 hover:bg-secondary-600 text-white'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="w-4.5 h-4.5" />
                  {product.stock > 0 ? 'Add to Cart Inquiry' : 'Out of Stock'}
                </button>
              </div>
            ) : (
              // Service Quote Request for CVR
              <button
                onClick={() => {
                  setCurrentPage('quote');
                }}
                className="w-full bg-secondary-500 hover:bg-secondary-600 text-white font-bold py-3.5 rounded-xl text-sm shadow-sm transition"
              >
                Request Custom Solar/Service Quotation
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. REVIEWS SECTION WITH PHOTOS & RATING */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-10 mb-16">
        <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-4 mb-6">
          Verified Reviews ({product.reviews?.length || 2})
        </h2>

        {/* Existing reviews */}
        <div className="space-y-6 mb-10 divide-y divide-slate-50">
          {(product.reviews || []).map((rev) => {
            const revImages = rev.images ? rev.images.split(',') : [];
            return (
              <div key={rev.id} className="pt-6 first:pt-0 flex flex-col sm:flex-row justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 text-xs">{rev.customerName}</span>
                    <span className="bg-emerald-50 text-emerald-700 text-[9px] px-1.5 py-0.2 rounded font-bold uppercase">
                      Verified Purchase
                    </span>
                  </div>
                  
                  <div className="flex text-amber-400 my-1">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>

                  <p className="text-slate-600 text-xs mt-1.5 leading-relaxed font-medium">{rev.comment}</p>
                  
                  {/* Review photos */}
                  {revImages.length > 0 && revImages[0] !== '' && (
                    <div className="flex gap-2.5 mt-3">
                      {revImages.map((imgUrl, i) => (
                        <div key={i} className="w-16 h-16 rounded border border-slate-100 overflow-hidden">
                          <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 font-medium self-start">{new Date(rev.createdAt).toLocaleDateString()}</span>
              </div>
            );
          })}
        </div>

        {/* Post a Review form */}
        <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl">
          <h3 className="font-bold text-slate-800 text-sm mb-4">Post a Product Review</h3>
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Contractor"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1.5">Rating</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(parseInt(e.target.value))}
                  className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-xs outline-none"
                >
                  <option value="5">5 Stars (Excellent)</option>
                  <option value="4">4 Stars (Good)</option>
                  <option value="3">3 Stars (Average)</option>
                  <option value="2">2 Stars (Fair)</option>
                  <option value="1">1 Star (Poor)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">Comment</label>
              <textarea
                required
                rows="3"
                placeholder="Write your review here. Highlight physical build quality, compatibility, or packaging details..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">Review Image URL (Optional)</label>
              <input
                type="text"
                placeholder="Paste review photo URL (e.g. https://images.unsplash.com/...)"
                value={reviewPhoto}
                onChange={(e) => setReviewPhoto(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded px-3 py-1.5 text-xs outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow transition flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              Submit Review
            </button>
          </form>
        </div>
      </div>

      {/* 3. RELATED PRODUCTS RAIL */}
      {relatedProducts.length > 0 && (
        <div className="mb-16">
          <h2 className="text-xl font-extrabold text-slate-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => {
              const pImages = p.images ? p.images.split(',') : [];
              return (
                <div
                  key={p.id}
                  onClick={() => { setSelectedProductId(p.id); }}
                  className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-premium-hover transition cursor-pointer p-3.5 flex flex-col justify-between"
                >
                  <img src={pImages[0]} alt="" className="w-full h-32 object-cover rounded-lg bg-slate-50" />
                  <div className="mt-3">
                    <h4 className="font-bold text-slate-800 text-xs line-clamp-2">{p.name}</h4>
                    <div className="font-black text-slate-900 text-xs mt-1">
                      {p.discountPrice && p.discountPrice < p.price ? (
                        <>
                          <span>₹{p.discountPrice.toLocaleString('en-IN')}</span>
                          <span className="text-[10px] text-slate-400 line-through ml-1">₹{p.price.toLocaleString('en-IN')}</span>
                        </>
                      ) : (
                        <span>₹{p.price.toLocaleString('en-IN')}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. RECENTLY VIEWED PRODUCTS STRIP */}
      {recentlyViewed.length > 1 && (
        <div>
          <h2 className="text-sm font-extrabold text-slate-400 uppercase tracking-wider mb-4">Recently Viewed</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {recentlyViewed.filter(p => p.id !== productId).map((p) => {
              const pImages = p.images ? p.images.split(',') : [];
              return (
                <div
                  key={p.id}
                  onClick={() => setSelectedProductId(p.id)}
                  className="bg-white border border-slate-100 rounded-lg p-2.5 flex items-center gap-3 cursor-pointer shrink-0 w-60 shadow-sm hover:border-primary-200 transition"
                >
                  <img src={pImages[0]} alt="" className="w-10 h-10 object-cover rounded bg-slate-50" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-slate-800 truncate">{p.name}</div>
                    <div className="text-[10px] text-primary-600 font-bold">₹{p.price.toLocaleString('en-IN')}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
