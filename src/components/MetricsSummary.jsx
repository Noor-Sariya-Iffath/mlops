import React from "react";
import { Paper, Typography, Grid, Box } from "@mui/material";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import InsightsIcon from "@mui/icons-material/Insights";
import EqualizerIcon from "@mui/icons-material/Equalizer";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";

export default function MetricsSummary({ runs }) {
  const avgRmse = runs.length ? (runs.reduce((sum, r) => sum + r.metrics.rmse, 0) / runs.length).toFixed(3) : 0;
  const avgR2 = runs.length ? (runs.reduce((sum, r) => sum + r.metrics.r2, 0) / runs.length).toFixed(3) : 0;
  const avgMae = runs.length ? (runs.reduce((sum, r) => sum + r.metrics.mae, 0) / runs.length).toFixed(3) : 0;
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
      gradient: "linear-gradient(145deg, #E9D8D4 0%, #D8C3C1 100%)"
    },
    {
      title: "R² Score",
      value: avgR2,
      best: bestR2,
      icon: InsightsIcon,
      color: "#91A8A4", // sage-green pastel
      gradient: "linear-gradient(145deg, #CBE1DD 0%, #AFCBC5 100%)"
    },
    {
      title: "MAE",
      value: avgMae,
      best: bestMae,
      icon: EqualizerIcon,
      color: "#D2A8A1", // soft blush-pink
      gradient: "linear-gradient(145deg, #F3D4CF 0%, #E7BDB6 100%)"
    },
    {
      title: "Total Runs",
      value: runs.length,
      best: "Active",
      icon: TrackChangesIcon,
      color: "#9CA7B8", // dusk-blue pastel
      gradient: "linear-gradient(145deg, #D7E0EB 0%, #BBC8D9 100%)"
    }
  ];

  return (
    <Grid container spacing={3}>
      {metrics.map((metric, idx) => {
        const Icon = metric.icon;
        return (
          <Grid item xs={12} sm={6} lg={3} key={idx}>
            <Paper
              elevation={0}
              sx={{
                p: 3.5,
                borderRadius: 5,
                backdropFilter: "blur(8px)",
                background: "rgba(255, 255, 255, 0.55)",
                border: `1px solid ${metric.color}40`,
                boxShadow: `0 6px 20px ${metric.color}25`,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: `0 12px 40px ${metric.color}40`,
                  background: metric.gradient
                }
              }}
            >
              {/* Icon + Title */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  mb: 1.5
                }}
              >
                <Box
                  sx={{
                    p: 1.2,
                    borderRadius: "50%",
                    background: metric.gradient,
                    boxShadow: `0 4px 14px ${metric.color}50`,
                    display: "flex"
                  }}
                >
                  <Icon sx={{ color: "#fff", fontSize: 28 }} />
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: metric.color,
                    fontWeight: 700,
                    letterSpacing: "0.5px"
                  }}
                >
                  {metric.title}
                </Typography>
              </Box>

              {/* Value + Best */}
              <Typography
                variant="h3"
                fontWeight={800}
                sx={{
                  color: "#3E3A34",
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
                  fontWeight: 600,
                  background: "rgba(255,255,255,0.5)",
                  px: 1.2,
                  py: 0.5,
                  borderRadius: 2,
                  border: `1px solid ${metric.color}40`,
                  display: "inline-block"
                }}
              >
                Best: {metric.best}
              </Typography>
            </Paper>
          </Grid>
        );
      })}
    </Grid>
  );
}
