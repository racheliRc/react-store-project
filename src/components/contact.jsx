import React, { useState } from 'react';
import { TextField, Button, Typography, Container, Grid, FormControl, InputLabel } from '@mui/material';

const ContactForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', { name, email, message });
    };

    return (
        <Container maxWidth="sm" style={{ marginTop: '20px' }}>
            <Typography variant="h4" component="h2" gutterBottom  style={{ borderBottom:"5px solid pink"}} >
                 צור קשר עם הצוות שלנו
            </Typography>
            <form onSubmit={handleSubmit} style={{ marginTop:"20px"}}>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <FormControl fullWidth variant="outlined">
                            <InputLabel htmlFor="name">שם</InputLabel>
                            <TextField
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                label="שם"
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth variant="outlined">
                            <InputLabel htmlFor="email">אימייל</InputLabel>
                            <TextField
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                label="אימייל"
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth variant="outlined">
                            <InputLabel htmlFor="message">הודעה</InputLabel>
                            <TextField
                                id="message"
                                multiline
                                rows={4}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                                label="הודעה"
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <Button  style={{backgroundColor:"rgb(243, 130, 162)"}} variant="contained" color="primary" type="submit">
                            שלח
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </Container>
    );
};

export default ContactForm;
