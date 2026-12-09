import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch } from '../hooks/storeHooks';
import { addItem } from '../store/slices/cartSlice';
import ProductCard from '../components/common/ProductCard';
import api from '../services/api';
import SectionTitle from '../components/common/SectionTitle';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { Product } from '../types';
import { getProductImage } from '../utils/productImage';

/**
 * Restyled to the "Cartix quick-commerce" system — see HomePage.tsx design
 * notes for the palette. All state, handlers, and data flow are unchanged —
 * only markup/classes.
 */

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const dispatch = useAppDispatch();

  useDocumentTitle(product?.title || 'Product');

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
        const categorySlug = response.data.category?.slug || response.data.category;
        try {
          const relatedResponse = await api.get(`/products?category=${categorySlug}&limit=4`);
          setRelated(relatedResponse.data.products.filter((item: Product) => item._id !== id));
        } catch {
          const dummy = (await import('../data/dummyProducts')).default.products as any;
          setRelated((dummy as any).filter((p: any) => (typeof p.category === 'string' ? p.category : p.category?.slug) === categorySlug && p._id !== id).slice(0, 4));
        }
      } catch {
        const dummy = (await import('../data/dummyProducts')).default.products as any;
        const found = (dummy as any).find((p: any) => p._id === id);
        if (found) {
          setProduct(found as any);
          setRelated((dummy as any).filter((p: any) => (typeof p.category === 'string' ? p.category : p.category?.slug) === (typeof found.category === 'string' ? found.category : found.category?.slug) && p._id !== id).slice(0, 4));
        }
      }
    };
    fetchProduct();
  }, [id]);

  const price = useMemo(() => {
    if (!product) return 0;
    return product.price - product.price * (product.discount / 100);
  }, [product]);

  const gallery = useMemo(() => {
    if (!product) return [];
    return product.images?.length ? product.images : [getProductImage(product)];
  }, [product]);

  if (!product) {
    return (
      <div className="rounded-2xl border border-black/5 bg-white p-10 text-center text-[#1F1F1F]/60 shadow-sm">
        Loading product details...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl bg-[#F1F3F6] p-3">
                <img src={gallery[selectedImage] || getProductImage(product)} alt={product.title} className="h-[320px] w-full rounded-xl object-cover lg:h-[420px]" loading="lazy" />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {gallery.slice(0, 4).map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    className={`overflow-hidden rounded-xl border-2 ${selectedImage === index ? 'border-[#54B226]' : 'border-black/10'}`}
                  >
                    <img src={image} alt={`${product.title} view ${index + 1}`} className="h-20 w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-black/5 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F8CB45] px-3 py-1 text-xs font-bold text-[#1F1F1F]">{product.brand}</span>
                  {product.badges?.length > 0 && product.badges.map((badge) => (
                    <span key={badge} className="rounded-full bg-[#F1F3F6] px-3 py-1 text-xs font-semibold text-[#1F1F1F]/70">{badge}</span>
                  ))}
                </div>
                <h1 className="mt-4 text-2xl font-extrabold text-[#1F1F1F] sm:text-3xl">{product.title}</h1>
                <p className="mt-3 text-sm leading-6 text-[#1F1F1F]/60">{product.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F1F3F6] px-3 py-1 text-sm font-semibold text-[#1F1F1F]">★ {product.rating.toFixed(1)}</span>
                  <span className="text-sm text-[#1F1F1F]/50">{product.reviewsCount} reviews</span>
                  <span className="rounded-full bg-[#54B226]/10 px-3 py-1 text-sm font-bold text-[#3d8318]">In stock • {product.stock}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-black/5 p-5">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-[#1F1F1F]/50">Price</div>
                    <div className="mt-2 flex items-center gap-3">
                      <p className="text-3xl font-extrabold text-[#1F1F1F]">${price.toFixed(2)}</p>
                      {product.discount > 0 && <p className="text-sm text-[#1F1F1F]/40 line-through">${product.price.toFixed(2)}</p>}
                    </div>
                  </div>
                  {product.discount > 0 && (
                    <div className="rounded-full bg-[#F8CB45] px-3 py-1 text-sm font-bold text-[#1F1F1F]">{product.discount}% off</div>
                  )}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <button type="button" className="rounded-xl bg-[#F1F3F6] px-4 py-3 text-sm font-bold text-[#1F1F1F]" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span className="min-w-[3rem] text-center text-lg font-bold text-[#1F1F1F]">{quantity}</span>
                  <button type="button" className="rounded-xl bg-[#F1F3F6] px-4 py-3 text-sm font-bold text-[#1F1F1F]" onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>

                <button
                  onClick={() => dispatch(addItem({ _id: product._id, product, quantity }))}
                  className="mt-6 w-full rounded-xl bg-[#54B226] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#489a20]"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-2xl border border-black/5 bg-[#F1F3F6] p-6">
              <SectionTitle title="About this product" description="Everything you need to know before you buy." />
              <div className="space-y-3 text-sm leading-6 text-[#1F1F1F]/60">
                <p>{product.description}</p>
                <p>Trusted quality, simple packaging, and consistent freshness make this a dependable daily essential for modern households.</p>
              </div>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-6">
              <SectionTitle title="Specifications" />
              <div className="grid gap-3 md:grid-cols-2">
                {Object.entries(product.specs || {}).map(([key, value]) => (
                  <div key={key} className="rounded-xl bg-[#F1F3F6] p-3">
                    <div className="text-xs uppercase tracking-wide text-[#1F1F1F]/50">{key}</div>
                    <div className="mt-1 text-sm font-bold text-[#1F1F1F]">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#1F1F1F]">Why buy from Cartix</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#1F1F1F]/60">
              <li>• Same-day delivery on everyday essentials</li>
              <li>• Easy replacement support if anything feels off</li>
              <li>• Transparent pricing and honest stock updates</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-[#1F1F1F] p-6 text-white shadow-sm">
            <h2 className="text-lg font-extrabold text-[#F8CB45]">You may also like</h2>
            <div className="mt-5 space-y-4">
              {related.slice(0, 3).map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProductPage;