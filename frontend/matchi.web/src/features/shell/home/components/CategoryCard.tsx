import { Box, CardActionArea, Stack, Typography } from "@mui/material";
import { matchiShadows } from "../../../../app/designTokens";
import type { HomeCategoryView } from "../../../../shared/mocks/homeMocks";
import { AppCard } from "../../../../shared/ui/AppCard";
import { categoryGlyph } from "./categoryGlyph";

type CategoryCardProps = {
  category: HomeCategoryView;
  onSelect: (category: HomeCategoryView) => void;
};

const CATEGORY_PHOTOS = [
  { keys: ["home", "repair", "house", "تعمیر", "خانه", "نظافت", "لوله"], url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80" },
  { keys: ["tech", "computer", "software", "فناوری", "کامپیوتر", "رایانه"], url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80" },
  { keys: ["business", "office", "کسب", "اداری"], url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=700&q=80" },
  { keys: ["design", "creative", "طراحی", "دکور"], url: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=700&q=80" },
  { keys: ["marketing", "بازاریابی", "تبلیغات"], url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80" },
  { keys: ["legal", "حقوق"], url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=700&q=80" },
  { keys: ["account", "finance", "حساب", "مالی"], url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=700&q=80" },
  { keys: ["education", "learn", "آموزش", "تدریس"], url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=80" },
  { keys: ["auto", "car", "خودرو", "ماشین"], url: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80" },
  { keys: ["health", "beauty", "wellness", "سلامت", "زیبایی"], url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=80" },
];

function categoryPhoto(category: HomeCategoryView) {
  const identity = `${category.id} ${category.title}`.toLowerCase();
  return CATEGORY_PHOTOS.find(({ keys }) => keys.some((key) => identity.includes(key)))?.url
    ?? CATEGORY_PHOTOS[0].url;
}

export function CategoryCard({ category, onSelect }: CategoryCardProps) {
  const Glyph = categoryGlyph(category.id, category.title);
  const photo = categoryPhoto(category);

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
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: { xs: 76, sm: 88 },
            overflow: "hidden",
            background: "linear-gradient(135deg, #E9EEFF 0%, #F9E9D7 100%)",
            "& img": { width: "100%", height: "100%", objectFit: "cover" },
          }}
        >
          <Glyph sx={{ position: "absolute", fontSize: 42, color: "primary.main", opacity: 0.65 }} aria-hidden />
          <Box
            component="img"
            src={photo}
            alt=""
            loading="lazy"
            onError={(event) => { event.currentTarget.style.display = "none"; }}
            sx={{ position: "relative", zIndex: 1, width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>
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
