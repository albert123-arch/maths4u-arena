import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2MixedIntegrationDeck} from "@/lib/public-fp2-integration-mixed-examination-problems-deck";

export const metadata:Metadata={
  title:fp2MixedIntegrationDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Choose and justify a method for linked integrals, reductions, arc lengths, surfaces and sum limits in five interactive investigations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2MixedIntegrationDeck}/>;
}
