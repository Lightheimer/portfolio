import "../globals.css";
import { RootShell, rootMetadata, rootViewport } from "@/components/site/root-shell";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>;
}
