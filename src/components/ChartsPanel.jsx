import React, { useMemo } from "react";
import {
  Paper,
  Typography,
  Grid,
  ToggleButtonGroup,
  ToggleButton,
  Box
} from "@mui/material";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

export default function ChartsPanel({ runs }) {
  const [mode, setMode] = React.useState("overview");

  const data = useMemo(() => runs.map((r, i) => ({
    idx: i + 1,
    run: r.run_id.slice(0, 8),
    rmse: r.metrics.rmse,
    mae: r.metrics.mae,
    r2: r.metrics.r2,
    performance: ((1 - r.metrics.rmse) * r.metrics.r2 * 100)
  })), [runs]);

  return (
    <Paper
      elevation={6}
      sx={{
        p: 4,
        background: "linear-gradient(135deg, #fdfbf8 0%, #f9f7f3 100%)",
        border: "1px solid rgba(190, 183, 175, 0.3)",
        borderRadius: 4,
        boxShadow: "0 8px 24px rgba(206, 180, 155, 0.2)"
      }}
    >
      {/* HEADER */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Box>
          <Typography
            variant="h4"
            fontWeight={800}
            sx={{
              background: "linear-gradient(135deg, #c4a5a2 0%, #a5c4b0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 1
            }}
          >
            Model Performance Dashboard
          </Typography>
          <Typography variant="body2" sx={{ color: "#8a877b" }}>
            Soft pastel visualization of model metrics and performance scores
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
            "& .MuiToggleButton-root": {
              px: 3,
              py: 1,
              border: "none",
              borderRadius: 2.5,
              fontWeight: 700,
              "&.Mui-selected": {
                bgcolor: "#c4a5a2",
                color: "white",
                boxShadow: "0 4px 14px rgba(196,165,162,0.4)"
              }
            }
          }}
        >
          <ToggleButton value="overview">Error Metrics</ToggleButton>
          <ToggleButton value="performance">Performance Trend</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* CONTENT */}
      <Grid container spacing={3}>
        {/* ERROR METRICS */}
        {mode === "overview" && (
          <Grid item xs={12}>
            <Box sx={{ p: 3, bgcolor: "rgba(165, 203, 182, 0.1)", borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: "#7d7a70" }}>
                Error Metrics Comparison
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(180,170,160,0.3)" />
                  <XAxis dataKey="run" stroke="#8a877b" style={{ fontSize: "11px" }} />
                  <YAxis stroke="#8a877b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255,255,255,0.9)",
                      border: "1px solid rgba(189,183,175,0.4)",
                      borderRadius: "8px",
                      fontSize: "12px"
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "13px", fontWeight: 500 }} />
                  <Bar dataKey="rmse" fill="#e6b8a2" name="RMSE" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="mae" fill="#d8c6bb" name="MAE" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Grid>
        )}

        {/* PERFORMANCE TREND */}
        {mode === "performance" && (
          <Grid item xs={12}>
            <Box sx={{ p: 3, bgcolor: "rgba(196,165,162,0.1)", borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2, color: "#7d7a70" }}>
                Performance Score Trend
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="gradPerf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c4a5a2" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#a5c4b0" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(180,170,160,0.3)" />
                  <XAxis dataKey="run" stroke="#8a877b" />
                  <YAxis stroke="#8a877b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                      border: "1px solid rgba(189,183,175,0.4)",
                      borderRadius: "8px",
                      fontSize: "12px"
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "13px", fontWeight: 500 }} />
                  <Area
                    type="monotone"
                    dataKey="performance"
                    stroke="#c4a5a2"
                    fillOpacity={1}
                    fill="url(#gradPerf)"
                    name="Performance Score"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Grid>
        )}
      </Grid>
    </Paper>
  );
}
