import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicDefinitionsDeck} from "@/lib/public-fp2-exponential-definitions-deck";

export const metadata:Metadata={
  title:fp2HyperbolicDefinitionsDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Explore six hyperbolic functions, exact logarithmic inputs, reciprocal restrictions and combinations of exponentials.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicDefinitionsDeck}/>;
}
