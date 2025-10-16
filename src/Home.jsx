import React from "react";
import { Avatar, Button, Card, Grid, Paper, Stack, TextField } from "@mui/material";
import { deepOrange } from "@mui/material/colors";

function Home() {
  return (
   <>
    <Paper
      elevation={3}
      sx={{
        bgcolor: "#f5f5f5",
        padding: "20px",
        display: "grid", 
        maxWidth: "400px",
        margin: "50px auto",
        gap: "15px",
      }}
    >
      <Card sx={{ padding: "20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" }}>
        <Avatar sx={{ bgcolor: deepOrange[500] }}>Log</Avatar>
        <TextField fullWidth label="Username" variant="outlined" />
        <TextField fullWidth type="password" label="Password" variant="outlined" />
        <Button fullWidth variant="contained" color="primary">
          Login
        </Button>
        <Stack direction="row" spacing={2}></Stack>
      </Card>
    </Paper>
   </>
  );
}

export default Home;
