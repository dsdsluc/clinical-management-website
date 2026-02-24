import React from "react";
import { Card, CardHeader, Box, Typography, Stack } from "@mui/material";
import { FormattedMessage } from "react-intl";

export default function AppMonthlyRevenueSpecialty() {
  const fakeData = [
    { name: "Cardiology", revenue: 12000000 },
    { name: "Dermatology", revenue: 9000000 },
    { name: "Neurology", revenue: 15000000 },
    { name: "Pediatrics", revenue: 8000000 },
  ];

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const currentMonth = monthNames[new Date().getMonth()];

  return (
    <Card>
      <CardHeader
        title={
          <FormattedMessage id="admin-dashboard.dashboard.monthly-revenue-specialty" />
        }
        subheader={currentMonth}
      />
      <Box sx={{ p: 3 }}>
        <Stack spacing={2}>
          {fakeData.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                padding: 1,
                borderBottom: "1px solid #eee",
              }}
            >
              <Typography variant="body1">{item.name}</Typography>
              <Typography variant="body2" color="primary">
                {item.revenue.toLocaleString()} $
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}
