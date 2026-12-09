import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBox, FaCheckCircle, FaTruck, FaHourglassEnd } from 'react-icons/fa';
import { useAppSelector } from '../hooks/storeHooks';
import api from '../services/api';
import useDocumentTitle from '../hooks/useDocumentTitle';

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

const OrdersPage = () => {
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useDocumentTitle('Orders');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        setIsLoading(true);
        const response = await api.get('/orders');
        setOrders(response.data);
        setError('');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load orders');
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-[#1F1F1F] p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex w-fit rounded-full bg-[#F8CB45] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1F1F1F]">
              Order history
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">Track every delivery with confidence</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Your recent purchases stay neatly organised with status updates, total spent and delivery progress in one place.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
            {orders.length} order{orders.length === 1 ? '' : 's'}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-black/5 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          <p className="font-bold">Error loading orders</p>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/10 bg-white p-12 text-center">
          <FaBox className="mx-auto h-12 w-12 text-[#1F1F1F]/30" />
          <h2 className="mt-5 text-xl font-extrabold text-[#1F1F1F]">No orders yet</h2>
          <p className="mt-3 text-sm leading-6 text-[#1F1F1F]/60">Start shopping to place your first order. Your order history will appear here once you complete a purchase.</p>
          <button onClick={() => navigate('/shop')} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#54B226] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#489a20]">
            Start shopping
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusInfo = getStatusInfo(order.status);
            const StatusIcon = statusInfo.icon;
            const orderDate = new Date(order.createdAt);
            const itemCount = order.orderItems.length;
            return (
              <button
                key={order._id}
                onClick={() => navigate(`/orders/${order._id}`)}
                className="w-full text-left rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:border-[#54B226]/40 hover:bg-[#54B226]/5 sm:p-6"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-extrabold text-[#1F1F1F]">Order #{order._id.slice(-8).toUpperCase()}</h2>
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${statusInfo.color}`}>
                        <StatusIcon className="h-4 w-4" />
                        {statusInfo.label}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#1F1F1F]/50">
                      Placed on {orderDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })} • {itemCount} item{itemCount === 1 ? '' : 's'} • ${order.totalPrice.toFixed(2)}
                    </p>
                    <p className="mt-3 text-sm text-[#1F1F1F]/60">{order.shippingAddress.address}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-[#1F1F1F]">${order.totalPrice.toFixed(2)}</div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/orders/${order._id}`);
                      }}
                      className="mt-3 rounded-full bg-[#54B226] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#489a20]"
                    >
                      View details
                    </button>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;