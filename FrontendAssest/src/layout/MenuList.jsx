import { Menu } from 'antd';

import { Link } from 'react-router-dom';

import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';

export const MenuList = () => {
  return (
    <Menu 
        className='menu-bar' 
        theme='dark' 
        mode='inline' 
        defaultSelectedKeys={['1']} 
        items={[
            { key: '1', icon: <ConfirmationNumberIcon />, label: <Link to="clientes" style={{ textDecoration: 'none', color: 'inherit' }} > Clientes </Link> },
        ]}
    />
    )
}
