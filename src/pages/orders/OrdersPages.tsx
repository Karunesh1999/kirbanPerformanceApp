import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Download, Package, Truck } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { MainLayout } from '../../components/layout/MainLayout';
import { useAuthStore } from '../../store/useAuthStore';
import { EmptyState } from '../../components/common/StateViews';

export const OrdersListPage: React.FC = () => {
  const orders = useAuthStore((s) => s.orders);

  return (
    <MainLayout title="Order History" showBack>
      <div className="space-y-3 px-3.5 pt-3">
        <p className="rounded-xl bg-white border border-[#E7E7E7] p-3 text-xs text-[#707070]">
          Showing demonstration & locally saved order records. Live order history requires backend integration.
        </p>

        {orders.length === 0 ? (
          <EmptyState
            icon={<Package className="h-6 w-6" />}
            title="No Orders Yet"
            description="Orders saved through checkout will appear here."
          />
        ) : (
          orders.map((ord) => (
            <Link
              key={ord.id}
              to={`/orders/${ord.id}`}
              className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white p-4"
            >
              <div>
                <p className="text-sm font-bold text-[#202124]">
                  {ord.orderNumber}
                </p>
                <p className="mt-0.5 text-xs text-[#707070]">
                  {ord.date} • {ord.items.length} item(s) • ${ord.total.toFixed(2)}
                </p>
                <span className="mt-1.5 inline-block rounded-md bg-[#F8F8F8] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#707070]">
                  {ord.status.replace('_', ' ')}
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-[#C9232D]" />
            </Link>
          ))
        )}
      </div>
    </MainLayout>
  );
};

export const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const orders = useAuthStore((s) => s.orders);
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <MainLayout title="Order Details" showBack>
        <div className="p-4">
          <EmptyState
            title="Order Not Found"
            description="Could not locate this order record."
          />
        </div>
      </MainLayout>
    );
  }

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(18);
    doc.setTextColor(201, 35, 45);
    doc.text('Kirban Performance Products', 14, y);
    y += 8;

    doc.setFontSize(11);
    doc.setTextColor(32, 33, 36);
    doc.text(`Order Receipt: ${order.orderNumber}`, 14, y);
    y += 6;

    doc.setFontSize(10);
    doc.setTextColor(112, 112, 112);
    doc.text(`Date: ${order.date}`, 14, y);
    y += 5;
    doc.text(`Status: ${order.status.replace('_', ' ').toUpperCase()}`, 14, y);
    y += 5;
    doc.text(`Shipping: ${order.shippingMethod}`, 14, y);
    y += 10;

    doc.setFontSize(12);
    doc.setTextColor(32, 33, 36);
    doc.text('Items', 14, y);
    y += 6;

    doc.setFontSize(10);
    order.items.forEach((item) => {
      const partLabel = item.partNumber ? ` (#${item.partNumber})` : '';
      const lineText = `${item.name}${partLabel} x${item.quantity}`;
      const priceText = `$${(item.price * item.quantity).toFixed(2)}`;
      doc.setTextColor(32, 33, 36);
      doc.text(lineText.slice(0, 65), 14, y);
      doc.text(priceText, 195, y, { align: 'right' });
      y += 6;
    });

    y += 4;
    doc.setDrawColor(231, 231, 231);
    doc.line(14, y, 195, y);
    y += 7;

    doc.setFontSize(12);
    doc.setTextColor(32, 33, 36);
    doc.text('Total', 14, y);
    doc.text(`$${order.total.toFixed(2)}`, 195, y, { align: 'right' });
    y += 12;

    doc.setFontSize(11);
    doc.text('Shipping Address', 14, y);
    y += 6;
    doc.setFontSize(10);
    doc.setTextColor(112, 112, 112);
    doc.text(order.shippingAddress.fullName, 14, y);
    y += 5;
    doc.text(order.shippingAddress.street, 14, y);
    y += 5;
    doc.text(
      `${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zip}`,
      14,
      y
    );

    doc.save(`${order.orderNumber}.pdf`);
  };

  return (
    <MainLayout title={order.orderNumber} showBack>
      <div className="space-y-4 px-3.5 pt-3 pb-6">
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
          <div className="flex items-center gap-2 text-[#C9232D]">
            <Truck className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Order Status: {order.status.replace('_', ' ')}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[#707070]">
            Placed: {order.date} • {order.shippingMethod}
          </p>
          {order.notes && (
            <p className="mt-2 rounded-xl bg-[#F8F8F8] p-2.5 text-xs text-[#707070]">
              {order.notes}
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-2.5">
          <h2 className="text-sm font-bold text-[#202124]">Items</h2>
          <div className="divide-y divide-[#E7E7E7]">
            {order.items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between py-2 text-xs"
              >
                <div>
                  <p className="font-semibold text-[#202124]">{item.name}</p>
                  <p className="text-[#707070]">
                    Qty: {item.quantity} {item.partNumber ? `• #${item.partNumber}` : ''}
                  </p>
                </div>
                <span className="font-bold tabular-nums">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between border-t border-[#E7E7E7] pt-2 text-sm font-extrabold text-[#202124]">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 text-xs">
          <h2 className="font-bold text-[#202124]">Shipping Address</h2>
          <p className="mt-1 text-[#707070]">
            {order.shippingAddress.fullName}
            <br />
            {order.shippingAddress.street}
            <br />
            {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
            {order.shippingAddress.zip}
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadPdf}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#C9232D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#a81c24]"
        >
          <Download className="h-4 w-4" />
          Download Order PDF
        </button>
      </div>
    </MainLayout>
  );
};
