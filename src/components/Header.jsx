import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { Tooltip } from '@mui/material';
import { Link } from 'react-router';

function Header() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: 'rgba(10, 25, 70, 0.55)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          px: { xs: 1, md: 2 }
        }}
      >
        <Toolbar sx={{ py: 1, display: 'flex', justifyContent: 'space-between' }}>
          {/* Left: Logo + Brand */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{
                p: 0.5,
                borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.16)',
                background: 'rgba(255,255,255,0.08)'
              }}
            >
              <img
                className="rounded"
                style={{ width: '34px', height: '34px', objectFit: 'cover' }}
                src="https://static.vecteezy.com/system/resources/thumbnails/005/544/718/small/profile-icon-design-free-vector.jpg"
                alt="logo"
              />
            </IconButton>

            <Typography variant="h6" component="div" sx={{ fontWeight: 800, letterSpacing: 0.5 }}>
              <Link to="/" className="text-light text-decoration-none">
                EmpTrack
              </Link>
            </Typography>
          </Box>

          {/* Right: Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip title="View all employees">
              <Link
                to="/history"
                className="text-decoration-none"
                style={{
                  color: 'white',
                  padding: '10px 16px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: 'rgba(255,255,255,0.08)',
                  fontWeight: 700
                }}
              >
                View Employees
              </Link>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Header;
