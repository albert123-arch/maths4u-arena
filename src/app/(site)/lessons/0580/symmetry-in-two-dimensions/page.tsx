import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {planeSymmetryDeck} from "@/lib/public-plane-symmetry-deck";

export const metadata:Metadata={
  title:planeSymmetryDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Test mirror lines, unfold paper patterns and find matching rotations on original interactive 0580 Core and Extended diagrams.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={planeSymmetryDeck}/>;
}
