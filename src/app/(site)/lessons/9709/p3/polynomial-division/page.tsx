import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3PolynomialDivisionDeck} from "@/lib/public-p3-polynomial-division-deck";

export const metadata:Metadata={
  title:p3PolynomialDivisionDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Divide by linear and quadratic polynomials, test the division identity and repair an oversized remainder.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3PolynomialDivisionDeck}/>;
}
