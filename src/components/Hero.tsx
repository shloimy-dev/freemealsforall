"use client";

import { Box, Container, Typography, Button, Stack, Chip } from "@mui/material";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { colors } from "@/theme/theme";

const FOOD_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=80",
    label: "Healthy",
    rotate: -2,
  },
  {
    src: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=900&q=80",
    label: "Nutritious",
    rotate: 3,
  },
  {
    src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80",
    label: "Delicious",
    rotate: -1,
  },
];

const ELIGIBILITY = [
  { text: "Pregnant and postpartum moms up to 12 months", sub: "(including miscarriages)" },
  { text: "Adults and children with chronic conditions", sub: "or mental health illnesses" },
  { text: "Children on government assistance programs", sub: null },
  { text: "Medicaid accepted — easy and quick approval", sub: null },
];

export default function Hero() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        pt: { xs: 6, md: 10 },
        pb: { xs: 8, md: 14 },
        background: `radial-gradient(1200px 600px at 90% -10%, ${colors.creamSoft} 0%, ${colors.cream} 60%)`,
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0.64 0 0 0 0 0.08 0 0 0 0 0.42 0 0 0 0.08 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          opacity: 0.5,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative" }}>
        <Stack
          direction={{ xs: "column", lg: "row" }}
          spacing={{ xs: 6, lg: 8 }}
          alignItems={{ lg: "center" }}
        >
          {/* LEFT — copy */}
          <Box sx={{ flex: 1.1, position: "relative", zIndex: 2 }}>
            <Chip
              label="SCN Food Program"
              sx={{
                mb: 3,
                bgcolor: colors.magenta,
                color: "white",
                fontWeight: 700,
                letterSpacing: "0.08em",
                fontSize: "0.75rem",
                px: 1,
              }}
            />

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "3.5rem", sm: "5rem", md: "6.5rem", lg: "7.5rem" },
                color: colors.magenta,
                textTransform: "uppercase",
                mb: 1,
              }}
            >
              Free Meals
              <Box component="span" sx={{ display: "block", color: colors.magentaDeep }}>
                For All!
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1.15rem", md: "1.45rem" },
                color: colors.magentaDeep,
                fontWeight: 700,
                mb: 4,
                maxWidth: 620,
              }}
            >
              Great news for Medicaid beneficiaries — daily breakfast, lunch and dinner delivered
              weekly to your door, for your entire family.
            </Typography>

            <Box
              sx={{
                p: { xs: 2.5, md: 3 },
                bgcolor: "white",
                border: `2px solid ${colors.magenta}`,
                borderRadius: 4,
                maxWidth: 560,
                mb: 5,
                boxShadow: `0 20px 50px -20px ${colors.magenta}55`,
              }}
            >
              <Typography sx={{ color: colors.magenta, fontWeight: 800, fontSize: "1.05rem" }}>
                Also offering refrigerator, microwave & cooking supplies — free of charge.
              </Typography>
            </Box>

            <Stack spacing={1.5} sx={{ mb: 5 }}>
              {ELIGIBILITY.map((item, i) => (
                <Stack
                  key={i}
                  direction="row"
                  alignItems="center"
                  spacing={2}
                  sx={{
                    bgcolor: colors.magenta,
                    color: "white",
                    px: 2.5,
                    py: 1.5,
                    borderRadius: 99,
                    maxWidth: 620,
                    transition: "transform 200ms ease",
                    "&:hover": { transform: "translateX(6px)" },
                  }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      bgcolor: "white",
                      color: colors.magenta,
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <CheckRoundedIcon sx={{ fontSize: 22, fontWeight: 900 }} />
                  </Box>
                  <Typography sx={{ fontWeight: 600, fontSize: { xs: "0.9rem", md: "1rem" } }}>
                    {item.text}
                    {item.sub && (
                      <Box component="span" sx={{ opacity: 0.85, ml: 0.5 }}>
                        {item.sub}
                      </Box>
                    )}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                href="#enroll"
              >
                Apply now
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="tel:+13478891268"
                sx={{
                  borderColor: colors.magenta,
                  color: colors.magenta,
                  borderWidth: 2,
                  "&:hover": { borderWidth: 2, bgcolor: `${colors.magenta}11` },
                }}
              >
                Call or text 347.889.1268
              </Button>
            </Stack>
          </Box>

          {/* RIGHT — food collage */}
          <Box
            sx={{
              flex: 1,
              position: "relative",
              minHeight: { xs: 480, md: 620 },
              width: "100%",
            }}
          >
            {FOOD_IMAGES.map((img, i) => (
              <Box
                key={i}
                sx={{
                  position: "absolute",
                  width: { xs: "70%", md: "78%" },
                  aspectRatio: "4 / 3",
                  borderRadius: 6,
                  overflow: "hidden",
                  border: `4px solid ${colors.magenta}`,
                  boxShadow: `0 30px 60px -20px ${colors.magentaDeep}80`,
                  transform: `rotate(${img.rotate}deg)`,
                  transition: "transform 400ms cubic-bezier(.2,.8,.2,1)",
                  "&:hover": { transform: `rotate(0deg) scale(1.02)`, zIndex: 5 },
                  top: `${i * 28}%`,
                  left: i % 2 === 0 ? "5%" : "22%",
                  zIndex: 3 - i,
                  backgroundImage: `url(${img.src})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 12,
                    left: 12,
                    bgcolor: colors.magenta,
                    color: "white",
                    px: 2,
                    py: 0.5,
                    borderRadius: 99,
                    fontFamily: "var(--font-display)",
                    fontSize: { xs: "1.1rem", md: "1.4rem" },
                    letterSpacing: "0.02em",
                  }}
                >
                  {img.label}
                </Box>
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
