import React from "react";
import { Card, CardHeader, Box, Typography, Stack } from "@mui/material";

export default function AppTopThreeDoctorsOfTheYear() {
  const currentYear = new Date().getFullYear();

  const DATA = [
    {
      name: "Dr. John Smith",
      revenue: 35000,
    },
    {
      name: "Dr. Emily Davis",
      revenue: 33000,
    },
    {
      name: "Dr. Michael Lee",
      revenue: 31000,
    },
  ];

  return (
    <Card>
      <CardHeader
        title="Top 3 Doctors With Highest Revenue"
        subheader={`Year ${currentYear}`}
      />

      <Box sx={{ p: 3 }}>
        <Stack spacing={2}>
          {DATA.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                padding: 2,
                borderRadius: 2,
                backgroundColor: "#f4f6f8",
              }}
            >
              <Typography fontWeight="bold">
                #{index + 1} {item.name}
              </Typography>

              <Typography color="primary">
                {item.revenue.toLocaleString()} USD
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
