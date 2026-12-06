import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";

export const metadata: Metadata = {
  title: "Shop — HanuMade Studio",
  description: "Thirty-six editions on seven shelves: family keepsake journals, coloring books, planners, journals, workbooks, spreadsheets and templates.",
  alternates: { canonical: "/shop/" },
  openGraph: { title: "Shop — HanuMade Studio", url: "/shop/" },
};

export default function ShopPage() {
  return <ShopView />;
}
