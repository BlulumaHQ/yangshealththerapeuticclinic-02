import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/home";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => homeHead("Yang's Health Therapeutic Clinic 百医堂 | Acupuncture & RMT in Richmond, BC"),
  component: Home,
});
