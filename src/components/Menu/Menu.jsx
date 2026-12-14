import { Box } from "@mui/material"


import './Menu.css'

const Menu = () => {

    return (
        <Box component="nav" sx={{ p: 2, color: "white", background: "black"}}>
            <ul className="menu_list">
                <li className="menu_list-item menu_list-item--kaleo">
                    Kaleo Xochitepec
                </li>
            </ul>
        </Box>
    )
}

export default Menu
