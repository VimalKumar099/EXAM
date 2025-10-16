import React from "react";
import {
  Avatar,
  Button,
  Card,
  CardContent,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { deepOrange } from "@mui/material/colors";

function Register() {
  return (
    <Paper
      elevation={3}
      sx={{
        bgcolor: "#f5f5f5",
        padding: "20px",
        display: "grid",
        maxWidth: "450px",
        margin: "50px auto",
        gap: "15px",
      }}
    >
      <Card
        sx={{
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <CardContent
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "15px",
          }}
        >
          <Avatar sx={{ bgcolor: deepOrange[500], mx: "auto" }}>R</Avatar>
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Register
          </Typography>

          <TextField fullWidth label="Full Name" variant="outlined" />
          <TextField fullWidth label="Email" type="email" variant="outlined" />
          <TextField fullWidth label="Username" variant="outlined" />
          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Confirm Password"
            type="password"
            variant="outlined"
          />

          <Button fullWidth variant="contained" color="primary">
            Register
          </Button>

          <Stack direction="row" spacing={1}>
            <Typography variant="body2">Already have an account?</Typography>
            <Button size="small">Login</Button>
          </Stack>
        </CardContent>
      </Card>
    </Paper>
  );
}

export default Register;
