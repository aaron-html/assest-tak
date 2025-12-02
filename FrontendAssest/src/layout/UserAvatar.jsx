import { Avatar, Menu, MenuItem, IconButton, Tooltip, Divider } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

import { useAuthStore } from '../hooks';
import { useState } from 'react';

const stringAvatar = (name) => {
  return {
    sx: {
      bgcolor: 'gray',
    },
    children: 'U',
  };
};

export const UserAvatar = () => {
  const { startLogout, user } = useAuthStore();

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleProfile = () => {
    // Acción para el perfil
    console.log('Ir al perfil');
    handleClose();
  };

  const handleLogout = () => {

    handleClose();
  };

  return (
    <>
      <div>
        {/* Tooltip for better user experience */}
        <Tooltip title="Cuenta" sx={{ marginRight: 2 }} >
          <IconButton onClick={handleClick} size="small" >
            <Avatar {...stringAvatar(user.name)} />
          </IconButton>
        </Tooltip>

        {/* Menu options */}
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          {/* Menu Items */}
          <MenuItem onClick={handleProfile}>
            <AccountCircleIcon /> &nbsp;Perfil
          </MenuItem>
          <Divider />
          <MenuItem onClick={startLogout}>
            <LogoutIcon /> &nbsp;Cerrar sesi&oacute;n
          </MenuItem>
        </Menu>
      </div>
    </>
  );
};
