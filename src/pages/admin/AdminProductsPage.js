import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { fetchProducts } from '../../store/slices/productSlice';
import { useDispatch } from 'react-redux';
import { adminCreateProduct, adminDeleteProduct, adminUpdateProduct } from '../../services/products';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';

const AdminProductsPage = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    image: '',
    retail: '',
    dealer: '',
    stock: '',
    category: '',
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleOpen = (product) => {
    if (product) {
      setEditing(product);
      setForm({
        name: product.name || '',
        description: product.description || '',
        image: product.image || '',
        retail: product.price || '', // price shown is role-based; need both for editing, will require manual input
        dealer: '',
        stock: product.stock || '',
        category: product.category || '',
      });
    } else {
      setEditing(null);
      setForm({ name: '', description: '', image: '', retail: '', dealer: '', stock: '', category: '' });
    }
    setOpen(true);
  };

  const handleSave = async () => {
    const payload = {
      name: form.name,
      description: form.description,
      image: form.image,
      prices: { retail: Number(form.retail), dealer: Number(form.dealer || form.retail) },
      stock: Number(form.stock || 0),
      category: form.category,
    };
    if (editing) {
      await adminUpdateProduct(editing.id, payload);
    } else {
      await adminCreateProduct(payload);
    }
    setOpen(false);
    dispatch(fetchProducts());
  };

  const handleDelete = async (id) => {
    await adminDeleteProduct(id);
    dispatch(fetchProducts());
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4">Products</Typography>
        <Button variant="contained" onClick={() => handleOpen(null)}>New Product</Button>
      </Box>

      <Card>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Price (shown)</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.name}</TableCell>
                  <TableCell>{p.category}</TableCell>
                  <TableCell>{p.stock}</TableCell>
                  <TableCell>₹{p.price}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => handleOpen(p)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(p.id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editing ? 'Edit Product' : 'New Product'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField label="Name" fullWidth value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Description" fullWidth value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Image URL" fullWidth value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Retail Price" type="number" fullWidth value={form.retail} onChange={(e) => setForm({ ...form, retail: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Dealer Price" type="number" fullWidth value={form.dealer} onChange={(e) => setForm({ ...form, dealer: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Stock" type="number" fullWidth value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Category" fullWidth value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>{editing ? 'Update' : 'Create'}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminProductsPage;
