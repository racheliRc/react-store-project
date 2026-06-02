import React from 'react'
import {  Typography } from '@mui/material';


export default function Branch() {
  return (
    <div style={{marginTop:"20px"}} >
      <Typography variant="h4" component="h2" gutterBottom borderBottom="5px solid pink">
                 הסניפים שלנו
            </Typography>
      <img style={{margin:"25px",width:"100%"}} src='./src/assets/b1.png'></img>
    </div>
  )
}
