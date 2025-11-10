import React, { useMemo } from "react";
import {
  Paper, Typography, Grid, ToggleButtonGroup, ToggleButton, Box
} from "@mui/material";
import {
  ComposedChart, Bar, Line, CartesianGrid, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";

export default function ChartsPanel({ runs }) {
  const [mode, setMode] = React.useState("composed");

  const data = useMemo(() => runs.map((r, i) => ({
    idx: i + 1,
    run: r.run_id.slice(0, 8),
    rmse: r.metrics.rmse,
    mae: r.metrics.mae,
    r2: r.metrics.r2
  })), [runs]);

  const performanceData = useMemo(() => {
    return data.map(d => ({
      run: d.run,
      performance: ((1 - d.rmse) * d.r2 * 100).toFixed(2),
      rmse: d.rmse,
      r2: d.r2
    }));
  }, [data]);

  return (
    <Paper
      elevation={8}
      sx={{
        p: 4,
        background: "linear-gradient(135deg, #fef9f5 0%, #f9f7f3 100%)",
        border: "1px solid rgba(189, 183, 175, 0.4)",
        boxShadow: "0 8px 24px rgba(206, 180, 155, 0.25)",
        borderRadius: 4
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Box>
          <Typography
            variant="h4"
            fontWeight={800}
            sx={{
              background: "linear-gradient(135deg, #d7a7b1 0%, #a2cbb6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 1
            }}
          >
            🌸 Performance Analytics
          </Typography>
          <Typography variant="body2" sx={{ color: "#8a877b" }}>
            Soft and subtle visualization of model metrics
          </Typography>
        </Box>

        <ToggleButtonGroup
          value={mode}
          exclusive
          size="large"
          onChange={(_, v) => v && setMode(v)}
          sx={{
            bgcolor: "rgba(255, 255, 255, 0.7)",
            borderRadius: 3,
            p: 0.5,
            "& .MuiToggleButton-root": {
              px: 3,
              py: 1,
              border: "none",
              borderRadius: 2.5,
              fontWeight: 700,
              transition: "all 0.3s ease",
              "&.Mui-selected": {
                bgcolor: "#d7a7b1",
                color: "white",
                boxShadow: "0 4px 14px rgba(215, 167, 177, 0.4)",
                "&:hover": {
                  bgcolor: "#c48e9e",
                  transform: "translateY(-2px)"
                }
              },
              "&:hover": {
                bgcolor: "rgba(162, 203, 182, 0.2)"
              }
            }
          }}
        >
          <ToggleButton value="composed">Error Analysis</ToggleButton>
          <ToggleButton value="performance">Performance Score</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Grid container spacing={3}>
        {mode === "composed" && (
          <Grid item xs={12}>
            <Box sx={{ p: 3, bgcolor: "rgba(162, 203, 182, 0.15)", borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: "#94b49f" }}>
                📊 Combined Error & Accuracy Analysis
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, color: "#8a877b" }}>
                Dual-axis chart showing error rates vs R² score
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(180, 170, 160, 0.3)" />
                  <XAxis dataKey="run" stroke="#8a877b" style={{ fontSize: "11px" }} />
                  <YAxis
                    yAxisId="left"
                    stroke="#8a877b"
                    label={{
                      value: "Error Metrics",
                      angle: -90,
                      position: "insideLeft",
                      fill: "#8a877b",
                      style: { fontSize: "12px" }
                    }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#8a877b"
                    label={{
                      value: "R² Score",
                      angle: 90,
                      position: "insideRight",
                      fill: "#8a877b",
                      style: { fontSize: "12px" }
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                      border: "1px solid rgba(189, 183, 175, 0.5)",
                      borderRadius: "8px",
                      fontSize: "12px"
                    }}
                  />
                  <Legend wrapperStyle={{ paddingTop: "10px", fontSize: "13px", fontWeight: 600 }} />
                  <Bar yAxisId="left" dataKey="rmse" fill="#e7bfa3" name="RMSE" radius={[8, 8, 0, 0]} />
                  <Bar yAxisId="left" dataKey="mae" fill="#f1d2c2" name="MAE" radius={[8, 8, 0, 0]} />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="r2"
                    stroke="#94b49f"
                    strokeWidth={3}
                    dot={{ fill: "#94b49f", r: 5 }}
                    name="R² Score"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </Box>
          </Grid>
        )}

        {mode === "performance" && (
          <Grid item xs={12}>
            <Box sx={{ p: 3, bgcolor: "rgba(215, 167, 177, 0.1)", borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: "#d7a7b1" }}>
                🚀 Overall Performance Score
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, color: "#8a877b" }}>
                Composite performance metric: (1 - RMSE) × R² × 100
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={performanceData}>
                  <defs>
                    <linearGradient id="performanceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d7a7b1" stopOpacity={0.9} />
                      <stop offset="95%" stopColor="#a2cbb6" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(180, 170, 160, 0.3)" />
                  <XAxis dataKey="run" stroke="#8a877b" style={{ fontSize: "11px" }} />
                  <YAxis
                    stroke="#8a877b"
                    label={{
                      value: "Performance Score",
                      angle: -90,
                      position: "insideLeft",
                      fill: "#8a877b",
                      style: { fontSize: "12px" }
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                      border: "1px solid rgba(215, 167, 177, 0.4)",
                      borderRadius: "8px",
                      fontSize: "12px"
                    }}
                  />
                  <Bar
                    dataKey="performance"
                    fill="url(#performanceGradient)"
                    radius={[10, 10, 0, 0]}
                    name="Performance Score"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </Box>
          </Grid>
        )}
      </Grid>
    </Paper>
  );
}
