import React, { useMemo } from "react";
import {
  Paper, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Box, Chip, LinearProgress
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// Actual CPU usage data
const actualCPUData = [
  0.001966693, 0.003744092, 0.010520073, 0.008588493, 0.003005992,
  0.002999998, 0.002747962, 0.00815166, 0.00679118, 0.007328318,
  0.006038187, 0.009075093, 0, 0.00083514, 0.00128423,
  0.00036139, 0.001228059, 0.00000127, 0.021235764, 0,
  0.000000823, 0.00237557, 0.000000884, 0.00000137, 0.001092762,
  0.001220073, 0.002302586, 0.000813459, 0.003713911
];

// Simple prediction algorithm (moving average with trend)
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

export default function CPUPredictionTable() {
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

  return (
    <Paper
      elevation={6}
      sx={{
        p: 4,
        background: "linear-gradient(145deg, #FFFDF7 0%, #F8F6F1 100%)",
        border: "1px solid rgba(200,190,170,0.3)",
        borderRadius: 4,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blush & sage glows */}
      <Box
        sx={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 250,
          height: 250,
          background: "radial-gradient(circle, rgba(228,166,161,0.25), transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -80,
          left: -80,
          width: 250,
          height: 250,
          background: "radial-gradient(circle, rgba(165,182,141,0.25), transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 4 }}>
          <Box>
            <Typography
              variant="h4"
              fontWeight={800}
              sx={{
                background: "linear-gradient(135deg, #A5B68D 0%, #E4A6A1 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
              }}
            >
              🌸 CPU Usage Prediction Analysis
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Real-time comparison of predicted vs actual CPU utilization
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Chip
              label={`Accuracy: ${accuracy}%`}
              sx={{
                fontSize: "0.9rem",
                fontWeight: 700,
                height: 36,
                bgcolor: "rgba(165,182,141,0.15)",
                color: "#6F8055",
                border: "1px solid rgba(165,182,141,0.3)",
              }}
            />
            <Chip
              label={`Avg Error: ${avgError}`}
              sx={{
                fontSize: "0.9rem",
                fontWeight: 700,
                height: 36,
                bgcolor: "rgba(228,166,161,0.15)",
                color: "#9C5A53",
                border: "1px solid rgba(228,166,161,0.3)",
              }}
            />
          </Box>
        </Box>

        {/* Chart Section */}
        <Box
          sx={{
            mb: 4,
            p: 3,
            bgcolor: "rgba(255,255,255,0.7)",
            borderRadius: 3,
            border: "1px solid rgba(200,190,170,0.3)",
          }}
        >
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: "#5C5A55" }}>
            📊 Prediction Trend Visualization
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
              <XAxis dataKey="index" stroke="#7E7A70" style={{ fontSize: "12px" }} />
              <YAxis
                stroke="#7E7A70"
                style={{ fontSize: "12px" }}
                label={{
                  value: "CPU Usage (%)",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#7E7A70",
                }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(200,190,170,0.4)",
                  borderRadius: "8px",
                }}
              />
              <Area type="monotone" dataKey="actual" stroke="#A5B68D" strokeWidth={3} fill="url(#colorActual)" name="Actual" />
              <Area type="monotone" dataKey="predicted" stroke="#E4A6A1" strokeWidth={3} strokeDasharray="5 5" fill="url(#colorPredicted)" name="Predicted" />
            </AreaChart>
          </ResponsiveContainer>
        </Box>

        {/* Table Section */}
        <TableContainer
          sx={{
            maxHeight: 500,
            borderRadius: 3,
            border: "1px solid rgba(200,190,170,0.3)",
            bgcolor: "rgba(255,255,255,0.7)",
          }}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {["Sample #", "Actual CPU Usage", "Predicted CPU Usage", "Absolute Error", "Status", "Accuracy"].map((h) => (
                  <TableCell key={h} sx={{ fontWeight: 700, fontSize: "0.95rem", color: "#5C5A55" }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map((row) => {
                const isAccurate = row.errorPercent < 10;
                return (
                  <TableRow
                    key={row.index}
                    sx={{
                      "&:hover": {
                        backgroundColor: "rgba(165,182,141,0.1)",
                        transition: "all 0.2s ease",
                      },
                    }}
                  >
                    <TableCell>
                      <Chip
                        label={row.index}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          bgcolor: "rgba(228,166,161,0.15)",
                          color: "#9C5A53",
                          minWidth: 45,
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Typography fontWeight={600} color="#6F8055">
                        {row.actual.toFixed(9)}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography fontWeight={600} color="#C47C76">
                        {row.predicted.toFixed(9)}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography
                        fontWeight={600}
                        sx={{ color: isAccurate ? "#6F8055" : "#C47C76" }}
                      >
                        {row.error.toFixed(9)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      {isAccurate ? (
                        <TrendingUpIcon sx={{ color: "#6F8055", fontSize: 24 }} />
                      ) : (
                        <TrendingDownIcon sx={{ color: "#C47C76", fontSize: 24 }} />
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Box sx={{ minWidth: 120, display: "flex", alignItems: "center", gap: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min(100 - row.errorPercent, 100)}
                          sx={{
                            flexGrow: 1,
                            height: 8,
                            borderRadius: 4,
                            bgcolor: "rgba(200,190,170,0.3)",
                            "& .MuiLinearProgress-bar": {
                              bgcolor: isAccurate ? "#A5B68D" : "#E4A6A1",
                            },
                          }}
                        />
                        <Typography variant="caption" fontWeight={700} sx={{ minWidth: 45, color: "#5C5A55" }}>
                          {Math.min(100 - row.errorPercent, 100).toFixed(1)}%
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Paper>
  );
}
