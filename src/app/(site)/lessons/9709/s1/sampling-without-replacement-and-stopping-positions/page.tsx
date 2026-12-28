import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1SamplingPositionsDeck} from "@/lib/public-s1-sampling-positions-deck";

export const metadata:Metadata={
  title:s1SamplingPositionsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Compare physical subsets, first and last marked positions and conditional distributions, with exact counts, means and variances.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1SamplingPositionsDeck}/>;
}
