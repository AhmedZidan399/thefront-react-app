import React from "react";
import { Typography, Grid, Box, Button } from "@mui/material";
import { Start, Assignment, Business, CheckCircle } from "@mui/icons-material";

const steps = [
  {
    title: "Complete your application",
    desc: "Fill out our standardized application on our platform. Most applicants finish in under an hour.",
    icon: <Assignment />,
  },
  {
    title: "Select companies",
    desc: "We’ll immediately match you with any relevant openings and you get to pick which ones you’re interested in.",
    icon: <Business />,
  },
  {
    title: "Choose your offer",
    desc: "After 3 days all of your offers will arrive and you will have another 7 days to select your new company.",
    icon: <CheckCircle />,
  },
];

export default function Process() {
  return (
    <Box textAlign="center" my={6}>
     <Typography variant="h4" fontWeight="bold" gutterBottom>
        Our process to find you a new job is fast
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: "600px", mx: "auto" }}>
        Fill out our standardized application on our platform. Most applicants finish in under an hour.
      </Typography>

      <Button variant="contained" sx={{ mt: 4 }}>
        Start searching <Start sx={{ ml: 1 }} />
      </Button>

      <Grid container spacing={4} mt={6}>
        {steps.map((step, index) => (
          <Grid item size={4} md={4} textAlign="start" key={index}>
            <Box
              sx={{
                backgroundColor: "#e3f2fd",
                borderRadius: "16px",
                p: 1.5,
                mb: 2,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 70,
                height: 70,
              }}
            >
              {React.cloneElement(step.icon, {
                sx: { fontSize: 36, color: "#1976d2" },
              })}
            </Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>{step.title}</Typography>
            <Typography  sx={{ fontSize: "1.5rem", lineHeight: 1.6 }} color="text.secondary">{step.desc}</Typography>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
