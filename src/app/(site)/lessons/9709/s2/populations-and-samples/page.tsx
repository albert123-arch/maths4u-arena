import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2PopulationsDeck as deck} from "@/lib/public-s2-populations-and-samples-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Use a numbered sampling frame, read random labels, compare selection chances and investigate why sample means vary.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
