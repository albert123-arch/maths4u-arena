import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {areaTrapezium8Deck} from "@/lib/public-s8-the-area-of-a-parallelogram-and-a-trapezium-deck";

export const metadata:Metadata={
  title:areaTrapezium8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Move a triangle, join a rotated copy and find the mean width to explain two area formulas and solve for missing lengths.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={areaTrapezium8Deck}/>;
}
