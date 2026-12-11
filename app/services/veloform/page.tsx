import type { Metadata } from "next"
import VeloformPage from "./veloform-page"

export const metadata: Metadata = {
  title: "Veloform | Secure Self-Service Banking Pavilions",
  description:
    "Secure, mobile self-service pavilions for banks and savings banks, designed and produced by Veloform.",
}

export default function Page() {
  return <VeloformPage />
}
