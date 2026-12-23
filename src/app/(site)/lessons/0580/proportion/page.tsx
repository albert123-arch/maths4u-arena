import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {proportionDeck} from "@/lib/public-proportion-deck";

export const metadata:Metadata={
  title:proportionDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Test unit prices, work with conversion graphs and recipes, and solve fixed-work problems by comparing products.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={proportionDeck}/>;
}
