import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { useAppDispatch } from '../../hooks/storeHooks';
import { addItem } from '../../store/slices/cartSlice';
import { useState } from 'react';

const ProductCard = ({ product }: { product: Product }) => {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const [imageError, setImageError] = useState(false);

  const discountPrice = product.price - product.price * (product.discount / 100);
  const imageSrc = product.images && product.images.length > 0 ? product.images[0] : null;

  const handleAdd = (e: React.MouseEvent) => {
    // prevent Link navigation
    e.stopPropagation();
    e.preventDefault();
    dispatch(
      addItem({
        _id: product._id,
        product: product as any,
        quantity: 1,
      }) as any
    );
    setAdded(true);
    setOpenCart(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div className="relative group rounded-2xl border border-black/5 shadow-sm hover:shadow-md bg-white overflow-hidden transition-all duration-300">
      <Link to={`/shop/${product._id}`} className="block">
        <div className="relative overflow-hidden bg-[#F1F3F6]">
          <div className="aspect-square overflow-hidden bg-[#F1F3F6]">
            {imageError || !imageSrc ? (
              <div className="flex h-full items-center justify-center bg-[#F1F3F6]">
                <div className="text-center">
                  <div className="text-4xl mb-2">📦</div>
                  <p className="text-xs text-[#1F1F1F]/50">{product.title.substring(0, 15)}</p>
                </div>
              </div>
            ) : (
              <img
                src={imageSrc}
                alt={product.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                loading="lazy"
                onError={() => setImageError(true)}
              />
            )}
          </div>

          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute left-3 top-3">
              <span className="rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                -{product.discount}%
              </span>
            </div>
          )}

          {/* Badges */}
          {product.badges.length > 0 && (
            <div className="absolute left-3 top-10">
              {product.badges.slice(0, 2).map((badge) => (
                <span key={badge} className="inline-block rounded-full bg-[#54B226] px-2 py-1 text-xs font-bold text-white shadow-sm mb-1.5 mr-1.5">{badge}</span>
              ))}
            </div>
          )}

          {/* Stock Status */}
          <div className="absolute right-3 top-3">
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold shadow-sm ${
              product.stock > 0
                ? 'bg-[#54B226]/90 text-white'
                : 'bg-red-500/90 text-white'
            }`}>
              {product.stock > 0 ? 'In stock' : 'Out'}
            </span>
          </div>
        </div>

        <div className="p-4">
          {/* Brand */}
          <p className="text-xs font-semibold text-[#1F1F1F]/50 uppercase tracking-wide">{product.brand}</p>

          {/* Title and Rating */}
          <div className="flex items-start justify-between gap-2 mt-1">
            <h3 className="text-sm font-bold text-[#1F1F1F] line-clamp-2 flex-1">{product.title}</h3>
            <div className="text-sm font-bold text-[#946800] whitespace-nowrap">{product.rating.toFixed(1)}★</div>
          </div>

          {/* Description */}
          <p className="mt-1 text-xs text-[#1F1F1F]/50 line-clamp-1">{product.description}</p>

          {/* Reviews Count */}
          <p className="text-xs text-[#1F1F1F]/40 mt-1">({product.reviewsCount} reviews)</p>

          {/* Price and Add Button */}
          <div className="mt-3 flex items-center justify-between gap-3">
            <div>
              <div className="text-lg font-extrabold text-[#1F1F1F]">₹{discountPrice.toFixed(0)}</div>
              {product.discount > 0 && (
                <div className="text-xs text-[#1F1F1F]/40 line-through">₹{product.price.toFixed(0)}</div>
              )}
            </div>
            <button
              onClick={handleAdd}
              disabled={product.stock === 0}
              className={`rounded-full px-3 py-2 text-sm font-bold transition-all ${
                added
                  ? 'bg-[#54B226] text-white'
                  : product.stock === 0
                  ? 'bg-black/10 text-[#1F1F1F]/40 cursor-not-allowed'
                  : 'bg-[#54B226] text-white hover:bg-[#489a20] shadow-sm hover:shadow-md'
              }`}
            >
              {added ? 'Added ✓' : 'Add'}
            </button>
          </div>

          {/* Stock Warning */}
          {product.stock > 0 && product.stock <= 5 && (
            <p className="mt-2 text-xs font-bold text-[#946800]">Only {product.stock} left!</p>
          )}
        </div>
      </Link>

      {added && (
        <div className="absolute right-3 -bottom-6 w-36 transform-gpu rounded-full bg-[#1F1F1F]/95 p-2 text-center text-xs text-white shadow-md z-50">
          Added to cart ✓
        </div>
      )}

      {/* Cart drawer mount point */}
      {openCart && <div data-cart-drawer-open />}
    </div>
  );
};

export default ProductCard;