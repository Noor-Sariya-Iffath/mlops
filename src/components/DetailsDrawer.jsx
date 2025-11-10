import React from "react";
import { Drawer, Box, Typography, IconButton, Chip, Paper, Divider, Grid } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import TimelineIcon from "@mui/icons-material/Timeline";
import SettingsIcon from "@mui/icons-material/Settings";
import CommentIcon from "@mui/icons-material/Comment";

export default function DetailsDrawer({ run, onClose }) {
  if (!run) return null;

  return (
    <Drawer
      anchor="right"
      open={!!run}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 480,
          bgcolor: "#FBF8F3", // soft cream
          borderLeft: "1px solid #E3DCD3",
          backgroundImage: "none",
        },
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <Box
          sx={{
            p: 3,
            background: "linear-gradient(120deg, #FAF0E6 0%, #E8E3DC 100%)",
            borderBottom: "1px solid #E3DCD3",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h5" fontWeight={700} color="#3E3A34">
              Run Overview
            </Typography>
            <IconButton
              onClick={onClose}
              sx={{
                bgcolor: "rgba(255,255,255,0.6)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
              }}
            >
              <CloseIcon sx={{ color: "#3E3A34" }} />
            </IconButton>
          </Box>

          <Chip
            label={`Run ID: ${run.run_id}`}
            size="small"
            sx={{
              mt: 2,
              fontWeight: 600,
              bgcolor: "#EFE9E1",
              color: "#4B453F",
            }}
          />
        </Box>

        {/* Scrollable Content */}
        <Box sx={{ flex: 1, overflowY: "auto", p: 3 }}>
          {/* Metrics Section */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              mb: 3,
              borderRadius: 3,
              border: "1px solid #E3DCD3",
              bgcolor: "#FFFDF9",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <TimelineIcon sx={{ color: "#97A97C" }} />
              <Typography variant="h6" fontWeight={700} color="#3E3A34">
                Performance Metrics
              </Typography>
            </Box>
            <Divider sx={{ my: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    textAlign: "center",
                    bgcolor: "#FFF5E6",
                    borderRadius: 2,
                    border: "1px solid #EAD9C6",
                  }}
                >
                  <Typography variant="caption" color="#5C5C5C" fontWeight={600}>
                    RMSE
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="#B67C49">
                    {run.metrics.rmse.toFixed(3)}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={4}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    textAlign: "center",
                    bgcolor: "#E8F5E9",
                    borderRadius: 2,
                    border: "1px solid #CFE3CF",
                  }}
                >
                  <Typography variant="caption" color="#5C5C5C" fontWeight={600}>
                    R² Score
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="#3B5A4A">
                    {run.metrics.r2.toFixed(3)}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={4}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    textAlign: "center",
                    bgcolor: "#F8EDEB",
                    borderRadius: 2,
                    border: "1px solid #EAD1CE",
                  }}
                >
                  <Typography variant="caption" color="#5C5C5C" fontWeight={600}>
                    MAE
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="#A66A6A">
                    {run.metrics.mae.toFixed(3)}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>

          {/* Parameters Section */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              mb: 3,
              borderRadius: 3,
              border: "1px solid #E3DCD3",
              bgcolor: "#FDFBF7",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <SettingsIcon sx={{ color: "#BCAAA4" }} />
              <Typography variant="h6" fontWeight={700} color="#3E3A34">
                Model Parameters
              </Typography>
            </Box>
            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {Object.entries(run.params).map(([key, value]) => (
                <Chip
                  key={key}
                  label={`${key}: ${value}`}
                  sx={{
                    fontWeight: 600,
                    bgcolor: "#EDEDE9",
                    color: "#4A4A4A",
                    border: "1px solid #D6CCC2",
                  }}
                />
              ))}
            </Box>
          </Paper>

          {/* Comments Section */}
          {run.comments && (
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: "1px solid #E3DCD3",
                bgcolor: "#FAF9F6",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CommentIcon sx={{ color: "#A5A58D" }} />
                <Typography variant="h6" fontWeight={700} color="#3E3A34">
                  Comments
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />

              <Typography variant="body2" color="#5C5C5C" sx={{ lineHeight: 1.6 }}>
                {run.comments}
              </Typography>
            </Paper>
          )}
        </Box>
      </Box>
    </Drawer>
  );
}
