import React, { useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/slices/productSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { Grid, Card, CardMedia, CardContent, Typography, Button, CircularProgress, Box } from '@mui/material';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth/login');
      return;
    }
    if (!items || items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, isAuthenticated, navigate, items]);

  const product = useMemo(() => items.find(p => String(p.id) === String(id)), [items, id]);

  if (loading || !product) return <CircularProgress />;

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>
          {product.image && (
            <CardMedia component="img" height="360" image={product.image} alt={product.name} />
          )}
        </Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Box>
          <Typography variant="h4" gutterBottom>{product.name}</Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            ₹{product.price}
          </Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>{product.description}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Category: {product.category} • Stock: {product.stock}
          </Typography>
          <Button variant="contained" sx={{ mt: 3 }} onClick={() => dispatch(addToCart(product))}>
            Add to Cart
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
};

export default ProductDetailPage;
