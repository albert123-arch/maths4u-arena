import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {pieCharts8Deck} from "@/lib/public-s8-pie-charts-deck";

export const metadata:Metadata={
  title:pieCharts8Deck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Compare the same categories in two surveys, calculate sector angles and reconstruct missing totals from one known sector.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={pieCharts8Deck}/>;
}
