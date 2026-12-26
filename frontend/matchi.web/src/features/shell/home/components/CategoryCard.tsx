import { Box, CardActionArea, Stack, Typography } from "@mui/material";
import { matchiShadows } from "../../../../app/designTokens";
import type { HomeCategoryView } from "../../../../shared/mocks/homeMocks";
import { AppCard } from "../../../../shared/ui/AppCard";
import { categoryGlyph } from "./categoryGlyph";

type CategoryCardProps = {
  category: HomeCategoryView;
  onSelect: (category: HomeCategoryView) => void;
};

const CATEGORY_PHOTOS: Record<string, string> = {
  home: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80",
  tech: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
  business: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=80",
  design: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=700&q=80",
  marketing: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80",
  legal: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=700&q=80",
  accounting: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=700&q=80",
  education: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80",
  auto: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
  health: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80",
};

export function CategoryCard({ category, onSelect }: CategoryCardProps) {
  const Glyph = categoryGlyph(category.id, category.title);
  const photo = CATEGORY_PHOTOS[category.id.toLowerCase()] ?? CATEGORY_PHOTOS.home;

  return (
    <AppCard
      sx={{
        p: 0,
        overflow: "hidden",
        transition: "transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: matchiShadows.hover,
          transform: "translateY(-3px)",
        },
        "&:focus-within": { borderColor: "primary.main" },
      }}
    >
      <CardActionArea
        onClick={() => onSelect(category)}
        sx={{
          display: "block",
          height: "100%",
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: -2,
          },
        }}
      >
        <Box
          component="img"
          src={photo}
          alt=""
          loading="lazy"
          sx={{
            display: "block",
            width: "100%",
            height: { xs: 112, sm: 124 },
            objectFit: "cover",
            backgroundColor: "action.hover",
          }}
        />
        <Stack direction="row" spacing={1} alignItems="center" sx={{ p: 1.5 }}>
          <Box
            aria-hidden
            sx={{
              width: 36,
              height: 36,
              flexShrink: 0,
              borderRadius: 1.5,
              bgcolor: "primary.main",
              color: "primary.contrastText",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Glyph sx={{ fontSize: 20 }} aria-hidden />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" component="h3" noWrap>
              {category.title}
            </Typography>
            {category.description ? (
              <Typography variant="caption" color="text.secondary" noWrap>
                {category.description}
              </Typography>
            ) : null}
          </Box>
        </Stack>
      </CardActionArea>
    </AppCard>
  );
}
