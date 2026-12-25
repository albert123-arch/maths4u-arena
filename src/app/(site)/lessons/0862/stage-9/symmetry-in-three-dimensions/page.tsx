import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {mirrorPlanes9Deck} from "@/lib/public-s9-symmetry-in-three-dimensions-deck";

export const metadata:Metadata={
  title:mirrorPlanes9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Turn prisms, pyramids and curved solids. Build a three-dimensional staircase and test each mirror plane by reflecting its cube centres.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={mirrorPlanes9Deck}/>;
}
