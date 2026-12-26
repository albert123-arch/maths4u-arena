import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amAmplitudePeriodDeck} from "@/lib/public-am-amplitude-period-deck";

export const metadata:Metadata={
  title:amAmplitudePeriodDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Test a repeating pattern and compare the amplitude and period of related sine, cosine and tangent graphs in degrees and radians.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amAmplitudePeriodDeck}/>;
}
