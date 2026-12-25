import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {distances9Deck} from "@/lib/public-s9-large-and-small-distances-deck";

export const metadata:Metadata={
  title:distances9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Explore light travel, thin layers and comparisons between distances in nanometres through terametres.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={distances9Deck}/>;
}
