import React from "react";
import { Box, Typography, TextField, Button, Grid } from "@mui/material";

const Newsletter = () => {
  return (
    <Box sx={{ bgcolor: "primary.main", color: "white", py: 8, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Subscribe to our newsletter
      </Typography>
      <Typography variant="body2" mb={4}>
        Don&apos;t lose a chance to be among the firsts to know about our upcoming news and updates.
      </Typography>
      <Grid container justifyContent="center" spacing={2}>
        <Grid item>
          <TextField
            variant="outlined"
            placeholder="Enter your email"
            size="small"
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Newsletter;
