import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePublicEntry } from "../../auth/PublicEntryContext";
import { useAuth } from "../../../shared/auth/AuthProvider";
import { useWorkspaceAccess } from "../../../shared/auth/useWorkspaceAccess";
import { t } from "../../../shared/i18n";
import {
  createRequestPathWithQuery,
  findServicePath,
  professionalJoinPath,
} from "../../../shared/marketplace/publicPaths";
import type { HomeCategoryView } from "../../../shared/mocks/homeMocks";
import { EmptyState } from "../../../shared/ui/EmptyState";
import { ErrorAlert } from "../../../shared/ui/ErrorAlert";
import { LoadingState } from "../../../shared/ui/LoadingState";
import { SectionHeader } from "../../../shared/ui/SectionHeader";
import { CategoryGrid } from "../home/components/CategoryGrid";
import { CtaSection } from "../home/components/CtaSection";
import { ProfessionalCard } from "../home/components/ProfessionalCard";
import { SearchBar } from "../home/components/SearchBar";
import { StepCard } from "../home/components/StepCard";
import { TrustSection } from "../home/components/TrustSection";
import { useFeaturedProfessionals } from "../home/hooks/useFeaturedProfessionals";
import { useServiceCategories } from "../home/hooks/useServiceCategories";
import { useServiceSearchSuggestions } from "../home/hooks/useServiceSearchSuggestions";

const HOW_STEPS = [
  { title: "public.how.step1.title", body: "public.how.step1.body" },
  { title: "public.how.step2.title", body: "public.how.step2.body" },
  { title: "public.how.step3.title", body: "public.how.step3.body" },
  { title: "public.how.step4.title", body: "public.how.step4.body" },
] as const;

const TRUST_ITEMS = [
  { title: "public.why.item1.title", body: "public.why.item1.body" },
  { title: "public.why.item2.title", body: "public.why.item2.body" },
  { title: "public.why.item3.title", body: "public.why.item3.body" },
  { title: "public.why.item4.title", body: "public.why.item4.body" },
  { title: "public.why.item5.title", body: "public.why.item5.body" },
] as const;

export function PublicHomePage() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { capabilities } = useWorkspaceAccess();
  const { openCustomerLogin } = usePublicEntry();
  const [query, setQuery] = useState("");
  const [searchError, setSearchError] = useState<string | undefined>();
  const categories = useServiceCategories();
  const professionals = useFeaturedProfessionals();
  const catalog = useServiceSearchSuggestions();

  const suggestions = catalog.data?.items.map((item) => item.name) ?? [];

  function goFind(search?: string) {
    if (!isAuthenticated) {
      openCustomerLogin(createRequestPathWithQuery(search));
      return;
    }
    navigate(findServicePath(true, user?.roles, search, capabilities));
  }

  function goJoin() {
    navigate(professionalJoinPath(isAuthenticated, user?.roles, capabilities));
  }

  function submitSearch() {
    const trimmed = query.trim();
    if (!trimmed) {
      setSearchError(t("public.search.required"));
      return;
    }
    setSearchError(undefined);
    goFind(trimmed);
  }

  function selectCategory(category: HomeCategoryView) {
    goFind(category.title);
  }

  return (
    <Box sx={{ overflowX: "hidden" }}>
      <Box
        component="section"
        aria-labelledby="home-hero-heading"
        sx={{
          width: "100%",
          maxWidth: "none",
          mx: "auto",
          my: { xs: 1, md: 1.5 },
          px: { xs: 1, sm: 1.5, md: 2 },
        }}
      >
        <Box
          sx={{
            overflow: "hidden",
            borderRadius: { xs: 2.5, md: 3.5 },
            position: "relative",
            border: "1px solid",
            borderColor: "#DCE2F2",
            boxShadow: "0 0 0 4px rgba(227, 231, 244, 0.72), 0 12px 34px rgba(24, 39, 90, 0.10)",
            backgroundColor: "#F7F8FD",
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 7,
              border: "1px solid rgba(255, 255, 255, 0.9)",
              borderRadius: "inherit",
              pointerEvents: "none",
              zIndex: 2,
            },
          }}
        >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            minHeight: { xs: 390, sm: 350, md: 290, lg: 320 },
            backgroundImage:
              'linear-gradient(90deg, rgba(8, 18, 54, 0.18) 0%, rgba(8, 18, 54, 0.48) 42%, rgba(8, 18, 54, 0.82) 100%), url("/matchi-hero-photo.webp")',
            backgroundSize: "cover",
            backgroundPosition: { xs: "center center", md: "center 46%" },
            backgroundRepeat: "no-repeat",
            isolation: "isolate",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(0deg, rgba(7, 17, 49, 0.24), transparent 58%)",
              zIndex: -1,
            },
          }}
        >
          <Stack
            dir="rtl"
            spacing={{ xs: 1.5, md: 1.25 }}
            sx={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              maxWidth: { xs: "100%", md: 690 },
              mr: { xs: 0, md: 3, lg: 5 },
              ml: { xs: 0, md: "auto" },
              justifyContent: "center",
              alignItems: "stretch",
              textAlign: "right",
              px: { xs: 3, sm: 4, md: 3, lg: 4 },
              py: { xs: 3.5, md: 2.5 },
              color: "#FFFFFF",
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-start">
              <Typography
                component="span"
                sx={{
                  fontSize: { xs: 29, md: 34 },
                  lineHeight: 1,
                  fontWeight: 900,
                  color: "#FFB13B",
                  letterSpacing: "-0.08em",
                  textShadow: "0 2px 12px rgba(0,0,0,0.22)",
                }}
              >
                M
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontSize: { xs: 25, md: 29 },
                  lineHeight: 1,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: "-0.04em",
                  textShadow: "0 2px 12px rgba(0,0,0,0.22)",
                }}
              >
                Matchi
              </Typography>
            </Stack>
            <Typography
              id="home-hero-heading"
              variant="h1"
              component="h1"
              sx={{
                color: "#FFFFFF",
                fontSize: { xs: "1.45rem", sm: "1.7rem", md: "1.8rem", lg: "2rem" },
                lineHeight: 1.35,
                fontWeight: 900,
                textShadow: "0 2px 18px rgba(0,0,0,0.35)",
              }}
            >
              {t("public.hero.headline")}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "rgba(255,255,255,0.92)",
                fontSize: { xs: "0.9rem", md: "0.98rem" },
                lineHeight: 1.7,
                maxWidth: 620,
                textShadow: "0 1px 10px rgba(0,0,0,0.3)",
              }}
            >
              {t("public.hero.subhead")}
            </Typography>
            <Box
              sx={{
                mt: 0.5,
                p: { xs: 1, sm: 1.1 },
                borderRadius: 3,
                backgroundColor: "rgba(255,255,255,0.94)",
                border: "1px solid rgba(255,255,255,0.72)",
                boxShadow: "0 12px 32px rgba(5, 14, 45, 0.24)",
                backdropFilter: "blur(12px)",
                "&:focus-within": {
                  boxShadow: "0 0 0 3px rgba(255,255,255,0.28), 0 12px 32px rgba(5, 14, 45, 0.28)",
                },
              }}
            >
              <SearchBar
                id="home-service-search"
                label={t("public.hero.searchLabel")}
                placeholder={t("public.hero.searchPlaceholder")}
                value={query}
                onChange={(value) => {
                  setQuery(value);
                  if (searchError) {
                    setSearchError(undefined);
                  }
                }}
                onSubmit={submitSearch}
                suggestions={suggestions}
                loading={catalog.isPending}
                catalogError={catalog.isError}
                error={searchError}
                submitSlot={
                  <Button
                    type="submit"
                    variant="contained"
                    size="small"
                    sx={{
                      width: { xs: "100%", sm: "auto" },
                      minWidth: { sm: 116 },
                      minHeight: 42,
                      borderRadius: 2.5,
                      px: 3,
                      fontWeight: 800,
                      background: "linear-gradient(135deg, #214CCB 0%, #142F91 100%)",
                      boxShadow: "0 5px 14px rgba(23, 61, 168, 0.24)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #193FAF 0%, #102777 100%)",
                      },
                    }}
                  >
                    {t("public.hero.findService")}
                  </Button>
                }
              />
            </Box>
          </Stack>
        </Box>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 }, px: { xs: 2, sm: 3 } }}>
        <Stack spacing={{ xs: 3.5, md: 5 }}>
          <Box component="section" aria-labelledby="categories">
            <SectionHeader
              id="categories"
              title={t("public.categories.title")}
              subtitle={t("public.categories.subtitle")}
            />
            {categories.isPending ? <LoadingState /> : null}
            {categories.isError && !categories.usingMock ? (
              <ErrorAlert error={categories.error} />
            ) : null}
            {!categories.isPending && categories.items.length === 0 ? (
              <EmptyState title={t("public.categories.empty")} illustration="search" />
            ) : null}
            {categories.items.length > 0 ? (
              <CategoryGrid categories={categories.items} onSelect={selectCategory} />
            ) : null}
          </Box>

          <Box component="section" aria-labelledby="featured-professionals">
            <SectionHeader
              id="featured-professionals"
              title={t("public.pros.title")}
              subtitle={t("public.pros.subtitle")}
            />
            {professionals.isPending ? <LoadingState /> : null}
            {professionals.isError ? <ErrorAlert error={professionals.error} /> : null}
            {!professionals.isPending && (professionals.data?.length ?? 0) === 0 ? (
              <EmptyState title={t("public.pros.empty")} />
            ) : null}
            {professionals.data && professionals.data.length > 0 ? (
              <Box
                sx={{
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: { xs: "repeat(1, minmax(0, 1fr))", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(4, minmax(0, 1fr))" },
                }}
              >
                {professionals.data.map((professional) => (
                  <ProfessionalCard
                    key={professional.id}
                    professional={professional}
                    onStartRequest={() => goFind()}
                  />
                ))}
              </Box>
            ) : null}
          </Box>

          <Box component="section" aria-labelledby="why-matchi">
            <SectionHeader id="why-matchi" title={t("public.why.title")} subtitle={t("public.why.subtitle")} />
            <TrustSection
              items={TRUST_ITEMS.map((item) => ({
                title: t(item.title),
                body: t(item.body),
              }))}
            />
          </Box>

          <Box component="section" aria-labelledby="how-it-works">
            <SectionHeader
              id="how-it-works"
              title={t("public.how.title")}
              subtitle={t("public.how.subtitle")}
            />
            <Box
              sx={{
                display: "grid",
                gap: { xs: 2, md: 2.5 },
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" },
              }}
            >
              {HOW_STEPS.map((step, index) => (
                <StepCard
                  key={step.title}
                  step={index + 1}
                  title={t(step.title)}
                  body={t(step.body)}
                  showConnector={index < HOW_STEPS.length - 1}
                />
              ))}
            </Box>
          </Box>

          <Box id="for-professionals">
            <CtaSection
              title={t("public.cta.title")}
              body={`${t("public.cta.body")} ${t("public.cta.joinHint")}`}
              primaryLabel={t("public.cta.find")}
              secondaryLabel={t("public.cta.join")}
              onPrimary={() => goFind()}
              onSecondary={goJoin}
            />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
