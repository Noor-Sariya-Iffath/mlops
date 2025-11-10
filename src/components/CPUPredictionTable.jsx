import React, { useMemo } from "react";
import {
  Paper, Typography, Box, Grid, Chip, LinearProgress
} from "@mui/material";
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";

const actualCPUData = [
  0.001966693, 0.003744092, 0.010520073, 0.008588493, 0.003005992,
  0.002999998, 0.002747962, 0.00815166, 0.00679118, 0.007328318,
  0.006038187, 0.009075093, 0, 0.00083514, 0.00128423,
  0.00036139, 0.001228059, 0.00000127, 0.021235764, 0,
  0.000000823, 0.00237557, 0.000000884, 0.00000137, 0.001092762,
  0.001220073, 0.002302586, 0.000813459, 0.003713911
];

// Simple prediction function
function generatePredictions(actualData) {
  const predictions = [];
  const windowSize = 3;
  for (let i = 0; i < actualData.length; i++) {
    if (i < windowSize) {
      predictions.push(actualData.slice(0, i + 1).reduce((a, b) => a + b, 0) / (i + 1));
    } else {
      const window = actualData.slice(i - windowSize, i);
      const avg = window.reduce((a, b) => a + b, 0) / windowSize;
      const trend = (window[windowSize - 1] - window[0]) / windowSize;
      predictions.push(Math.max(0, avg + trend * 0.5));
    }
  }
  return predictions;
}

export default function CPUPredictionDashboard() {
  const predictions = useMemo(() => generatePredictions(actualCPUData), []);
  const tableData = useMemo(() =>
    actualCPUData.map((actual, idx) => ({
      index: idx + 1,
      actual,
      predicted: predictions[idx],
      error: Math.abs(actual - predictions[idx]),
      errorPercent: actual !== 0 ? (Math.abs(actual - predictions[idx]) / actual) * 100 : 0
    })),
    [predictions]
  );

  const chartData = useMemo(() =>
    actualCPUData.map((actual, idx) => ({
      index: idx + 1,
      actual: actual * 100,
      predicted: predictions[idx] * 100
    })),
    [predictions]
  );

  const avgError = useMemo(() => {
    const sum = tableData.reduce((acc, row) => acc + row.error, 0);
    return (sum / tableData.length).toFixed(6);
  }, [tableData]);

  const accuracy = useMemo(() => {
    const avgErrorPercent = tableData.reduce((acc, row) => acc + row.errorPercent, 0) / tableData.length;
    return (100 - Math.min(avgErrorPercent, 100)).toFixed(2);
  }, [tableData]);

  const highAccuracyCount = tableData.filter(r => r.errorPercent < 10).length;

  return (
    <Box
      sx={{
        p: 4,
        bgcolor: "#FFFDF7",
        borderRadius: 4,
        border: "1px solid rgba(200,190,170,0.3)",
      }}
    >
      {/* Header */}
      <Typography
        variant="h4"
        fontWeight={800}
        sx={{
          background: "linear-gradient(135deg, #A5B68D 0%, #E4A6A1 100%)",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          mb: 4,
        }}
      >
        CPU Usage Prediction Overview
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, bgcolor: "rgba(165,182,141,0.15)", borderRadius: 3 }}>
            <Typography fontWeight={700} color="#6F8055">Average Accuracy</Typography>
            <Typography variant="h5" fontWeight={800} color="#6F8055">{accuracy}%</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, bgcolor: "rgba(228,166,161,0.15)", borderRadius: 3 }}>
            <Typography fontWeight={700} color="#9C5A53">Average Error</Typography>
            <Typography variant="h5" fontWeight={800} color="#9C5A53">{avgError}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, bgcolor: "rgba(200,190,170,0.15)", borderRadius: 3 }}>
            <Typography fontWeight={700} color="#5C5A55">High Accuracy Samples</Typography>
            <Typography variant="h5" fontWeight={800} color="#5C5A55">{highAccuracyCount}</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Chart Section */}
      <Paper
        elevation={3}
        sx={{
          p: 3,
          borderRadius: 3,
          bgcolor: "rgba(255,255,255,0.8)",
          mb: 4,
          border: "1px solid rgba(200,190,170,0.3)",
        }}
      >
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: "#5C5A55" }}>
          Predicted vs Actual CPU Usage
        </Typography>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A5B68D" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#A5B68D" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E4A6A1" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#E4A6A1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
            <XAxis dataKey="index" stroke="#7E7A70" fontSize={12} />
            <YAxis stroke="#7E7A70" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255,255,255,0.9)",
                border: "1px solid rgba(200,190,170,0.4)",
                borderRadius: "8px",
              }}
            />
            <Area type="monotone" dataKey="actual" stroke="#A5B68D" fill="url(#colorActual)" strokeWidth={3} name="Actual" />
            <Area type="monotone" dataKey="predicted" stroke="#E4A6A1" fill="url(#colorPredicted)" strokeWidth={3} strokeDasharray="5 5" name="Predicted" />
          </AreaChart>
        </ResponsiveContainer>
      </Paper>

      {/* Card-like Table Layout */}
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: "#5C5A55" }}>
        All Sample Predictions
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 2,
        }}
      >
        {tableData.map((row) => {
          const isAccurate = row.errorPercent < 10;
          return (
            <Paper
              key={row.index}
              elevation={2}
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(200,190,170,0.3)",
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Chip label={`#${row.index}`} sx={{ bgcolor: "rgba(228,166,161,0.1)", color: "#9C5A53", fontWeight: 600 }} />
                {isAccurate ? <TrendingUpIcon sx={{ color: "#6F8055" }} /> : <TrendingDownIcon sx={{ color: "#C47C76" }} />}
              </Box>

              <Typography fontSize={13} color="#5C5A55">
                <b>Actual:</b> {row.actual.toFixed(9)}
              </Typography>
              <Typography fontSize={13} color="#5C5A55">
                <b>Predicted:</b> {row.predicted.toFixed(9)}
              </Typography>
              <Typography fontSize={13} sx={{ color: isAccurate ? "#6F8055" : "#C47C76" }}>
                <b>Error:</b> {row.error.toFixed(9)}
              </Typography>

              <Box sx={{ mt: 1 }}>
                <LinearProgress
                  variant="determinate"
                  value={Math.min(100 - row.errorPercent, 100)}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: "rgba(200,190,170,0.3)",
                    "& .MuiLinearProgress-bar": {
                      bgcolor: isAccurate ? "#A5B68D" : "#E4A6A1",
                    },
                  }}
                />
              </Box>
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
}
