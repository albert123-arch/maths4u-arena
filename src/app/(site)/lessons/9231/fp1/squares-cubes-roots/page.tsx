import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1RootsPowersDeck} from "@/lib/public-fp1-squares-cubes-roots-deck";

export const metadata:Metadata={
  title:fp1RootsPowersDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Construct equations whose roots are squares or cubes. Experiment with repeated values, eliminate a variable and compute higher power sums.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1RootsPowersDeck}/>;
}
