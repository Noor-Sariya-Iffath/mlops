import React from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip
} from "@mui/material";

export default function RunsTable({ runs }) {
  return (
    <Paper
      elevation={0}
      sx={{
        backgroundColor: "#F8F5EF", // soft cream background
        borderRadius: 4,
        boxShadow: "0 4px 12px rgba(210,190,170,0.25)", // soft pastel shadow
        border: "1px solid rgba(200,180,150,0.3)",
      }}
    >
      <Typography
        variant="subtitle1"
        fontWeight={700}
        sx={{
          p: 2.5,
          color: "#5C5446", // muted brownish text
          borderBottom: "1px solid rgba(210,190,170,0.4)",
          backgroundColor: "#FBF9F4",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
        }}
      >
      Runs Overview ({runs.length})
      </Typography>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#F1ECE4", // pastel beige header
              }}
            >
              <TableCell sx={{ color: "#5A5244", fontWeight: 600 }}>Run ID</TableCell>
              <TableCell align="right" sx={{ color: "#5A5244", fontWeight: 600 }}>RMSE</TableCell>
              <TableCell align="right" sx={{ color: "#5A5244", fontWeight: 600 }}>R²</TableCell>
              <TableCell align="right" sx={{ color: "#5A5244", fontWeight: 600 }}>MAE</TableCell>
              <TableCell sx={{ color: "#5A5244", fontWeight: 600 }}>Comments</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {runs.map((run, i) => (
              <TableRow
                key={run.run_id}
                hover
                sx={{
                  backgroundColor: i % 2 === 0 ? "#FFFDF9" : "#FAF6F0",
                  transition: "0.3s",
                  "&:hover": {
                    backgroundColor: "#F0EBE1",
                    transform: "scale(1.01)",
                  },
                }}
              >
                <TableCell>
                  <Chip
                    label={run.run_id}
                    size="small"
                    sx={{
                      backgroundColor: "#E8E0D3", // pastel brown-grey chip
                      color: "#4E453A",
                      fontWeight: 600,
                      borderRadius: 2,
                    }}
                  />
                </TableCell>
                <TableCell align="right" sx={{ color: "#5C5446" }}>
                  {run.metrics.rmse.toFixed(3)}
                </TableCell>
                <TableCell align="right" sx={{ color: "#5C5446" }}>
                  {run.metrics.r2.toFixed(3)}
                </TableCell>
                <TableCell align="right" sx={{ color: "#5C5446" }}>
                  {run.metrics.mae.toFixed(3)}
                </TableCell>
                <TableCell sx={{ color: "#6C6255" }}>{run.comments}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
