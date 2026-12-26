import { Box, Chip, Stack, Typography } from "@mui/material";
import { matchiRadius } from "../../../../app/designTokens";

type HeroVisualProps = {
  label: string;
};

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=85";

export function HeroVisual({ label }: HeroVisualProps) {
  return (
    <Box
      role="img"
      aria-label={label}
      sx={{
        position: "relative",
        minHeight: { xs: 230, sm: 300, md: 390 },
        borderRadius: matchiRadius.lg,
        overflow: "hidden",
        isolation: "isolate",
        backgroundColor: "primary.dark",
        backgroundImage: `linear-gradient(90deg, rgba(7, 24, 67, 0.04) 20%, rgba(7, 24, 67, 0.68) 100%), url("${HERO_IMAGE}")`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        boxShadow: "0 22px 55px rgba(15, 42, 100, 0.18)",
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          border: "1px solid",
          borderColor: "rgba(255,255,255,0.28)",
          borderRadius: "inherit",
          pointerEvents: "none",
        },
      }}
    >
      <Stack
        spacing={1}
        sx={{
          position: "absolute",
          insetInlineStart: { xs: 2, sm: 3 },
          bottom: { xs: 2, sm: 3 },
          maxWidth: "min(78%, 300px)",
          p: { xs: 1.5, sm: 2 },
          borderRadius: 2,
          color: "common.white",
          backgroundColor: "rgba(9, 25, 65, 0.72)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Chip
          size="small"
          label="خدمات مطمئن، نزدیک شما"
          sx={{
            alignSelf: "flex-start",
            color: "common.white",
            backgroundColor: "rgba(255,255,255,0.16)",
            fontWeight: 700,
          }}
        />
        <Typography variant="h6" component="p" sx={{ color: "inherit", lineHeight: 1.5 }}>
          از یک تعمیر کوچک تا یک پروژه کامل
        </Typography>
        <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.82)" }}>
          متخصص مناسب را پیدا کنید و با خیال راحت تصمیم بگیرید.
        </Typography>
      </Stack>
    </Box>
  );
}
