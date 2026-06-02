import React, { useState } from 'react';
import { TextField, Button, Typography, Container, Snackbar } from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import { useSelector } from 'react-redux';

const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const PaymentForm = () => {
    const [cardNumber, setCardNumber] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (cardNumber && expiryDate && cvv) {
            setSuccess('התשלום בוצע בהצלחה! תודה ולהתראות');
            setError(null);
            // כאן תוכל להוסיף קריאה ל-API של מערכת התשלומים
        } else {
            setError('נדרש למלא את כל השדות');
            setSuccess(null);
        }
    };
    const forPayed = useSelector(state => state.cart.sumPrice);
    return (
        
        <Container maxWidth="sm" >
           
            <form onSubmit={handleSubmit}>
                <Typography variant="h5" gutterBottom marginTop="25px">
                    תשלום
                </Typography>
                <div>סה"כ לתשלום: ₪{forPayed}</div>
                <TextField
                    label="מספר כרטיס"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                />
                <TextField
                    label="תוקף הכרטיס"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={cardNumber}
                    onChange={(e) => setExpiryDate(e.target.value)}
                />
                <TextField
                    label="3 ספרות בגב הכרטיס"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={cardNumber}
                    onChange={(e) => setCvv(e.target.value)}
                />
                <Button type="submit" variant="contained" color="primary">
                    לתשלום
                </Button>
            </form>
            {error && (
                <Alert severity="error" style={{ marginTop: '16px' }}>
                    {error}
                </Alert>
            )}
            {success && (
                <Alert severity="success" style={{ marginTop: '16px' }}>
                    {success}
                </Alert>
            )}
        </Container>
    );
};

export default PaymentForm;
