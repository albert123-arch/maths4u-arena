import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {chartsDeck} from "@/lib/public-charts-deck";

export const metadata:Metadata={
  title:chartsDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Draw pictograms, bar charts and pie charts. Read a time series, compare proportions and test claims using data.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={chartsDeck}/>;
}
