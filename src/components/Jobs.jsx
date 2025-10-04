import React from "react";
import { Grid, Typography, Card, CardContent, Chip, Box, Button } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const jobs = [
  { category: "Web design", title: "Web designer internship", location: "Milan, Italy", type: "Full time", color: "primary" },
  { category: "Business analytics", title: "Senior business analysts", location: "Rome, Italy", type: "Full time", color: "secondary" },
  { category: "Photography", title: "Mid-level photographer", location: "Yerevan, Armenia", type: "Remote", color: "warning" },
  { category: "Video creating", title: "Senior video creator", location: "Paris, France", type: "Part time", color: "info" },
  { category: "Health & fitness", title: "Expert fitness consultant", location: "Yerevan, Armenia", type: "Remote", color: "error" },
  { category: "Marketing", title: "Senior digital marketing specialist", location: "Milan, Italy", type: "Full time", color: "success" },
  { category: "Finances & sales", title: "Senior sales manager", location: "Paris, France", type: "Part Time", color: "warning" },
  { category: "Graphic design", title: "Junior Graphic designer", location: "Milan, Italy", type: "Remote", color: "error" },
  { category: "Business analytics", title: "Senior business analysts", location: "Rome, Italy", type: "Full time", color: "secondary" },
];

export default function Jobs() {
  return (
    <Box  sx={{ textAlign: "left", mb: 5 }}>
      <Box sx={{ textAlign: "left", mb: 3 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Top developer jobs listed in our portal
        </Typography>
        <Typography
  color="text.secondary"
  sx={{ my: 2, lineHeight: 1.6, maxWidth: "700px" }}
>
  We get thousands of job postings weekly, but only accept the openings at the top companies.{" "}
  <Box component="span" color="primary.main" sx={{ cursor: "pointer", fontWeight: "bold" }}>
    Set career interests →
  </Box>
</Typography>
      </Box>

      <Grid container spacing={3}>
        {jobs.map((job, i) => (
          <Grid item xs={12} sm={6} md={4} size={4} key={i}>
            <Card variant="outlined" sx={{ height: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Chip label={job.category} color={job.color} size="small" sx={{ mb: 1 }} />
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  {job.title}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                  <LocationOnIcon fontSize="small" sx={{ mr: 0.5 }} />
                  <Typography variant="body2">{job.location}</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <AccessTimeIcon fontSize="small" sx={{ mr: 0.5 }} />
                  <Typography variant="body2">{job.type}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained">View all →</Button>
      </Box>
    </Box>
  );
}
