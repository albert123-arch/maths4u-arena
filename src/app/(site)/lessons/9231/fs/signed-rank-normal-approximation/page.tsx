import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fsNonparamSignedNormalDeck} from "@/lib/public-fs-signed-rank-normal-approximation-deck";

export const metadata:Metadata={
  title:fsNonparamSignedNormalDeck.name+" · 9231 Further Probability and Statistics | Maths4U Arena",
  description:"Build the mean and variance of a signed-rank sum from individual ranks, apply continuity corrections and compare one-sided and two-sided normal probabilities.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fsNonparamSignedNormalDeck}/>;
}
