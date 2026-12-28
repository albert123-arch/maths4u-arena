import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1CumulativeDeck} from "@/lib/public-s1-cumulative-deck";

export const metadata:Metadata={
  title:s1CumulativeDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Build cumulative plots and trace counts, intervals, quartile positions and inverse percentiles on a grouped distribution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1CumulativeDeck}/>;
}
