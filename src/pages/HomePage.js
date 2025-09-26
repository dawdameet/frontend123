import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const HomePage = () => {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h2" gutterBottom>
        Welcome to E-Commerce Store
      </Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        Discover great products tailored for customers and dealers.
      </Typography>
      <Button component={RouterLink} to="/products" variant="contained" size="large" sx={{ mt: 3 }}>
        Shop Now
      </Button>
    </Box>
  );
};

export default HomePage;
