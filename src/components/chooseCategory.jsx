import React from 'react';
import { ButtonGroup, Button } from '@mui/material';
import '../style/showP.css';

const VariantButtonGroup = ({ onCategoryChange }) => {
    const categories = ['טבעות', 'צארמס', 'שרשראות', 'עגילים', 'צמידים'];

    return (
        <ButtonGroup variant="contained" aria-label="outlined primary button group" style={{marginRight:"0px"}} >
            {categories.map((category) => (
                <Button
                    key={category}
                    style={{ color: 'black', fontSize: '1.5rem', backgroundColor: 'white', marginTop:"20px"}}
                    onClick={() => onCategoryChange(category)}
                    
                    
                >
                    {category}
                </Button>
            ))}
        </ButtonGroup>
    );
};

export default VariantButtonGroup;
