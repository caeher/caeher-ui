import { Button } from "@caeher/ui"

export default function ButtonAsChild() {
  return (
    <Button asChild variant="outline">
      <a href="https://github.com/caeher/caeher-ui" target="_blank" rel="noreferrer">
        Ver en GitHub
      </a>
    </Button>
  )
}
