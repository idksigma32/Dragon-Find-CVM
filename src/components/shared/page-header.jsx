import { Box, Stack, Typography } from "@mui/material";

export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <Stack direction={{ xs: "column", md: "row" }} sx={{ justifyContent: "space-between", gap: 2, mb: 4 }}>
      <Box>
        {eyebrow && <Typography variant="overline" color="primary">{sentenceCase(eyebrow)}</Typography>}
        <Typography variant="h3">{title}</Typography>
        {description && <Typography color="text.secondary" sx={{ mt: 1 }}>{description}</Typography>}
      </Box>
      {actions && <Stack direction="row" sx={{ gap: 1, alignItems: "center" }}>{actions}</Stack>}
    </Stack>
  );
}

// Callers pass all-caps eyebrows; the design uses sentence case.
const sentenceCase = (text) => text.charAt(0) + text.slice(1).toLowerCase();
