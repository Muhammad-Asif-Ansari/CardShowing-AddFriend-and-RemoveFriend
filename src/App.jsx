import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Chip } from '@mui/material';
import "./App.css";

export default function App() {
  const [isFriend, setIsFriend] = useState(false); // false as default

  const handleChange = () => {
    setIsFriend(!isFriend);
  };

  return (
    <Card sx={{ width: 345 }} variant="outlined">
      <CardMedia
        sx={{ height: 140 }}
        image="https://images.pexels.com/photos/7129665/pexels-photo-7129665.jpeg"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Lizard
          {/* FRIEND LABEL */}
          {isFriend && (
            <Chip
              label="Friend"
              color="success"
              size="medium"
              sx={{ ml: 2 }}
            />
          )}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={handleChange}>
          {isFriend ? "Remove Friend" : "Add Friend"}
        </Button>
      </CardActions>
    </Card>
  );
}
