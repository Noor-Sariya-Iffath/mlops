import React from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  TextField,
  Select,
  MenuItem,
  InputAdornment,
  Container
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SortIcon from "@mui/icons-material/Sort";

export default function LayoutShell({ query, onQuery, sortBy, onSortBy, children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#FAF8F6", // soft pastel cream background
        color: "#4A4A4A",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Top AppBar */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "#F2E9E4", // muted rose-pink pastel
          color: "#3E3A34",
          borderBottom: "1px solid rgba(150,140,130,0.2)"
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1
          }}
        >
          {/* Title */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: "#7B6F63" // earthy taupe pastel
            }}
          >
            🌿 SereneBoard — CPU Prediction Dashboard
          </Typography>

          {/* Search + Sort */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <TextField
              size="small"
              placeholder="Search..."
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              sx={{
                width: 230,
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#FFFDFB",
                  borderRadius: 2,
                  "& fieldset": { borderColor: "#E4DAD1" },
                  "&:hover fieldset": { borderColor: "#D8CCC2" },
                  "& input": { color: "#5E564D" }
                }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "#A3917E", fontSize: 20 }} />
                  </InputAdornment>
                )
              }}
            />

            <Select
              size="small"
              value={sortBy}
              onChange={(e) => onSortBy(e.target.value)}
              sx={{
                minWidth: 150,
                bgcolor: "#FFFDFB",
                borderRadius: 2,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#E4DAD1"
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#D8CCC2"
                },
                color: "#5E564D"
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
        </Toolbar>
      </AppBar>

      {/* Main content */}
      <Container
        maxWidth="lg"
        sx={{
          py: 5,
          px: 3,
          display: "flex",
          flexDirection: "column",
          gap: 3
        }}
      >
        {children}
      </Container>
    </Box>
  );
}
