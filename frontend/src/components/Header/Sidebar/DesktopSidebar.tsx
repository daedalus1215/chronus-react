import React from 'react';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import { Link } from 'react-router-dom';
import { navigationItems } from './navigation-items';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';

type DesktopSidebarProps = {
  isOpen: boolean;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({ isOpen }) => {
  const drawerWidth = isOpen ? 200 : 65;

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          transition: 'width 0.2s ease-in-out',
          [`& .MuiDrawer-paper`]: {
            top: 64,  
            width: drawerWidth,
            boxSizing: "border-box",
            overflowX: 'hidden',
            transition: 'width 0.2s ease-in-out',
            backgroundColor: 'background.default',
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto" }}>
          <List>
            {navigationItems.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton 
                  component={Link} 
                  to={item.path}
                  sx={{
                    minHeight: 48,
                    justifyContent: isOpen ? 'initial' : 'center',
                    px: 2.5,
                    '&:hover': {
                      backgroundColor: 'action.hover',
                    },
                    borderRadius: '8px',
                    mx: '4px',
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: isOpen ? 2 : 'auto',
                      justifyContent: 'center',
                    }}
                  >
                    <item.icon />
                  </ListItemIcon>
                  {isOpen && (
                    <ListItemText 
                      primary={item.label} 
                      sx={{ 
                        opacity: 1,
                        transition: 'opacity 0.2s ease-in-out',
                      }} 
                    />
                  )}
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}


