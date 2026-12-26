import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amPolynomialRootsDeck} from "@/lib/public-am-polynomial-roots-deck";

export const metadata:Metadata={
  title:amPolynomialRootsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Combine polynomials, multiply linear factors and connect the roots of a quadratic or cubic to the factors of its expression.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amPolynomialRootsDeck}/>;
}
