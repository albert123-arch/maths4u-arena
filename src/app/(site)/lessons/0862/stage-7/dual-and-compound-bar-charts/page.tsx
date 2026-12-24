import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {pairedChartsDeck} from "@/lib/public-s7-dual-and-compound-bar-charts-deck";

export const metadata:Metadata={
  title:pairedChartsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Switch between paired and stacked bars, read segments, check a data table and compare counts with shares.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={pairedChartsDeck}/>;
}
