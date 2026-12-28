import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1SampleSpacesDeck} from "@/lib/public-s1-sample-spaces-deck";

export const metadata:Metadata={
  title:s1SampleSpacesDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Compare ordered outcomes and weighted spins, test a die in 120 and 600 rolls, and distinguish independent and exclusive events.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1SampleSpacesDeck}/>;
}
