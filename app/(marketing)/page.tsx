import type { Metadata } from "next"
import { Features } from "@/components/landing/Features"
import { Hero } from "@/components/landing/Hero"
import { Problem } from "@/components/landing/Problem"
import { SystemSpec } from "@/components/landing/SystemSpec"

export const metadata: Metadata = {
  title: { absolute: "RevalAI · Deterministic guardrails for AI-generated code" },
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <SystemSpec />
      <Problem />
      <Features />
    </>
  )
}
