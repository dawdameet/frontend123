import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Typography, Grid, Card, CardContent, IconButton, TextField, Button } from '@mui/material';
import { Delete } from '@mui/icons-material';
import { removeFromCart, updateQuantity, clearCart } from '../../store/slices/cartSlice';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, total } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/auth/login');
      return;
    }
    navigate('/checkout');
  };

  if (!items.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography variant="h5">Your cart is empty</Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={8}>
        {items.map((item) => (
          <Card key={item.id} sx={{ mb: 2 }}>
            <CardContent>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={4}>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography color="text.secondary">₹{item.price}</Typography>
                </Grid>
                <Grid item xs={8} md={4}>
                  <TextField
                    type="number"
                    size="small"
                    label="Quantity"
                    value={item.quantity}
                    onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, Number(e.target.value)) }))}
                    inputProps={{ min: 1 }}
                  />
                </Grid>
                <Grid item xs={4} md={4} sx={{ textAlign: 'right' }}>
                  <IconButton color="error" onClick={() => dispatch(removeFromCart(item.id))}>
                    <Delete />
                  </IconButton>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))}
        <Button color="error" onClick={() => dispatch(clearCart())}>Clear Cart</Button>
      </Grid>
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Summary</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
              <Typography>Total</Typography>
              <Typography>₹{total.toFixed(2)}</Typography>
            </Box>
            <Button fullWidth variant="contained" sx={{ mt: 3 }} onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default CartPage;
