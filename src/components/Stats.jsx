import React from "react";
import { Grid, Typography, Box, Button } from "@mui/material";

const stats = [
  {
    number: "300",
    text: "300+ component compositions, which will help you to build any page easily.",
  },
  {
    number: "45",
    text: "45+ landing and supported pages to build a professional website.",
  },
  {
    number: "99%",
    text: "99% of our customers rated 5-star our themes over 5 years.",
  },
];

export default function Stats() {
  return (
    <Box sx={{ bgcolor: "#e3f2fd", py: 8, px: 2 }}>
      <Box
        sx={{
          bgcolor: "white",
          borderRadius: 3,
          boxShadow: 3,
          maxWidth: 1000,
          mx: "auto",
          py: 6,
          px: { xs: 3, md: 6 },
          textAlign: "center",
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Hiring? Candidates are working for you
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ maxWidth: 600, mx: "auto", mb: 6 }}
        >
          We get thousands of job postings weekly, but only accept the openings
          at the top companies.
        </Typography>

        <Grid container spacing={6} justifyContent="center">
          {stats.map((s, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Typography
                variant="h3"
                fontWeight="bold"
                color="primary"
                gutterBottom
              >
                {s.number}
              </Typography>
              <Typography
                color="text.secondary"
                sx={{ maxWidth: 280, mx: "auto" }}
              >
                {s.text}
              </Typography>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 6 }}>
          <Button variant="contained" size="large" sx={{ mr: 2 }}>
            Explore
          </Button>
          <Button variant="outlined" size="large">
            Watch the video
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
