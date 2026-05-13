"use client";

import { Box, Container, Typography, Stack, Button, Paper } from "@mui/material";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import { colors } from "@/theme/theme";

export default function EnrollSection() {
  return (
    <Box
      component="section"
      id="enroll"
      sx={{
        py: { xs: 8, md: 14 },
        bgcolor: colors.magenta,
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "2.5rem", md: "4rem" },
            textTransform: "uppercase",
            mb: 2,
          }}
        >
          Apply today
        </Typography>
        <Typography sx={{ fontSize: { xs: "1.1rem", md: "1.3rem" }, opacity: 0.95, mb: 6 }}>
          Easy and quick approval. Reach out and we&apos;ll handle the rest.
        </Typography>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} justifyContent="center">
          <Paper
            elevation={0}
            sx={{
              p: 4,
              flex: 1,
              bgcolor: "white",
              color: colors.magenta,
              borderRadius: 5,
              textAlign: "left",
            }}
          >
            <EmailRoundedIcon sx={{ fontSize: 36, mb: 1 }} />
            <Typography sx={{ fontWeight: 800, mb: 0.5 }}>Email us</Typography>
            <Button
              href="mailto:Enroll@freemealsforall.com"
              sx={{
                p: 0,
                fontSize: "1.1rem",
                color: colors.magentaDeep,
                fontWeight: 700,
                "&:hover": { bgcolor: "transparent", textDecoration: "underline" },
              }}
            >
              Enroll@freemealsforall.com
            </Button>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 4,
              flex: 1,
              bgcolor: "white",
              color: colors.magenta,
              borderRadius: 5,
              textAlign: "left",
            }}
          >
            <PhoneRoundedIcon sx={{ fontSize: 36, mb: 1 }} />
            <Typography sx={{ fontWeight: 800, mb: 0.5 }}>Phone or text</Typography>
            <Button
              href="tel:+13478891268"
              sx={{
                p: 0,
                fontSize: "1.1rem",
                color: colors.magentaDeep,
                fontWeight: 700,
                "&:hover": { bgcolor: "transparent", textDecoration: "underline" },
              }}
            >
              347.889.1268
            </Button>
          </Paper>
        </Stack>

        <Box
          sx={{
            mt: 8,
            p: 3,
            border: "2px dashed rgba(255,255,255,0.4)",
            borderRadius: 4,
            display: "inline-block",
          }}
        >
          <Typography sx={{ opacity: 0.85, fontSize: "0.9rem" }}>
            Online enrollment form coming soon
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
