import jsPDF from 'jspdf';
import { jsPDFOptions } from 'jspdf';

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
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const downloadInvoice = (order: Order) => {
  try {
    // Create PDF document
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    } as jsPDFOptions);

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 15;

    // Set colors
    const primaryColor = [34, 197, 94] as [number, number, number]; // Green
    const darkColor = [15, 23, 42] as [number, number, number]; // Slate
    const lightGray = [248, 250, 252] as [number, number, number]; // Light gray

    // Header
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, pageWidth, 35, 'F');

    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('CARTIX', 20, 20);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Professional E-Commerce Platform', 20, 27);

    // Reset text color
    doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
    yPosition = 45;

    // Order Header Info
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Invoice', 20, yPosition);

    yPosition += 8;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');

    // Order details in two columns
    doc.text(`Invoice No: ${order._id.slice(-8).toUpperCase()}`, 20, yPosition);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 120, yPosition);

    yPosition += 6;
    doc.text(`Status: ${order.status}`, 20, yPosition);
    doc.text(`Payment: ${order.paymentMethod}`, 120, yPosition);

    yPosition += 12;

    // Shipping Address Section
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Shipping Address:', 20, yPosition);

    yPosition += 6;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    const addressLines = doc.splitTextToSize(order.shippingAddress.address, 80);
    doc.text(addressLines, 20, yPosition);
    yPosition += addressLines.length * 4 + 6;

    // Items Table Header
    doc.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
    doc.rect(20, yPosition - 2, pageWidth - 40, 8, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('Product', 25, yPosition + 3);
    doc.text('Qty', 115, yPosition + 3);
    doc.text('Unit Price', 135, yPosition + 3);
    doc.text('Amount', 165, yPosition + 3);

    yPosition += 10;

    // Items
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);

    order.orderItems.forEach((item) => {
      const productName = item.product.title.substring(0, 40);
      doc.text(productName, 25, yPosition);
      doc.text(item.quantity.toString(), 115, yPosition, { align: 'center' });
      doc.text(`₹${item.product.price.toFixed(2)}`, 135, yPosition, { align: 'right' });
      doc.text(`₹${item.price.toFixed(2)}`, 165, yPosition, { align: 'right' });
      yPosition += 6;
    });

    // Totals section
    yPosition += 5;
    doc.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
    doc.rect(100, yPosition - 2, pageWidth - 120, 20, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);

    doc.text('Subtotal:', 105, yPosition + 2);
    doc.text(`₹${order.itemsPrice.toFixed(2)}`, pageWidth - 25, yPosition + 2, { align: 'right' });

    yPosition += 6;
    doc.text('Tax (8%):', 105, yPosition);
    doc.text(`₹${order.taxPrice.toFixed(2)}`, pageWidth - 25, yPosition, { align: 'right' });

    yPosition += 6;
    doc.text('Shipping:', 105, yPosition);
    doc.text(`₹${order.shippingPrice.toFixed(2)}`, pageWidth - 25, yPosition, { align: 'right' });

    // Total
    yPosition += 8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text('Total:', 105, yPosition);
    doc.text(`₹${order.totalPrice.toFixed(2)}`, pageWidth - 25, yPosition, { align: 'right' });

    // Footer
    yPosition = pageHeight - 20;
    doc.setTextColor(128, 128, 128);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Thank you for shopping at Cartix!', pageWidth / 2, yPosition, { align: 'center' });
    doc.text('www.cartix.com | support@cartix.com', pageWidth / 2, yPosition + 5, { align: 'center' });

    // Generate filename and download
    const fileName = `Invoice_${order._id.slice(-8)}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);

    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return false;
  }
};
