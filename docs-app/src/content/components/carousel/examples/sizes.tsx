import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@caeher/ui"

export default function CarouselSizes() {
  return (
    <Carousel opts={{ align: "start" }} className="w-full max-w-md">
      <CarouselContent>
        {Array.from({ length: 6 }, (_, i) => (
          <CarouselItem key={i} className="basis-1/2 sm:basis-1/3">
            <Card>
              <CardContent className="flex aspect-square items-center justify-center">
                <span className="text-2xl text-foreground">{i + 1}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
