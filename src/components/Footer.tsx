"use client";

import { Box, Container, Typography, Stack } from "@mui/material";
import { colors } from "@/theme/theme";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: colors.magentaDeep, color: "white", py: 5 }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          spacing={2}
        >
          <Typography sx={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>
            FREE MEALS FOR ALL
          </Typography>
          <Typography sx={{ opacity: 0.8, fontSize: "0.9rem" }}>
            © {new Date().getFullYear()} · SCN food program · Medicaid accepted
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
