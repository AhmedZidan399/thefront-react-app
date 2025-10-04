import React from "react";
import { Box } from "@mui/material";

export default function Partners() {
  const logos = [
    "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg",
  ];

  return (
    <Box
      my={6}
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexWrap="wrap"
      gap={6}
      py={5}
    >
      {logos.map((logo, index) => (
        <Box
          key={index}
          component="img"
          src={logo}
          alt="partner logo"
          sx={{ height: 40 }}
        />
      ))}
    </Box>
  );
}
