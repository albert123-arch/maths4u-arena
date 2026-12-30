import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2HyperbolicIntegrationDeck} from "@/lib/public-fp2-hyperbolic-integration-deck";

export const metadata:Metadata={
  title:fp2HyperbolicIntegrationDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Integrate hyperbolic functions using reverse differentiation, logarithmic forms and identities. Explore signed areas and check exact values.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2HyperbolicIntegrationDeck}/>;
}
