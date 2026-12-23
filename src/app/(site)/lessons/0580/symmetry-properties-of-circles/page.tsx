import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {circleSymmetryDeck} from "@/lib/public-circle-symmetry-deck";

export const metadata:Metadata={
  title:circleSymmetryDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Explore equal chords, perpendicular bisectors and pairs of tangents. Recover a circular arc’s radius with interactive 0580 Extended diagrams.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={circleSymmetryDeck}/>;
}
