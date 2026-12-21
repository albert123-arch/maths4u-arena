import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {standardDeck} from "@/lib/public-standard-deck";

export const metadata:Metadata={
  title:standardDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Move digits along a place-value chart, rewrite powers of ten, estimate orders of magnitude and calculate with large and small numbers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={standardDeck}/>;
}
