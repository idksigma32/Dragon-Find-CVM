import { Box, Stack, Typography } from "@mui/material";

export const claimTagCardSx = { borderTop: "6px solid", borderTopColor: "secondary.main" };

// Punched hole plus a short tag number taken from the end of the item id.
export function ClaimTag({ id }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
      <Box aria-hidden sx={{ width: 14, height: 14, borderRadius: "50%", bgcolor: "background.default", border: "2px solid", borderColor: "secondary.main" }} />
      <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "var(--font-heading), Arial, sans-serif", fontWeight: 700 }}>
        Tag {id.split("-").pop().slice(-4).padStart(4, "0").toUpperCase()}
      </Typography>
    </Stack>
  );
}
