import React from "react";
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Button,
  Stack,
  Box,
} from "@mui/material";

function Profile() {

  const user = {
    avatarUrl: "https://i.pravatar.cc/150?img=3",
    firstName: "",
    middleName: "Aahu",
    lastName: "Raj",
    email: "Ashuraj@gamil.com",
    mobile: "+91 9876543210",
    address: "Keravas, Rajsthan",
    dateOfJoining: "2023-01-15",
    role: "Administrator",
  };

  return (
    <Card sx={{ maxWidth: 400, margin: "auto", mt: 4, boxShadow: 3 }}>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            src={user.avatarUrl}
            alt={user.firstName}
            sx={{ width: 64, height: 64 }}
          />
          <Box>
            <Typography variant="h6">
              {user.firstName} {user.middleName} {user.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.role}
            </Typography>
          </Box>
        </Stack>
        <Box mt={2}>
          <Typography variant="body1">
            <strong>Email:</strong> {user.email}
          </Typography>
          <Typography variant="body1">
            <strong>Mobile:</strong> {user.mobile}
          </Typography>
          <Typography variant="body1">
            <strong>Address:</strong> {user.address}
          </Typography>
          <Typography variant="body1">
            <strong>Date of Joining:</strong> {user.dateOfJoining}
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} mt={3}>
          <Button variant="contained" color="primary">
            Edit Profile
          </Button>
          <Button variant="outlined" color="secondary">
            Share
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default Profile;