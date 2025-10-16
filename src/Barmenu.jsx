import React from "react";
import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import ContentCutIcon from "@mui/icons-material/ContentCut"; // Barber/Salon icon

function Barmenu() {
  return (  
    <AppBar position="static" sx={{ bgcolor: "#6a1b9a", borderRadius: 2, mb: 4}}> 
      <Toolbar>
      
        <IconButton edge="start" color="inherit" sx={{ mr: 2 }}>
          <ContentCutIcon />
        </IconButton>

       
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Smart Salon Management
        </Typography>

  
        <Button color="inherit">Home</Button>
        <Button color="inherit">Services</Button>
        <Button color="inherit">Stylists</Button>
        <Button color="inherit">Appointments</Button>
        <Button color="inherit">Contact</Button>
      </Toolbar>
    </AppBar>
  );
}

export default Barmenu;
