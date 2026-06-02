import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCart } from '../redux/cartSlice';
import '../style/detail.css';

export default function ProductDetail() {
  const { state } = useLocation();
  const dis = useDispatch();

  function addToCart(item) {
    const product = { ...item, amount: 1 };
    dis(setCart(product));
  }

  return (
    <div style={{ display: 'flex' }}> 
     
      <Card align="center" style={{ marginTop: '50px', width: '360px' }} sx={{ maxWidth: 345, display: 'flex', flexDirection: 'column' }}>
        <CardMedia
          component="img"
          height="400"
          image={state.productId.img}
          alt="green iguana"
          style={{ height: "65%", backgroundColor: "rgb(243, 235, 238)" }}
        />
        <CardContent style={{ backgroundColor: "rgb(242, 198, 215)", flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Typography gutterBottom variant="h5" component="div">
            {state.productId.name}<br />₪{state.productId.price}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {state.productId.description}
          </Typography>
        </CardContent>

        <CardActionArea style={{ backgroundColor: "rgb(243, 130, 162)", flex: 'none' }} onClick={() => { addToCart(state.productId) }}>
          <CardActions>
            <Button size='large' color="white" fullWidth>
              הוסף לסל
            </Button>
          </CardActions>
        </CardActionArea>
      </Card>
    </div>
  );
}
