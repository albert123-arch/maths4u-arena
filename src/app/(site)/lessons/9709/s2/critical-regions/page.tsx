import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2RegionsDeck as deck} from "@/lib/public-s2-critical-regions-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Find inclusive critical boundaries, compare nominal and actual levels and write a decision about a fault rate.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
