import React from "react";
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  InputAdornment,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SortIcon from "@mui/icons-material/Sort";

export default function LayoutShell({ query, onQuery, sortBy, onSortBy, children }) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "#FAF8F6", // cream base
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        color: "#4A4A4A",
      }}
    >
      {/* Sidebar */}
      <Box
        sx={{
          width: 260,
          bgcolor: "#F2E9E4", // muted rose pastel
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          py: 4,
          px: 3,
          borderRight: "1px solid rgba(0,0,0,0.05)",
        }}
      >
        {/* Logo / Title */}
        <Box>
          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ color: "#7B6F63", mb: 3 }}
          >
            SereneBoard
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{ color: "#8D8277", mb: 5, fontWeight: 500 }}
          >
            CPU Prediction Dashboard
          </Typography>

          {/* Search Field */}
          <TextField
            size="small"
            placeholder="Search..."
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            sx={{
              width: "100%",
              mb: 3,
              "& .MuiOutlinedInput-root": {
                bgcolor: "#FFFDFB",
                borderRadius: 2,
                "& fieldset": { borderColor: "#E4DAD1" },
                "&:hover fieldset": { borderColor: "#D8CCC2" },
                "& input": { color: "#5E564D" },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#A3917E", fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />

          {/* Sort Dropdown */}
          <Select
            size="small"
            fullWidth
            value={sortBy}
            onChange={(e) => onSortBy(e.target.value)}
            sx={{
              bgcolor: "#FFFDFB",
              borderRadius: 2,
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "#E4DAD1" },
              "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#D8CCC2" },
              color: "#5E564D",
            }}
            startAdornment={
              <InputAdornment position="start" sx={{ ml: 1 }}>
                <SortIcon sx={{ fontSize: 18, color: "#A3917E" }} />
              </InputAdornment>
            }
          >
            <MenuItem value="rmse">Sort by RMSE</MenuItem>
            <MenuItem value="r2">Sort by R²</MenuItem>
            <MenuItem value="mae">Sort by MAE</MenuItem>
          </Select>
        </Box>

        <Divider sx={{ my: 3, borderColor: "rgba(0,0,0,0.1)" }} />

        {/* Footer */}
        <Typography
          variant="caption"
          sx={{ color: "#A3917E", textAlign: "center", fontStyle: "italic" }}
        >
          Crafted with calm precision 🌸
        </Typography>
      </Box>

      {/* Main content area */}
      <Box
        sx={{
          flexGrow: 1,
          py: 5,
          px: 5,
          background: "linear-gradient(180deg, #FAF8F6, #EFE9E3)",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
