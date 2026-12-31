import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp2PolynomialExponentialPIDeck} from "@/lib/public-fp2-polynomial-exponential-particular-integrals-deck";

export const metadata:Metadata={
  title:fp2PolynomialExponentialPIDeck.name+" · 9231 Further Pure Mathematics 2 | Maths4U Arena",
  description:"Select and verify polynomial and exponential particular integrals. Explore what changes when a complementary term is added to a forced solution.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp2PolynomialExponentialPIDeck}/>;
}
