import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {percentagesDeck} from "@/lib/public-percentages-deck";

export const metadata:Metadata={
  title:percentagesDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Connect fractions, decimals and percentages. Compare changes and percentage points, recover an original value, and investigate simple and compound interest.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={percentagesDeck}/>;
}
