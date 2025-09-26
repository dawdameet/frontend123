import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/slices/productSlice';
import { Grid, Card, CardMedia, CardContent, Typography, CardActions, Button, CircularProgress } from '@mui/material';
import { addToCart } from '../../store/slices/cartSlice';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

const ProductListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading, error } = useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth/login');
      return;
    }
    dispatch(fetchProducts());
  }, [dispatch, isAuthenticated, navigate]);

  if (loading) return <CircularProgress />;
  if (error) return <Typography color="error">{error}</Typography>;

  return (
    <Grid container spacing={3}>
      {items.map((product) => (
        <Grid item xs={12} sm={6} md={4} key={product.id}>
          <Card>
            {product.image && (
              <CardMedia component="img" height="180" image={product.image} alt={product.name} />
            )}
            <CardContent>
              <Typography variant="h6">{product.name}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {product.description}
              </Typography>
              <Typography variant="h6" sx={{ mt: 2 }}>
                ₹{product.price}
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" component={RouterLink} to={`/products/${product.id}`}>
                View
              </Button>
              <Button size="small" variant="contained" onClick={() => dispatch(addToCart(product))}>
                Add to Cart
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductListPage;
