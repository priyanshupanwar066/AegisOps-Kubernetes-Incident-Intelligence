import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaShieldAlt, FaTruck } from 'react-icons/fa';
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks';
import { clearCart, removeItem, updateQuantity } from '../store/slices/cartSlice';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { getProductImage } from '../utils/productImage';

/**
 * Restyled to the "Cartix quick-commerce" system — see HomePage.tsx design
 * notes for the palette. All state, handlers, and data flow are unchanged —
 * only markup/classes.
 */

const CartPage = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  useDocumentTitle('Cart');

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.quantity * (item.product.price - item.product.price * (item.product.discount / 100)), 0), [items]);
  const shipping = items.length > 0 ? (subtotal >= 30 ? 0 : 14.99) : 0;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + shipping + tax).toFixed(2));

  const savings = useMemo(() => items.reduce((sum, item) => sum + item.quantity * (item.product.price * (item.product.discount / 100)), 0), [items]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex w-fit rounded-full bg-[#F8CB45] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1F1F1F]">
              Basket overview
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#1F1F1F] sm:text-3xl">Your cart</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#1F1F1F]/60">
              Review your selections, adjust quantities, and checkout with confidence. Free delivery is available for carts above $30.
            </p>
          </div>
          <div className="rounded-xl border border-[#54B226]/20 bg-[#54B226]/10 px-4 py-3 text-sm text-[#3d8318]">
            <div className="font-bold">{items.length} item{items.length === 1 ? '' : 's'} ready</div>
            <div className="mt-1">Fast delivery • Secure checkout • Trusted returns</div>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-[#F1F3F6] p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
              <FaTruck className="text-[#54B226]" />
            </div>
            <h2 className="mt-5 text-xl font-extrabold text-[#1F1F1F]">Your basket is empty</h2>
            <p className="mt-3 text-sm leading-6 text-[#1F1F1F]/60">Add fresh groceries, daily essentials, and household favourites to get started.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/shop" className="rounded-full bg-[#54B226] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#489a20]">Start shopping</Link>
              <Link to="/deals" className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-bold text-[#1F1F1F] transition hover:border-[#54B226]/40 hover:text-[#3d8318]">Explore deals</Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-4">
              {items.map((item) => {
                const discountedPrice = item.product.price - item.product.price * (item.product.discount / 100);
                const lineTotal = discountedPrice * item.quantity;
                return (
                  <div key={item._id} className="grid gap-4 rounded-2xl border border-black/5 p-4 md:grid-cols-[120px_1fr_auto]">
                    <img src={getProductImage(item.product)} alt={item.product.title} className="h-28 w-full rounded-xl object-cover md:w-28" />
                    <div className="flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-lg font-extrabold text-[#1F1F1F]">{item.product.title}</h2>
                          {item.product.badges?.length > 0 && (
                            <span className="rounded-full bg-[#F8CB45]/30 px-2.5 py-1 text-xs font-bold text-[#946800]">{item.product.badges[0]}</span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-[#1F1F1F]/50">{item.product.brand}</p>
                        <p className="mt-3 text-sm leading-6 text-[#1F1F1F]/60">{item.product.description.slice(0, 90)}{item.product.description.length > 90 ? '…' : ''}</p>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#1F1F1F]/50">
                        <span className="rounded-full bg-[#F1F3F6] px-3 py-1">In stock</span>
                        <span>Delivery today</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-start justify-between gap-4 md:items-end">
                      <div className="flex items-center gap-2 rounded-full border border-black/10 bg-[#F1F3F6] p-1">
                        <button onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity - 1 }))} className="rounded-full px-3 py-1.5 text-lg font-bold text-[#1F1F1F] transition hover:bg-white">−</button>
                        <span className="min-w-[2rem] text-center text-sm font-bold text-[#1F1F1F]">{item.quantity}</span>
                        <button onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }))} className="rounded-full px-3 py-1.5 text-lg font-bold text-[#1F1F1F] transition hover:bg-white">+</button>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-extrabold text-[#1F1F1F]">${lineTotal.toFixed(2)}</p>
                        <p className="text-sm text-[#1F1F1F]/50">${discountedPrice.toFixed(2)} each</p>
                      </div>
                      <button onClick={() => dispatch(removeItem(item._id))} className="text-sm font-bold text-red-600 transition hover:text-red-700">Remove</button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-black/5 bg-[#F1F3F6] p-6">
                <h2 className="text-lg font-extrabold text-[#1F1F1F]">Order summary</h2>
                <div className="mt-5 space-y-3 text-sm text-[#1F1F1F]/60">
                  <div className="flex items-center justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                  <div className="flex items-center justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
                  <div className="flex items-center justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                  <div className="flex items-center justify-between font-extrabold text-[#1F1F1F]"><span>Total</span><span>${total.toFixed(2)}</span></div>
                </div>
                <div className="mt-6 rounded-xl border border-[#54B226]/20 bg-[#54B226]/10 p-4 text-sm text-[#3d8318]">
                  <div className="font-bold">You save ${savings.toFixed(2)} today</div>
                  <div className="mt-1">Free shipping starts at orders above $30.</div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/checkout" className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#54B226] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#489a20]">
                    Proceed to checkout <FaArrowRight />
                  </Link>
                  <button onClick={() => dispatch(clearCart())} className="rounded-full border border-black/10 bg-white px-4 py-3 text-sm font-bold text-[#1F1F1F] transition hover:border-red-300 hover:text-red-600">Clear cart</button>
                </div>
              </div>

              <div className="rounded-2xl border border-black/5 bg-white p-6">
                <h3 className="text-lg font-extrabold text-[#1F1F1F]">Why shoppers love Cartix</h3>
                <div className="mt-4 space-y-3 text-sm text-[#1F1F1F]/60">
                  <div className="flex items-start gap-3 rounded-xl bg-[#F1F3F6] p-3">
                    <FaShieldAlt className="mt-0.5 text-[#54B226]" />
                    <span>Secure payments with fast refund support for eligible orders.</span>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl bg-[#F1F3F6] p-3">
                    <FaTruck className="mt-0.5 text-[#54B226]" />
                    <span>Track every order and enjoy same-day delivery in select areas.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;