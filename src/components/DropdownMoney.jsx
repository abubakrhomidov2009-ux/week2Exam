import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import icon from "../assets/icons/Vector (42).png"
import iconLan from "../assets/icons/Vector (43).png"


export default function DropdownMoney({ el }) {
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
                <div>
                    <div className='flex items-center gap-1'>
                        <img src={iconLan} alt="" />
                        <h1>EN</h1>
                        <img src={icon} alt="" />
                    </div>
                </div>
            </Button>
            <Button
                id={buttonId}
                aria-controls={open ? menuId : undefined}
                aria-haspopup="true"
                aria-expanded={open}
                onClick={handleClick}
                sx={{ color: "black" }}
            >
                <div>
                    <div className='flex items-center gap-1'>
                        <h1>USD</h1>
                        <img src={icon} alt="" />
                    </div>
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
