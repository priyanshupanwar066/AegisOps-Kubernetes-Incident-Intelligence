
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaCheck, FaLock, FaMapMarkerAlt } from 'react-icons/fa';
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks';
import { clearCart } from '../store/slices/cartSlice';
import api from '../services/api';
import useDocumentTitle from '../hooks/useDocumentTitle';

const CheckoutPage = () => {
  const items = useAppSelector((state) => state.cart.items);
  const user = useAppSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
    paymentMethod: 'card',
    shippingMethod: 'standard',
  });

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.quantity * (item.product.price - item.product.price * (item.product.discount / 100)), 0), [items]);
  const shipping = subtotal >= 30 ? 0 : 14.99;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + shipping + tax).toFixed(2));

  useDocumentTitle('Checkout');

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const onSubmit = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (items.length === 0) {
      alert('Your cart is empty');
      return;
    }

    try {
      const orderItems = items.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price - item.product.price * (item.product.discount / 100),
      }));

      const orderData = {
        orderItems,
        shippingAddress: {
          label: 'Delivery address',
          address: `${formData.address}, ${formData.city} ${formData.zipCode}`,
        },
        paymentMethod: formData.paymentMethod,
        itemsPrice: subtotal,
        shippingPrice: shipping,
        taxPrice: tax,
        totalPrice: total,
      };

      const response = await api.post('/orders', orderData);
      dispatch(clearCart());
      navigate(`/orders/${response.data._id}`, { state: { orderCreated: true } });
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to place order');
    }
  };

  if (items.length === 0) {
    return (
      <div className="space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-semibold text-slate-900">Checkout</h1>
        </div>
        <div className="rounded-[2rem] border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
          <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">Add items to your cart before proceeding to checkout.</p>
          <button onClick={() => navigate('/shop')} className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700">
            Continue shopping <FaArrowRight />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Secure checkout</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Complete your order</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">Your payment is secure and encrypted. Review your details and place your order with confidence.</p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <FaLock className="text-emerald-600" />
            <span>SSL Encrypted</span>
          </div>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.35fr_0.65fr]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${step >= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'}`}>1</div>
              <h2 className="text-lg font-semibold text-slate-900">Delivery Details</h2>
            </div>

            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">First name</label>
                  <input {...register('firstName', { required: 'First name is required' })} value={formData.firstName} onChange={(e) => handleInputChange('firstName', e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="Your first name" />
                  {errors.firstName && <p className="mt-1 text-xs text-rose-600">{String(errors.firstName.message)}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Last name</label>
                  <input {...register('lastName', { required: 'Last name is required' })} value={formData.lastName} onChange={(e) => handleInputChange('lastName', e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="Your last name" />
                  {errors.lastName && <p className="mt-1 text-xs text-rose-600">{String(errors.lastName.message)}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Email address</label>
                <input {...register('email', { required: 'Email is required' })} type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="your.email@example.com" />
                {errors.email && <p className="mt-1 text-xs text-rose-600">{String(errors.email.message)}</p>}
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700"><FaMapMarkerAlt className="text-emerald-600" /> Delivery address</label>
                <input {...register('address', { required: 'Address is required' })} value={formData.address} onChange={(e) => handleInputChange('address', e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="Street address or PO box" />
                {errors.address && <p className="mt-1 text-xs text-rose-600">{String(errors.address.message)}</p>}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">City</label>
                  <input {...register('city', { required: 'City is required' })} value={formData.city} onChange={(e) => handleInputChange('city', e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="City" />
                  {errors.city && <p className="mt-1 text-xs text-rose-600">{String(errors.city.message)}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Postal code</label>
                  <input {...register('zipCode', { required: 'Postal code is required' })} value={formData.zipCode} onChange={(e) => handleInputChange('zipCode', e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="Postal code" />
                  {errors.zipCode && <p className="mt-1 text-xs text-rose-600">{String(errors.zipCode.message)}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Phone number</label>
                <input {...register('phone', { required: 'Phone is required' })} value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="+91 XXXXXXXXXX" />
                {errors.phone && <p className="mt-1 text-xs text-rose-600">{String(errors.phone.message)}</p>}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${step >= 2 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'}`}>2</div>
              <h2 className="text-lg font-semibold text-slate-900">Shipping & Payment</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Shipping method</label>
                <div className="mt-3 space-y-2">
                  <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <input type="radio" value="standard" checked={formData.shippingMethod === 'standard'} onChange={(e) => handleInputChange('shippingMethod', e.target.value)} className="h-4 w-4" />
                    <span className="flex-1 text-sm font-medium text-slate-700">Standard delivery • {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                    <span className="text-xs text-slate-500">3-5 business days</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Payment method</label>
                <div className="mt-3 space-y-2">
                  {[
                    { value: 'card', label: 'Credit or Debit Card', info: 'Visa, Mastercard, Amex' },
                    { value: 'upi', label: 'UPI', info: 'Google Pay, PhonePe, PayTM' },
                    { value: 'netbanking', label: 'Net Banking', info: 'Direct bank transfer' },
                  ].map((method) => (
                    <label key={method.value} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <input type="radio" value={method.value} checked={formData.paymentMethod === method.value} onChange={(e) => handleInputChange('paymentMethod', e.target.value)} className="h-4 w-4" />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-slate-700">{method.label}</div>
                        <div className="text-xs text-slate-500">{method.info}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">3</div>
              <h2 className="text-lg font-semibold text-slate-900">Review & Place Order</h2>
            </div>

            <div className="space-y-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              <p>• I agree to the terms and conditions</p>
              <p>• I have reviewed my order details</p>
              <p>• I authorize the payment for this order</p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Processing...' : <>Place order securely <FaCheck /></>}
            </button>
          </div>
        </form>

        <aside className="h-fit space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sticky top-4">
          <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>

          <div className="space-y-3 border-t border-slate-200 pt-4 text-sm">
            <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-slate-600"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between text-slate-600"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="border-t border-slate-200 pt-3 flex justify-between text-lg font-semibold text-slate-900"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-700">{items.length} item{items.length === 1 ? '' : 's'}</h3>
            {items.map((item) => (
              <div key={item._id} className="flex items-center justify-between text-xs text-slate-600">
                <span>{item.product.title}</span>
                <span>x{item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-700">
            <p className="font-semibold">✓ Order is protected</p>
            <p className="mt-1 text-xs">You're covered by our buyer guarantee on all purchases.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
