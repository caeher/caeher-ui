import * as React from "react"
import { RatingField } from "@caeher/ui"

export default function RatingFieldBasic() {
  const [rating, setRating] = React.useState(3)
  return (
    <div className="grid gap-5">
      <RatingField label="Valoración" value={rating} onValueChange={setRating} hint={`${rating} de 5`} />
      <RatingField label="Dificultad" defaultValue={7} max={10} clearable={false} />
    </div>
  )
}
