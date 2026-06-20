import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';

function Footer() {
  return (
    <Box 
      component="footer" 
      sx={{ 
        bgcolor: '#f5f5f5', 
        color: 'text.secondary', 
        py: 3, 
        mt: 'auto',
        borderTop: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Container maxWidth="xl">
        <Typography variant="body2" align="center">
          © 2026 Самые высокие здания и сооружения. Все права защищены.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;