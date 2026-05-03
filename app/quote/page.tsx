import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Free moving quote in 90 seconds. We'll respond within 2 business hours, no pressure.",
};

export default function QuotePage() {
  return <QuoteForm />;
}
