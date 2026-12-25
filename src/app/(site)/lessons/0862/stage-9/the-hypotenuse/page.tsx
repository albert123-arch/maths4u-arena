import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {hypotenuse9Deck} from "@/lib/public-s9-the-hypotenuse-deck";

export const metadata:Metadata={
  title:hypotenuse9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Find direct distances, test Pythagorean triples and uncover right triangles in fields and semicircles.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={hypotenuse9Deck}/>;
}
