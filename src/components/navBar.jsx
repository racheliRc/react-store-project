import * as React from 'react';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Link, useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import DiamondIcon from '@mui/icons-material/Diamond';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import HeadphonesIcon from '@mui/icons-material/Headphones';
import PermPhoneMsgIcon from '@mui/icons-material/PermPhoneMsg';
import '../style/nav.css'

export default function NavBar() {
  const navigate=useNavigate()
  const [value, setValue] = React.useState('recents');
  const handleChange = (event, newValue) => {
    setValue(newValue);
    switch (newValue) {
      case 'צור קשר':
        navigate('/contact');
        break;
      case 'סניפים':
        navigate('/branchs');
        break;
      case 'תכשיטים':
        navigate('/product'); 
        break;
      case 'עגלה':
        navigate('/productInCart'); 
        break;
      default:
        break;
    }
  };
  return (
    <Box  display="flex" 
    justifyContent="center" 
    position="sticky" 
    backgroundColor="white"
    top="0px"
    zIndex={4}
    boxShadow="0px 1px 0px 0px lightgray"
    paddingBottom= "15px"
    width="100%">
      <img 
        src='./src/assets/plogo.png' 
        alt="Logo" 
        style={{ position: 'absolute', top: '-10px', left: '20px', height: '80px', width: '210px' }} 
      />
      <BottomNavigation sx={{ width: 'auto' }} value={value} onChange={handleChange}>
      <BottomNavigationAction label="צור קשר" value="צור קשר" icon={<PermPhoneMsgIcon/>} />
      <BottomNavigationAction label="סניפים" value="סניפים" icon={<LocationOnIcon />} />
      <BottomNavigationAction label="תכשיטים" value="תכשיטים" icon={<DiamondIcon />} />
      <BottomNavigationAction label="עגלה" value="עגלה" icon={<ShoppingCartIcon />} />
    </BottomNavigation>
  </Box>)
}