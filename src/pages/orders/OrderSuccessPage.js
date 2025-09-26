import React, { useRef, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Box, Typography, Card, CardContent, Button, Divider } from '@mui/material';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const OrderSuccessPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { orderId } = useParams();
  const invoiceRef = useRef();

  useEffect(() => {
    if (!state?.order) {
      // If we don't have order details in state, go to dashboard
      navigate('/dashboard');
    }
  }, [state, navigate]);

  const order = state?.order;
  const address = state?.address;
  const paymentMethod = state?.paymentMethod;
  const customer = state?.customer;

  const downloadInvoice = async () => {
    if (!invoiceRef.current) return;
    const canvas = await html2canvas(invoiceRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 297;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    if (imgHeight > pageHeight) {
      let heightLeft = imgHeight - pageHeight;
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
    }

    pdf.save(`invoice-${orderId}.pdf`);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Thank you! Your order has been placed.
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Order ID: {orderId}
      </Typography>

      <Card ref={invoiceRef} sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Invoice
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Box>
              <Typography variant="subtitle1">Billed To</Typography>
              <Typography variant="body2">{customer?.username} ({customer?.email})</Typography>
              {address && (
                <Typography variant="body2">
                  {address.fullName}, {address.line1}, {address.city}, {address.state} {address.postalCode}, {address.country}
                </Typography>
              )}
            </Box>
            <Box>
              <Typography variant="subtitle1">Payment</Typography>
              <Typography variant="body2">{paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card (demo)'}</Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {order?.items?.map((it) => (
            <Box key={it.productId} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">{it.productId?.name || String(it.productId)} x {it.quantity}</Typography>
              <Typography variant="body2">₹{(it.priceApplied * it.quantity).toFixed(2)}</Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="subtitle1">Total</Typography>
            <Typography variant="subtitle1">₹{(order?.total || 0).toFixed(2)}</Typography>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
        <Button variant="outlined" onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
        <Button variant="contained" onClick={downloadInvoice}>Download Invoice</Button>
      </Box>
    </Box>
  );
};

export default OrderSuccessPage;
