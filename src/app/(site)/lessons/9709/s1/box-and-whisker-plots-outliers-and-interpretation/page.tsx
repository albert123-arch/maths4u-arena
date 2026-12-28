import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1BoxPlotsDeck} from "@/lib/public-s1-box-plots-deck";

export const metadata:Metadata={
  title:s1BoxPlotsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Read and draw box plots, check outlier fences, compare samples and test what a five-number summary leaves unknown.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1BoxPlotsDeck}/>;
}
