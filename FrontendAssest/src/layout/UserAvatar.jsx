import { Avatar, Menu, MenuItem, IconButton, Tooltip, Divider } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

import { useAuthStore } from '../hooks';
import { useState } from 'react';

const stringToColor = (string) => {
  let hash = 0;
  let i;

  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = "#";

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }

  return color;
};

const stringAvatar = (name) => {
  return {
    sx: {
      bgcolor: stringToColor(name),
    },
    children: `${name.split(" ")[0][0]}${name.split(" ")[1][0]}`,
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
    console.log('Ir al perfil');
    handleClose();
  };

  const handleLogout = () => {
    handleClose();
  };

  return (
    <>
      <div>
        <Tooltip title="Cuenta" sx={{ marginRight: 2 }} >
          <IconButton onClick={handleClick} size="small" >
            <Avatar {...stringAvatar(user.name)} />
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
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
