import React from "react";
import {
  Card,
  CardHeader,
  Box,
  Typography,
  Stack,
  LinearProgress,
} from "@mui/material";

export default function AppCurrentSubject() {
  const fakeData = [
    { subject: "English", score: 80 },
    { subject: "History", score: 50 },
    { subject: "Physics", score: 30 },
    { subject: "Geography", score: 40 },
    { subject: "Chinese", score: 100 },
    { subject: "Math", score: 20 },
  ];

  return (
    <Card>
      <CardHeader title="Current Subject" />
      <Box sx={{ p: 3 }}>
        <Stack spacing={3}>
          {fakeData.map((item, index) => (
            <Box key={index}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 1,
                }}
              >
                <Typography variant="body2">{item.subject}</Typography>
                <Typography variant="body2" color="primary">
                  {item.score}
                </Typography>
              </Box>

              <LinearProgress variant="determinate" value={item.score} />
            </Box>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
