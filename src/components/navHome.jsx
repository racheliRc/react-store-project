import { Key } from '@mui/icons-material'
import * as React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import ShowProduct from './showProduct';



export default function NavHome() {
    const display = [['עגילים', './src/assets/dis3.jpg'],
    ['צמידים', './src/assets/dis4.jpg'],
    ['צארמס', './src/assets/dis1.jpg'],
    ['שרשראות', './src/assets/dis6.webp'],
    ['טבעות', './src/assets/dis5.png']
    ]
    const navigate = useNavigate()

    function openCaregory(name) {
        navigate(`/product`)
    }

    return (
        <div style={{ display: 'flex', width: '100%' }}>
            <>
                {display && display.length > 0 ? (
                    display.map((item, index) => (
                        <Card sx={{ maxWidth: 345 }} key={index} style={{ margin: '25px' }}>
                            <CardActionArea onClick={() => { openCaregory(display[index][0]) }}>
                                <CardMedia
                                    component="img"
                                    height="180px"
                                    width="550px"
                                    image={display[index][1]}
                                    alt="green iguana"
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div" maxHeight="10px">
                                        {display[index][0]}
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    )

                    )) : (<li>No products available in this category.</li>)
                }


            </>

        </div>
    )
}
