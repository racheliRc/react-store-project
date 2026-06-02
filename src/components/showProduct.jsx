import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import '../style/showP.css';

export default function ShowProduct({ category }) {
    const allProducts = useSelector(state => state.products.products);
    const navigate = useNavigate();

    function handleCardClick(productId) {
        navigate(`/detailsProduct/${productId.id}`, { state: { productId } });
    }

    const filteredProducts = category ? allProducts.filter(item => item.category === category) : allProducts;

    return (
        <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, margin: '20px' }}>
            </div>
            <div style={{ marginTop: '60px' }}>
                {filteredProducts && filteredProducts.length > 0 ? (
                    filteredProducts.map((item, index) => (
                        <Card key={index} sx={{ maxWidth: 345 }} style={{ width: "300px", margin: "20px", align: "center" }}>
                            <CardActionArea onClick={() => handleCardClick(item)}>
                                <CardMedia style={{height:"80%", backgroundColor: "rgb(243, 235, 238)" }}
                                    component="img"
                                    height="150px"
                                    image={item.img}
                                />
                                <CardContent style={{ backgroundColor: "rgb(243, 130, 162)" }}>
                                    <Typography gutterBottom variant="h5" component="div" align='center'>
                                        {item.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" align='center'>
                                        ₪{item.price}
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    ))
                ) : (<li>No products available in this category.</li>)
                }
            </div>
        </div>
    );
}