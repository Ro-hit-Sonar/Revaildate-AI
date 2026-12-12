import type { Metadata } from "next"
import { AiReview } from "@/components/landing/AiReview"
import { Cli } from "@/components/landing/Cli"
import { Features } from "@/components/landing/Features"
import { FinalCta } from "@/components/landing/FinalCta"
import { Hero } from "@/components/landing/Hero"
import { Problem } from "@/components/landing/Problem"
import { SystemSpec } from "@/components/landing/SystemSpec"
import { TokenBudget } from "@/components/landing/TokenBudget"
import { WorksWith } from "@/components/landing/WorksWith"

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
      <Cli />
      <TokenBudget />
      <AiReview />
      <WorksWith />
      <FinalCta />
    </>
  )
}
