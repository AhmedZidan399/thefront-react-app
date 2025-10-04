import React from "react";
import { Grid, Typography, Box } from "@mui/material";

export default function About() {
  return (
    <Box sx={{ backgroundColor: "#f0f7ff", py: 8 }}>
      <Grid container py={6} spacing={4} px={6}>
        <Grid item md={6} size={6}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            What is it about?
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: "1.15rem", lineHeight: 1.9, maxWidth: "90%" }}
          >
            Fill out our standardized application on our platform. Most
            applicants finish in under an hour.
          </Typography>
        </Grid>

        <Grid item md={6} size={6}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Who is it for?
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: "1.15rem", lineHeight: 1.9, maxWidth: "90%" }}
          >
            This platform is made for professionals, teams, and companies
            looking for the best talents worldwide..
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
}
