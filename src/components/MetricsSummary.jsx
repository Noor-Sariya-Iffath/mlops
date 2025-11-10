import React from "react";
import { Grid, Paper, Typography, Box } from "@mui/material";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import InsightsIcon from "@mui/icons-material/Insights";
import EqualizerIcon from "@mui/icons-material/Equalizer";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";

export default function MetricsSummary({ runs }) {
  const avgRmse = runs.length ? (runs.reduce((s, r) => s + r.metrics.rmse, 0) / runs.length).toFixed(3) : 0;
  const avgR2 = runs.length ? (runs.reduce((s, r) => s + r.metrics.r2, 0) / runs.length).toFixed(3) : 0;
  const avgMae = runs.length ? (runs.reduce((s, r) => s + r.metrics.mae, 0) / runs.length).toFixed(3) : 0;
  const bestRmse = runs.length ? Math.min(...runs.map(r => r.metrics.rmse)).toFixed(3) : 0;
  const bestR2 = runs.length ? Math.max(...runs.map(r => r.metrics.r2)).toFixed(3) : 0;
  const bestMae = runs.length ? Math.min(...runs.map(r => r.metrics.mae)).toFixed(3) : 0;

  const metrics = [
    {
      title: "RMSE",
      value: avgRmse,
      best: bestRmse,
      icon: AutoGraphIcon,
      color: "#B9A6A3", // soft mauve-gray
      gradient: "linear-gradient(180deg, #F6EDEA 0%, #ECE0DD 100%)"
    },
    {
      title: "R² Score",
      value: avgR2,
      best: bestR2,
      icon: InsightsIcon,
      color: "#91A8A4", // sage-green pastel
      gradient: "linear-gradient(180deg, #E7F1EF 0%, #DDE8E5 100%)"
    },
    {
      title: "MAE",
      value: avgMae,
      best: bestMae,
      icon: EqualizerIcon,
      color: "#D2A8A1", // blush pastel
      gradient: "linear-gradient(180deg, #F7E6E3 0%, #F1D7D3 100%)"
    },
    {
      title: "Total Runs",
      value: runs.length,
      best: "Active",
      icon: TrackChangesIcon,
      color: "#9CA7B8", // dusk-blue pastel
      gradient: "linear-gradient(180deg, #E6ECF4 0%, #D6DEE9 100%)"
    }
  ];

  return (
    <Box sx={{ mt: 2 }}>
      <Grid container spacing={3}>
        {metrics.map((metric, i) => {
          const Icon = metric.icon;
          return (
            <Grid item xs={12} sm={6} key={i}>
              <Paper
                elevation={0}
                sx={{
                  borderRadius: 4,
                  p: 3,
                  background: metric.gradient,
                  border: `1px solid ${metric.color}40`,
                  boxShadow: `0 6px 25px ${metric.color}30`,
                  transition: "all 0.3s ease",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: `0 12px 35px ${metric.color}40`
                  }
                }}
              >
                <Box
                  sx={{
                    backgroundColor: metric.color,
                    borderRadius: "50%",
                    width: 60,
                    height: 60,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                    boxShadow: `0 4px 12px ${metric.color}60`
                  }}
                >
                  <Icon sx={{ color: "#FFF", fontSize: 30 }} />
                </Box>

                <Typography variant="subtitle2" sx={{ color: metric.color, fontWeight: 700, mb: 0.5 }}>
                  {metric.title}
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    color: "#3E3A34",
                    fontWeight: 800,
                    mb: 1,
                    letterSpacing: "-0.02em"
                  }}
                >
                  {metric.value}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "#6F6B65",
                    background: "rgba(255,255,255,0.6)",
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 2,
                    border: `1px solid ${metric.color}40`,
                    fontWeight: 600
                  }}
                >
                  Best: {metric.best}
                </Typography>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
