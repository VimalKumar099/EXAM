import React, { useState } from 'react';
import { TextField, Card, Stack, Paper, Button } from '@mui/material';

const UserForm = () => {
  const [name, setFirstName] = useState("");

  const textvalue = (e) => {
    setFirstName(e.target.value);
    console.log("name " + name); 
  }

  const rowCreate = () => {
    e.preventDefault();
    SetRow((r)=>[...r, { firstName: name }]);
    console.log("row " + row);
  }


  return (
    <div>
      <Paper elevation={2} style={{ padding: '16px' }}>
        <h1>Product Details</h1>
        <Card elevation={4} style={{ padding: '16px' }}>
          <form>
            <Stack spacing={2}>
              <TextField
                label="Name"
                variant="outlined"
                placeholder="Enter First Name"
                value={name}
                onChange={textvalue}
              />
              <TextField
                label="Price"
                variant="outlined"
                placeholder="Discription"
                value={name}
                onChange={textvalue}
              />
              <TextField
                label="Description"
                variant="outlined"
                placeholder="Discription"
                value={name}
                onChange={textvalue}
              />
              <TextField
                label="items"
                variant="outlined"
                placeholder="items"
                value={name}
                onChange={textvalue}
              />
              <Button onClick={rowCreate}>Store</Button>
    
            </Stack>
          </form>
        </Card>
      </Paper>
    </div>
  );
};

export default UserForm;
