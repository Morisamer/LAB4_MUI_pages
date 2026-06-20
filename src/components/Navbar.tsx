import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import MenuList from '@mui/material/MenuList';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import MenuItem from '@mui/material/MenuItem';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Container from '@mui/material/Container';
import { styled } from '@mui/material/styles';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  border: '1px solid',
  borderColor: theme.palette.divider,
  padding: '8px 12px',
}));

interface ComponentProps {
  active: string;
}

function Navbar({ active }: ComponentProps) {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <AppBar position="static" sx={{ boxShadow: 0, bgcolor: 'transparent', mt: '28px' }}>
      <Container maxWidth="xl">
        <StyledToolbar>
          <Typography variant="h6" sx={{ color: '#5d8aa8' }}>
            Самые высокие здания и сооружения
          </Typography>

          {/* Навигация для десктопа (md и выше) */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            <Button 
              component={Link} 
              to="/" 
              variant={active === "1" ? "contained" : "text"} 
              color="info" 
              size="medium"
            >
              Главная
            </Button>
            <Button 
              component={Link} 
              to="/list" 
              variant={active === "2" ? "contained" : "text"} 
              color="info" 
              size="medium"
            >
              Список зданий
            </Button>
            <Button 
              component={Link}
              to="/chart"
              variant={active === "3" ? "contained" : "text"} 
              color="info" 
              size="medium"
            >
              Диаграммы
            </Button>
          </Box>

          {/* Навигация для мобильных устройств (xs/sm) */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer anchor="top" open={open} onClose={toggleDrawer(false)}>
              <Box sx={{ p: 2, backgroundColor: 'background.paper' }}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>
                
                <MenuList>
                  <MenuItem 
                    component={Link}
                    to="/"
                    onClick={toggleDrawer(false)}
                    sx={{ 
                      bgcolor: active === "1" ? 'rgba(0, 0, 0, 0.08)' : 'transparent',
                      '&:hover': { bgcolor: 'primary.light', color: 'white' }
                    }}
                  >
                    Главная
                  </MenuItem>
                  <MenuItem 
                    component={Link}
                    to="/list"
                    onClick={toggleDrawer(false)}
                    sx={{ 
                      bgcolor: active === "2" ? 'rgba(0, 0, 0, 0.08)' : 'transparent',
                      '&:hover': { bgcolor: 'primary.light', color: 'white' }
                    }}
                  >
                    Список зданий
                  </MenuItem>
                  <MenuItem 
                    component={Link}
                    to="/chart"
                    onClick={toggleDrawer(false)}
                    sx={{ 
                      bgcolor: active === "3" ? 'rgba(0, 0, 0, 0.08)' : 'transparent',
                      '&:hover': { bgcolor: 'primary.light', color: 'white' }
                    }}
                  >
                    Диаграммы
                  </MenuItem>
                </MenuList>
              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
