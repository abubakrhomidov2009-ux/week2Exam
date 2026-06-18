import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import icon from "../assets/icons/Vector (42).png"


export default function BasicMenu({ el }) {
    const id = React.useId();
    const buttonId = `${id}-button`;
    const menuId = `${id}-menu`;
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div>
            <Button
                id={buttonId}
                aria-controls={open ? menuId : undefined}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={handleClick}
                sx={{ color: "black" }}
            >
                <div className='flex items-center gap-1'>
                    {el.name}
                    <img src={icon} alt="" />
                </div>
            </Button>
            <Menu
                id={menuId}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                    list: {
                        'aria-labelledby': buttonId,
                    },
                }}
            >
                <MenuItem onClick={handleClose}>Section1</MenuItem>
                <MenuItem onClick={handleClose}>Section2</MenuItem>
                <MenuItem onClick={handleClose}>Section3</MenuItem>
            </Menu>
        </div>
    );
}
