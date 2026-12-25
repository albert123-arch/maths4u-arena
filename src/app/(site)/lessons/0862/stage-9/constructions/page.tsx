import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {arcs9Deck} from "@/lib/public-s9-constructions-deck";

export const metadata:Metadata={
  title:arcs9Deck.name+" · Stage 9 Mathematics 0862 | Maths4U Arena",
  description:"Replay compass and straightedge constructions, recover a circle centre and inscribe four regular polygons.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={arcs9Deck}/>;
}
