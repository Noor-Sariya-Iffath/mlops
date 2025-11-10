import React from "react";
import { Drawer, Box, Typography, IconButton, Chip, Paper } from "@mui/material";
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
          width: 400,
          bgcolor: "#FDFBF7", // soft cream background
          backgroundImage: "none"
        }
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <Box
          sx={{
            p: 3,
            background: "linear-gradient(135deg, #F8EDEB 0%, #E8E8E4 100%)", // blush–beige gradient
            borderBottom: "1px solid rgba(0,0,0,0.1)",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h5" fontWeight={700} color="#3F3F3F">
              Run Details
            </Typography>
            <IconButton
              onClick={onClose}
              size="small"
              sx={{
                bgcolor: "rgba(255,255,255,0.6)",
                "&:hover": { bgcolor: "rgba(255,255,255,0.8)" },
              }}
            >
              <CloseIcon sx={{ color: "#3F3F3F" }} />
            </IconButton>
          </Box>
          <Chip
            label={run.run_id}
            size="small"
            sx={{
              mt: 2,
              fontWeight: 600,
              bgcolor: "#EAE4DA", // light taupe pastel
              color: "#4A4A4A",
            }}
          />
        </Box>

        {/* Content */}
        <Box sx={{ flex: 1, overflow: "auto", p: 3 }}>
          {/* Metrics */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <TimelineIcon sx={{ color: "#A7C7A3", fontSize: 20 }} />
            <Typography variant="subtitle1" fontWeight={700} color="#3F3F3F">
              Metrics
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 4 }}>
            <Paper
              elevation={2}
              sx={{
                p: 2,
                bgcolor: "#FFF6E5", // soft warm beige
                border: "1px solid #EAD9C6",
              }}
            >
              <Typography variant="caption" color="#5C5C5C" fontWeight={600}>
                RMSE
              </Typography>
              <Typography variant="h4" fontWeight={700} color="#B67C49">
                {run.metrics.rmse.toFixed(3)}
              </Typography>
            </Paper>

            <Paper
              elevation={2}
              sx={{
                p: 2,
                bgcolor: "#E8F5E9", // mint–sage pastel
                border: "1px solid #CFE3CF",
              }}
            >
              <Typography variant="caption" color="#5C5C5C" fontWeight={600}>
                R² Score
              </Typography>
              <Typography variant="h4" fontWeight={700} color="#3B5A4A">
                {run.metrics.r2.toFixed(3)}
              </Typography>
            </Paper>

            <Paper
              elevation={2}
              sx={{
                p: 2,
                bgcolor: "#F8EDEB", // blush pastel
                border: "1px solid #EAD1CE",
              }}
            >
              <Typography variant="caption" color="#5C5C5C" fontWeight={600}>
                MAE
              </Typography>
              <Typography variant="h4" fontWeight={700} color="#A66A6A">
                {run.metrics.mae.toFixed(3)}
              </Typography>
            </Paper>
          </Box>

          {/* Parameters */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <SettingsIcon sx={{ color: "#C9ADA7", fontSize: 20 }} />
            <Typography variant="subtitle1" fontWeight={700} color="#3F3F3F">
              Parameters
            </Typography>
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
            {Object.entries(run.params).map(([key, value]) => (
              <Chip
                key={key}
                label={`${key}: ${value}`}
                size="medium"
                sx={{
                  bgcolor: "#EDEDE9", // soft gray-beige chip
                  color: "#4A4A4A",
                  fontWeight: 600,
                  border: "1px solid #D6CCC2",
                }}
              />
            ))}
          </Box>

          {/* Comments */}
          {run.comments && (
            <>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                <CommentIcon sx={{ color: "#A5A58D", fontSize: 20 }} />
                <Typography variant="subtitle1" fontWeight={700} color="#3F3F3F">
                  Comments
                </Typography>
              </Box>
              <Paper
                elevation={1}
                sx={{
                  p: 2,
                  bgcolor: "#FAF9F6",
                  border: "1px solid #E5E4E2",
                }}
              >
                <Typography variant="body2" color="#5C5C5C">
                  {run.comments}
                </Typography>
              </Paper>
            </>
          )}
        </Box>
      </Box>
    </Drawer>
  );
}
