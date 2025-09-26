import React, { useEffect, useState } from 'react';
import { getMyOrders } from '../../services/orders';
import { Box, Typography, Card, CardContent, Grid, Chip, CircularProgress } from '@mui/material';

const DashboardPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await getMyOrders();
        setOrders(data || []);
      } catch (e) {
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>My Orders</Typography>
      {!orders.length && (
        <Typography variant="body1" color="text.secondary">You have no orders yet.</Typography>
      )}
      <Grid container spacing={2} sx={{ mt: 1 }}>
        {orders.map((order) => (
          <Grid item xs={12} md={6} key={order._id || order.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="subtitle1">Order #{String(order._id || order.id).slice(-6)}</Typography>
                  <Chip label={order.status || 'pending'} size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Total: ₹{(order.total || 0).toFixed(2)}
                </Typography>
                <Box sx={{ mt: 1 }}>
                  {(order.items || []).slice(0, 3).map((it) => (
                    <Typography key={String(it.productId?._id || it.productId)} variant="body2">
                      {(it.productId?.name || String(it.productId))} x {it.quantity} — ₹{(it.priceApplied * it.quantity).toFixed(2)}
                    </Typography>
                  ))}
                  {order.items && order.items.length > 3 && (
                    <Typography variant="caption" color="text.secondary">and more...</Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default DashboardPage;
