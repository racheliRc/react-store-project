import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Table, TableBody, TableCell, TableContainer, TableRow, Paper, Button, TextField, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { reduceNumItems, removeCart, updateAmount, updateNumItems } from '../redux/cartSlice';
import { useDispatch, useSelector } from 'react-redux';

export default function ProductInCart() {
    const productsInCart = useSelector(state => state.cart.carts);
    const dispatch = useDispatch();
    const sumPrice = useSelector(state => state.cart.sumPrice);
    const numOfItems = useSelector(state => state.cart.numOfItems);
    const navigate = useNavigate();

    const handleIncrement = (product) => {
        dispatch(updateAmount({ id: product.id, amount: product.amount + 1 }));
        dispatch(updateNumItems(product));
    };

    const handleDecrement = (product) => {
        if (product.amount > 1) {
            dispatch(updateAmount({ id: product.id, amount: product.amount - 1 }));
            dispatch(reduceNumItems(product));
        }
    };

    return (
        <div style={{ marginTop: '30px' }}>
            סה"כ לתשלום: ₪{sumPrice.toFixed(2)} <br />
            {numOfItems} :מוצרים בהזמנה
            <TableContainer component={Paper}>
                <Table>
                    <TableBody>
                        {productsInCart.length > 0 ? (
                            productsInCart.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <DeleteForeverIcon onClick={() => dispatch(removeCart({ id: product.id }))} />
                                    </TableCell>
                                    <TableCell>לתשלום: ₪{(product.price * product.amount).toFixed(2)}</TableCell>
                                    <TableCell>₪{product.price.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <IconButton onClick={() => handleDecrement(product)}>
                                                <RemoveIcon />
                                            </IconButton>
                                            <TextField
                                                value={product.amount}
                                                onChange={(e) => dispatch(updateAmount({ id: product.id, amount: Math.max(1, Number(e.target.value)) }))}
                                                variant="standard"
                                                InputProps={{ disableUnderline: true }}
                                                style={{ width: '10px', textAlign: 'center' }}
                                            />
                                            <IconButton onClick={() => handleIncrement(product)}>
                                                <AddIcon />
                                            </IconButton>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <img src={product.img} alt={`Product ${product.id}`} style={{ width: '100px' }} />
                                    </TableCell>
                                    <TableCell>{product.id}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <Link to="/productDisplay">
                                <TableCell colSpan={5}>!עדיין אין לך מוצרים בסל, הזמן עכשו </TableCell>
                            </Link>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Button
                onClick={() => { navigate(`/payed`) }}
                style={{ marginTop: "25px", backgroundColor: "rgb(243, 130, 162)" }}
                variant="contained"
                size="large"
                disabled={numOfItems === 0}
            >
                לתשלום
            </Button>
        </div>
    );
}
