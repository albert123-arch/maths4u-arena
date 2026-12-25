import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {triangularVolume8Deck} from "@/lib/public-s8-calculating-the-volume-of-triangular-prisms-deck";

export const metadata:Metadata={
  title:triangularVolume8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore triangular cross-sections, rotate a roof model and choose dimensions for a target volume.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={triangularVolume8Deck}/>;
}
