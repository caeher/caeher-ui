import { AiSuggestions } from "@caeher/ui"

export default function AiSuggestionsScroll() {
  return (
    <AiSuggestions
      scroll
      className="w-full max-w-sm"
      items={["Resume la conversación", "Traduce al inglés", "Hazlo más corto", "Explícalo como a un niño", "Dame un ejemplo"]}
    />
  )
}
