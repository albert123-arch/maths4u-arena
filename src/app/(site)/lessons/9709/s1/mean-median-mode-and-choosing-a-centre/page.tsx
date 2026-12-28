import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1CentresDeck} from "@/lib/public-s1-centres-deck";

export const metadata:Metadata={
  title:s1CentresDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Balance distances, order a sample, identify tied modes, compare histogram densities and test how a single value affects a centre.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1CentresDeck}/>;
}
