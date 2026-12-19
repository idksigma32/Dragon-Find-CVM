"use client";
import Link from "next/link";
import { ArrowForward, Search } from "@mui/icons-material";
import { Box, Button, Card, Container, Grid, Stack, TextField, Typography } from "@mui/material";
import { ExpandableItemCard } from "@/components/items/expandable-item-card";
import { useMockData } from "@/lib/mock-store";

const steps = [
  { title: "Search or report", text: "Browse what others have found, or quickly report something you've lost." },
  { title: "Connect safely", text: "Send a claim with details only the real owner would know." },
  { title: "Get reunited", text: "Coordinate a safe pickup with your school." },
];

export default function Home() {
  const { items } = useMockData();
  const visibleItems = items.filter((item) => !item.hidden).slice(0, 4);
  return (
    <Box>
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        <Typography variant="h2" component="h1" className="text-balance" sx={{ fontSize: { xs: "2.5rem", md: "3.75rem" } }}>Lost something? Let's find it.</Typography>
        <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 560 }}>Search what has turned up around school, or tell us what you lost or found.</Typography>
        <Stack component="form" action="/browse" direction="row" spacing={1} sx={{ mt: 4, maxWidth: 560 }}>
          <TextField fullWidth name="q" label="Search items" placeholder="Water bottle, library..." />
          <Button type="submit" variant="contained" startIcon={<Search />}>Search</Button>
        </Stack>
        <Stack direction="row" spacing={2} useFlexGap sx={{ mt: 2, flexWrap: "wrap" }}>
          <Button component={Link} href="/report?type=lost" variant="outlined" size="large">I lost something</Button>
          <Button component={Link} href="/report?type=found" variant="outlined" size="large">I found something</Button>
        </Stack>
      </Container>

      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "end", mb: 3 }}>
          <Typography variant="h4" component="h2">Recently reported</Typography>
          <Button component={Link} href="/browse" endIcon={<ArrowForward />}>View all</Button>
        </Stack>
        {visibleItems.length
          ? <Grid container spacing={3}>{visibleItems.map((item) => <Grid key={item.id} size={{ xs: 12, sm: 6, lg: 3 }}><ExpandableItemCard item={item} /></Grid>)}</Grid>
          : <Card sx={{ p: 5 }}><Typography color="text.secondary">No public reports yet.</Typography></Card>}

        <Typography variant="h5" component="h2" sx={{ mt: 8, mb: 3 }}>How FindIt works</Typography>
        <Grid container spacing={3}>
          {steps.map(({ title, text }, i) => (
            <Grid key={title} size={{ xs: 12, md: 4 }}>
              <Typography sx={{ fontWeight: 700 }}>{i + 1}. {title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{text}</Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
