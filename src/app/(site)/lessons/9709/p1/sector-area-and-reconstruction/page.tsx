import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1SectorAreaDeck} from "@/lib/public-p1-sector-area-deck";

export const metadata:Metadata={
  title:p1SectorAreaDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Derive the two sector area formulas, compare different scales and use a fixed perimeter to reconstruct a sector and test possible radii.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1SectorAreaDeck}/>;
}
