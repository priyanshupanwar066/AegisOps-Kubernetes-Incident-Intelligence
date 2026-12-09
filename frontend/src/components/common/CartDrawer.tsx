import { useAppSelector } from '../../hooks/storeHooks';
import { useAppDispatch } from '../../hooks/storeHooks';
import { removeItem, updateQuantity } from '../../store/slices/cartSlice';

const CartDrawer = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();

  if (!open) return null;

  const total = items.reduce((acc, it) => acc + it.quantity * (it.product.price - it.product.price * (it.product.discount / 100)), 0);

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/30" onClick={onClose} />
      <aside className="w-96 max-w-full bg-white p-6 shadow-elevated">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-[#1F1F1F]">Your cart</h3>
          <button onClick={onClose} className="text-sm font-semibold text-[#1F1F1F]/50 hover:text-[#1F1F1F]">Close</button>
        </div>
        <div className="mt-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-sm text-[#1F1F1F]/50">Your cart is empty</div>
          ) : (
            items.map((it) => (
              <div key={it._id} className="flex items-center gap-3">
                <img src={it.product.images[0]} className="h-16 w-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <div className="text-sm font-bold text-[#1F1F1F]">{it.product.title}</div>
                  <div className="text-xs text-[#1F1F1F]/50">${(it.product.price - it.product.price * (it.product.discount / 100)).toFixed(2)} x {it.quantity}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-1 rounded-full border border-black/10 bg-[#F1F3F6] px-1">
                    <button onClick={() => dispatch(updateQuantity({ id: it._id, quantity: it.quantity - 1 }))} className="px-2 py-1 font-bold text-[#1F1F1F]">-</button>
                    <span className="px-2 text-sm font-bold text-[#1F1F1F]">{it.quantity}</span>
                    <button onClick={() => dispatch(updateQuantity({ id: it._id, quantity: it.quantity + 1 }))} className="px-2 py-1 font-bold text-[#1F1F1F]">+</button>
                  </div>
                  <button onClick={() => dispatch(removeItem(it._id))} className="text-xs font-semibold text-red-500 hover:text-red-600">Remove</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="mt-6 border-t border-black/10 pt-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-[#1F1F1F]/60">Subtotal</div>
            <div className="text-lg font-extrabold text-[#1F1F1F]">${total.toFixed(2)}</div>
          </div>
          <button className="mt-4 w-full rounded-full bg-[#54B226] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#489a20]">Checkout</button>
        </div>
      </aside>
    </div>
  );
};

export default CartDrawer;