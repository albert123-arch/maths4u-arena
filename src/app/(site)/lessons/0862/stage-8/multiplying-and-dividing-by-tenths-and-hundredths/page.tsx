import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {tenthsAndHundredthsDeck} from "@/lib/public-s8-multiplying-and-dividing-by-tenths-and-hundredths-deck";

export const metadata:Metadata={
  title:tenthsAndHundredthsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Explore place values and count tenths and hundredths. Test scale changes, combine operations and check the results by reversing.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={tenthsAndHundredthsDeck}/>;
}
