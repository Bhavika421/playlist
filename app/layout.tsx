import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata={title:"Nostalgia Radio",description:"A late-night nostalgia radio station powered by Spotify."};
export const viewport: Viewport={viewportFit:"cover"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}<Analytics/><SpeedInsights/></body></html>}
