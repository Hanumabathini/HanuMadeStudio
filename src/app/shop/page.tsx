import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";

export const metadata: Metadata = {
  title: "Shop — Hanumade Studio",
  description: "Thirty editions on six shelves: coloring books, planners, journals, workbooks, spreadsheets and templates.",
};

export default function ShopPage() {
  return <ShopView />;
}
