import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {furtherDecimal9Deck} from "@/lib/public-s9-further-multiplication-and-division-deck";

export const metadata:Metadata={
  title:furtherDecimal9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Build lattice products, rank decimal operations and use exact quotients to choose a cutting layout or check a fuel budget.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={furtherDecimal9Deck}/>;
}
