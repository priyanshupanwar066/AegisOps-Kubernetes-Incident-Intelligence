import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaBox, FaCheckCircle, FaTruck, FaHourglassEnd, FaDownload } from 'react-icons/fa';
import api from '../services/api';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { downloadInvoice } from '../utils/invoiceGenerator';

/**
 * Restyled to the "Cartix quick-commerce" system — see HomePage.tsx design
 * notes for the palette. All state, handlers, and data flow are unchanged —
 * only markup/classes.
 */

interface OrderItem {
  product: {
    _id: string;
    title: string;
    price: number;
  };
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  orderItems: OrderItem[];
  shippingAddress: { label: string; address: string };
  paymentMethod: string;
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  createdAt: string;
  updatedAt: string;
}

const getStatusInfo = (status: string) => {
  const statusMap: Record<string, { icon: any; color: string; label: string }> = {
    Pending: { icon: FaHourglassEnd, color: 'bg-[#F8CB45]/20 text-[#946800]', label: 'Pending' },
    Processing: { icon: FaBox, color: 'bg-sky-50 text-sky-700', label: 'Processing' },
    Shipped: { icon: FaTruck, color: 'bg-sky-50 text-sky-700', label: 'On the way' },
    Delivered: { icon: FaCheckCircle, color: 'bg-[#54B226]/10 text-[#3d8318]', label: 'Delivered' },
  };
  return statusMap[status] || statusMap.Pending;
};

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useDocumentTitle('Order Details');

  const isOrderCreated = (location.state as { orderCreated?: boolean } | undefined)?.orderCreated;

  useEffect(() => {
    if (!id) return;

    const fetchOrder = async () => {
      try {
        setIsLoading(true);
        const response = await api.get(`/orders/${id}`);
        setOrder(response.data);
        setError('');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load order');
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="h-64 rounded-2xl bg-black/5 animate-pulse" />
        <div className="h-96 rounded-2xl bg-black/5 animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-8">
        <button onClick={() => navigate('/orders')} className="flex items-center gap-2 text-sm font-bold text-[#54B226] hover:text-[#489a20]">
          <FaArrowLeft /> Back to orders
        </button>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-red-700">
          <p className="font-bold">Error loading order</p>
          <p className="mt-2 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="space-y-8">
        <button onClick={() => navigate('/orders')} className="flex items-center gap-2 text-sm font-bold text-[#54B226] hover:text-[#489a20]">
          <FaArrowLeft /> Back to orders
        </button>
        <div className="rounded-2xl border border-black/5 bg-white p-8 text-center">
          <p className="text-[#1F1F1F]/60">Order not found</p>
        </div>
      </div>
    );
  }

  const statusInfo = getStatusInfo(order.status);
  const StatusIcon = statusInfo.icon;
  const orderDate = new Date(order.createdAt);

  return (
    <div className="space-y-8">
      <button onClick={() => navigate('/orders')} className="flex items-center gap-2 text-sm font-bold text-[#54B226] hover:text-[#489a20]">
        <FaArrowLeft /> Back to orders
      </button>

      {isOrderCreated && (
        <div className="rounded-2xl border border-[#54B226]/30 bg-[#54B226]/10 p-6 text-[#3d8318]">
          <p className="font-bold">✓ Order placed successfully!</p>
          <p className="mt-2 text-sm">Your order has been confirmed and you will receive updates via email soon.</p>
        </div>
      )}

      <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex w-fit rounded-full bg-[#F8CB45] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1F1F1F]">
              Order confirmation
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#1F1F1F] sm:text-3xl">#{order._id.slice(-8).toUpperCase()}</h1>
            <p className="mt-2 text-sm text-[#1F1F1F]/60">Placed on {orderDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
          </div>
          <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${statusInfo.color}`}>
            <StatusIcon className="h-5 w-5" />
            {statusInfo.label}
          </span>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#1F1F1F]">Order items</h2>
            <div className="mt-5 space-y-3">
              {order.orderItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between rounded-xl border border-black/5 bg-[#F1F3F6] p-4">
                  <div className="flex-1">
                    <p className="font-bold text-[#1F1F1F]">{item.product.title}</p>
                    <p className="mt-1 text-sm text-[#1F1F1F]/50">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#1F1F1F]">${(item.price * item.quantity).toFixed(2)}</p>
                    <p className="text-sm text-[#1F1F1F]/50">${item.price.toFixed(2)} each</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#1F1F1F]">Delivery address</h2>
            <div className="mt-4 rounded-xl bg-[#F1F3F6] p-4 text-sm text-[#1F1F1F]/80">
              <p className="font-bold text-[#1F1F1F]">{order.shippingAddress.label}</p>
              <p className="mt-2">{order.shippingAddress.address}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#1F1F1F]">Payment method</h2>
            <p className="mt-3 text-sm capitalize text-[#1F1F1F]/60">{order.paymentMethod}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="sticky top-4 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#1F1F1F]">Order summary</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-[#1F1F1F]/60"><span>Subtotal</span><span>${order.itemsPrice.toFixed(2)}</span></div>
              <div className="flex justify-between text-[#1F1F1F]/60"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : `$${order.shippingPrice.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-[#1F1F1F]/60"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
              <div className="border-t border-black/10 pt-3 flex justify-between text-lg font-extrabold text-[#1F1F1F]"><span>Total</span><span>${order.totalPrice.toFixed(2)}</span></div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                onClick={() => {
                  if (order) {
                    const success = downloadInvoice(order);
                    if (success) {
                      console.log('Invoice downloaded successfully');
                    }
                  }
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#54B226]/10 px-4 py-3 text-sm font-bold text-[#3d8318] transition hover:bg-[#54B226]/20 active:scale-95"
              >
                <FaDownload /> Download invoice
              </button>
              <button onClick={() => navigate('/shop')} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#54B226]/30 bg-white px-4 py-3 text-sm font-bold text-[#3d8318] transition hover:border-[#54B226]/60 hover:bg-[#54B226]/5">
                Continue shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;