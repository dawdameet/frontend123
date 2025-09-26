import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Button, Container, Badge } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';

const MainLayout = () => {
  const { items } = useSelector((state) => state.cart);
  const { isAuthenticated, user, logout } = useAuth();

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              component={RouterLink}
              to="/"
              sx={{
                flexGrow: 1,
                textDecoration: 'none',
                color: 'inherit',
                fontWeight: 700,
              }}
            >
              E-Commerce Store
            </Typography>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                component={RouterLink}
                to="/products"
                color="inherit"
                sx={{ textTransform: 'none' }}
              >
                Products
              </Button>

              {isAuthenticated ? (
                <>
                  {user.role === 'admin' && (
                    <Button
                      component={RouterLink}
                      to="/admin/products"
                      color="inherit"
                      sx={{ textTransform: 'none' }}
                    >
                      Admin
                    </Button>
                  )}
                  <Button
                    component={RouterLink}
                    to="/dashboard"
                    color="inherit"
                    sx={{ textTransform: 'none' }}
                  >
                    Dashboard
                  </Button>
                  <Button
                    onClick={logout}
                    color="inherit"
                    sx={{ textTransform: 'none' }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    component={RouterLink}
                    to="/auth/login"
                    color="inherit"
                    sx={{ textTransform: 'none' }}
                  >
                    Login
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/auth/register"
                    color="inherit"
                    variant="outlined"
                    sx={{ textTransform: 'none' }}
                  >
                    Register
                  </Button>
                </>
              )}

              <Button
                component={RouterLink}
                to="/cart"
                color="inherit"
                startIcon={
                  <Badge badgeContent={cartItemCount} color="secondary">
                    <ShoppingCart />
                  </Badge>
                }
                sx={{ textTransform: 'none' }}
              >
                Cart
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Container component="main" maxWidth="xl" sx={{ flex: 1, py: 4 }}>
        <Outlet />
      </Container>

      <Box component="footer" sx={{ py: 3, bgcolor: 'background.paper' }}>
        <Container maxWidth="xl">
          <Typography variant="body2" color="text.secondary" align="center">
            © {new Date().getFullYear()} E-Commerce Store. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default MainLayout;
