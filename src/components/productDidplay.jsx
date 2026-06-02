import React, { useState } from 'react';
import ShowProduct from './showProduct';
import VariantButtonGroup from './chooseCategory';

const ProductDisplay = () => {
    const [selectedCategory, setSelectedCategory] = useState('צמידים');

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
    };

    return (
        <div style={{ display: 'flex', flexDirection:'column', position: 'relative'}}>
            <div style={{marginRight:'10px'}}>
                <VariantButtonGroup onCategoryChange={handleCategoryChange} />
            </div>
            <ShowProduct category={selectedCategory} />
        </div>
    );
};
export default ProductDisplay