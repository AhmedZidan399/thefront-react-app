import React from "react";
import { Box, Typography, Grid, Avatar } from "@mui/material";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";

const testimonials = [
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    name: "Clara Bertoletti",
    role: "MUI lover",
  },
  {
    text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
    name: "Jhon Anderson",
    role: "Senior Frontend Developer",
  },
  {
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    name: "Chary Smith",
    role: "SEO at Comoti",
  },
];

const Testimonials = () => {
  return (
    <Box py={6}>
      <Typography variant="h4" align="center" gutterBottom>
        Take a look what our customers say
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        align="center"
        mb={6}
      >
        Take a quick glance at some of our past projects.
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {testimonials.map((item, idx) => (
          <Grid item xs={12} md={4} size={4} key={idx}>
            <Box textAlign="center" p={2}>
              <ChatBubbleOutlineIcon color="primary" fontSize="large" />
              <Typography variant="body2" color="text.secondary" my={2}>
                {item.text}
              </Typography>
              <Grid display="flex" alignItems="center" mt={2} gap={3}>
                <Avatar />
                <Box>
                  <Typography variant="subtitle2">{item.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item.role}
                  </Typography> 
                </Box>
              </Grid>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Testimonials;
