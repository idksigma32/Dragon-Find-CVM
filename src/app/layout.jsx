import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import { AppShell } from "@/components/app-shell";
import { MuiThemeProvider } from "@/components/mui-theme-provider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import "./globals.css";

const heading = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heading" });
const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body" });
export const metadata = { title: "FindIt — School Lost & Found", description: "A simpler way to reconnect students with their lost belongings." };
export default function RootLayout({ children }) {
  return <html lang="en"><body className={`${heading.variable} ${body.variable}`}><AppRouterCacheProvider options={{ enableCssLayer: true }}><MuiThemeProvider><AppShell>{children}</AppShell></MuiThemeProvider></AppRouterCacheProvider></body></html>;
}
