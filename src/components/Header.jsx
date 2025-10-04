import React from "react";
import { AppBar, Toolbar, Button, Box } from "@mui/material";

export default function Header() {
  return (
    <AppBar
      position="static"
      color="transparent"
      elevation={0}
      sx={{
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        backdropFilter: "blur(6px)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          py: 2,
          px: { xs: 2, md: 6 }, 
        }}
      >
        <img
          src="/assets/imgi_1_logo.svg"
          alt="logo"
          style={{ maxWidth: "120px", height: "auto" }}
        />

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Button>Landings</Button>
          <Button>Company</Button>
          <Button>Account</Button>
          <Button>Pages</Button>
          <Button>Blog</Button>
          <Button>Portfolio</Button>
          <Button variant="contained" color="primary">
            Buy now
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
