import React from "react";
import {
  Grid,
  Typography,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const points = [
  "Lifetime updates & introduction and working",
  "Tech support & mutual funds",
  "Tons of assets & lifetime updates",
  "Integration ready & tech support",
];

export default function Learn() {
  return (
    <Grid container spacing={4} py={6} alignItems="center">
      <Grid item xs={12} md={6} size={6}>
        <Box
          component="img"
          src="/assets/imgi_10_drawkit-illustration2.svg"
          alt="Learn illustration"
          sx={{ width: "60%" }}
        />
      </Grid>
      <Grid item xs={12} md={6} size={6}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Learn with theFront
        </Typography>
        <Typography
          sx={{ fontSize: "1.2rem" }}
          color="text.secondary"
          gutterBottom
        >
          Send one-off and automated email, push, and in-app messages to people.
          Create better stories.
        </Typography>
        <List>
          {points.map((p, i) => (
            <ListItem key={i}>
              <ListItemIcon>
                <CheckCircleIcon color="warning" />
              </ListItemIcon>
              <ListItemText
                primary={p}
                primaryTypographyProps={{ sx: { fontSize: "1.2rem" } }}
              />
            </ListItem>
          ))}
        </List>
      </Grid>
    </Grid>
  );
}
