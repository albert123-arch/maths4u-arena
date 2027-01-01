import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2DensityAreaDeck as deck} from "@/lib/public-s2-probability-density-and-total-area-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Explore probability density, non-negative curves and unit area. Recover a normalising constant or endpoint by integration.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
