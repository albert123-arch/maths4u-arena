import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {grouped9Deck} from "@/lib/public-s9-analysing-and-comparing-grouped-data-deck";

export const metadata:Metadata={
  title:grouped9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Regroup shoe sizes, find median classes and midpoint estimates, compare samples and reconstruct missing frequencies in interactive tables.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={grouped9Deck}/>;
}
