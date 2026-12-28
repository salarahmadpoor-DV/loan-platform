import { Box } from "@mui/material";
import type { HomeCategoryView } from "../../../../shared/mocks/homeMocks";
import { CategoryCard } from "./CategoryCard";

type CategoryGridProps = {
  categories: HomeCategoryView[];
  onSelect: (category: HomeCategoryView) => void;
};

export function CategoryGrid({ categories, onSelect }: CategoryGridProps) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.5,
        overflowX: "auto",
        pb: 1,
        scrollSnapType: "x mandatory",
        WebkitOverflowScrolling: "touch",
        "& > *": { flex: "0 0 clamp(148px, 16%, 190px)", scrollSnapAlign: "start" },
        "&::-webkit-scrollbar": { height: 6 },
        "&::-webkit-scrollbar-thumb": { bgcolor: "divider", borderRadius: 99 },
      }}
    >
      {categories.map((category) => (
        <Box key={category.id} sx={{ minWidth: 0 }}>
          <CategoryCard category={category} onSelect={onSelect} />
        </Box>
      ))}
    </Box>
  );
}
