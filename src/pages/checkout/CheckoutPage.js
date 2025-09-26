import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Typography, Grid, TextField, RadioGroup, FormControlLabel, Radio, Button, Card, CardContent, Divider } from '@mui/material';
import { createOrder } from '../../services/orders';
import { clearCart } from '../../store/slices/cartSlice';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const { items, total } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const [address, setAddress] = useState({
    fullName: '',
    line1: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [placing, setPlacing] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const placeOrder = async () => {
    setPlacing(true);
    try {
      // In a real app, include address and payment details. Backend expects only items for now.
      const data = await createOrder(items);
      dispatch(clearCart());
      const orderId = data.order?._id || data.order?.id;
      navigate(`/order/success/${orderId}`, { state: { order: data.order, address, paymentMethod, customer: user } });
    } catch (e) {
      console.error(e);
      alert('Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={8}>
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Shipping Address</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField label="Full Name" fullWidth value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Address Line" fullWidth value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField label="City" fullWidth value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField label="State" fullWidth value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField label="Postal Code" fullWidth value={address.postalCode} onChange={(e) => setAddress({ ...address, postalCode: e.target.value })} />
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Payment Method</Typography>
            <RadioGroup row value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              <FormControlLabel value="cod" control={<Radio />} label="Cash on Delivery" />
              <FormControlLabel value="card" control={<Radio />} label="Card (demo)" />
            </RadioGroup>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Order Summary</Typography>
            <Divider sx={{ my: 2 }} />
            {items.map((item) => (
              <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">{item.name} x {item.quantity}</Typography>
                <Typography variant="body2">₹{(item.price * item.quantity).toFixed(2)}</Typography>
              </Box>
            ))}
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="subtitle1">Total</Typography>
              <Typography variant="subtitle1">₹{total.toFixed(2)}</Typography>
            </Box>
            <Button fullWidth variant="contained" sx={{ mt: 3 }} disabled={placing || items.length === 0} onClick={placeOrder}>
              {placing ? 'Placing Order...' : 'Place Order'}
            </Button>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default CheckoutPage;
