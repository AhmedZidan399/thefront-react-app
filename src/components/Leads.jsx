import React from "react";
import { Grid, Typography, Box } from "@mui/material";

export default function Leads() {
  return (
    <Box sx={{ bgcolor: "#e3f2fd", py: 4, px: 6, mb: 6 }}>
      <Grid container py={6} alignItems="center">
        <Grid item md={6} size={6}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Easily find leads and customers
          </Typography>
          <Typography
            sx={{ fontSize: "1.5rem", lineHeight: 1.6 }}
            color="text.secondary"
            gutterBottom
          >
            Send one-off and automated email, push, and in-app messages to people. Create better stories.
          </Typography>
          <Typography
            sx={{ fontSize: "1.2rem", lineHeight: 1.6 }}
            color="text.secondary"
          >
            We get thousands of job postings weekly, but only accept the openings at the top companies.
          </Typography>
        </Grid>

        
        <Grid item md={6} size={6} sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Box
            component="img"
            src="/assets/imgi_9_drawkit-illustration3.svg"
            alt="Leads illustration"
            sx={{ width: "70%" }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
