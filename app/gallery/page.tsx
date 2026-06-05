import type { Metadata } from "next";
import GalleryContent from "./GalleryContent";

export const metadata: Metadata = {
  title: "Gallery | Studio One Hair Manchester",
  description:
    "Browse our portfolio of hair transformations — balayage, cuts, bridal styling and more at Studio One Hair, Manchester.",
};

export default function GalleryPage() {
  return <GalleryContent />;
}
