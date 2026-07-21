import {
    Drawer,
    Toolbar,
    List,
    ListItemButton,
    ListItemText,
    ListItemIcon,
} from "@mui/material";

import { NavLink } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import menuItems from "../../constants/menuItems";
const drawerWidth = 240;

function Sidebar() {

    return (

        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                },
            }}
        >

            <Toolbar />

            <List>

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (

                        <ListItemButton
                            key={item.path}
                            component={NavLink}
                            to={item.path}
                            sx={{
                                "&.active": {
                                    backgroundColor: "#e3f2fd",
                                },
                            }}
                        >

                            <ListItemIcon>

                                <Icon />

                            </ListItemIcon>

                            <ListItemText
                                primary={item.text}
                            />

                        </ListItemButton>

                    );

                })}

            </List>

        </Drawer>

    );

}

export default Sidebar;