import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamSignDeck} from "@/lib/public-fs-single-sample-sign-tests-deck";

export const metadata:Metadata={
  title:fsNonparamSignDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Run exact single-sample sign tests, choose the alternative in advance and check attainable significance levels by counting sign patterns.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamSignDeck}/>;
}
