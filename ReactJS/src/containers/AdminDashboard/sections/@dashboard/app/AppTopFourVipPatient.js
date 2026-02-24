import React from "react";
import { Card, CardHeader, Box, Typography, Stack } from "@mui/material";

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
        <Stack spacing={2}>
          {fakeData.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #eee",
                pb: 1,
              }}
            >
              <Typography>{item.subject}</Typography>
              <Typography color="primary">{item.score}</Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
