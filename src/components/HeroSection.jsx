import React from "react";
import {
  Grid,
  Typography,
  Button,
  Box,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function HeroSection() {
  return (
    <Box
      sx={{
        backgroundColor: "#f0f7ff",
        borderRadius: 4,
        p: { xs: 4, md: 8 },
        my: 6,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      }}
    >
      <Grid container spacing={6} alignItems="center" justifyContent="center">
    
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "50%"
          }}
        >
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Find the world’s best remote job
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            Productivity tools can either help you or get in the way. TheFront
            aims to remove all barriers between you and just getting stuff done.
          </Typography>

          <Box mt={3} sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button variant="contained" size="large">
              Explore
            </Button>
            <Button variant="outlined" size="large">
              Watch the video
            </Button>
          </Box>

          
          <Box mt={4} sx={{ display: "flex", gap: 2, maxWidth: 800 }}>
            <TextField
              placeholder="Search for jobs..."
              variant="outlined"
              fullWidth
              size="medium"
              sx={{
                backgroundColor: "white",
                borderRadius: "12px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  "& fieldset": { border: "none" },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </Grid>

       
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            src="/assets/img_hero.svg"
            alt="hero"
            sx={{
              width: "100%",
              maxWidth: 480,
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
