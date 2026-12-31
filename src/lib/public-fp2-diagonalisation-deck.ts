import {advancedLessons} from "./public-advanced-lessons";
import type {FP2DiagonalisationModel} from "./public-fp2-diagonalisation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2DiagonalisationModel>();
const a="fp2DiagonalisationColumns",b="fp2DiagonalisationOrder",c="fp2DiagonalisationScale",d="fp2DiagonalisationRebuild",e="fp2DiagonalisationThree";
const start=(...v:number[])=>[...v,0];

section("See the columns of a product",undefined,10,[1,2,4],
  "A matrix Q can be written as a list of columns. In ~AQ~, A acts on each column separately. In ~QD~, right multiplication by a diagonal D scales each column of Q by the corresponding entry of D. These two products agree exactly when each column satisfies its own eigenvalue equation.",
  ["One product in two ways","Take ~A=\\begin{pmatrix}4&-2\\\\1&1\\end{pmatrix}~. The columns ~\\mathbf u=(1,1)^T~ and ~\\mathbf v=(2,1)^T~ give ~A\\mathbf u=(2,2)^T~ and ~A\\mathbf v=(6,3)^T~. Thus ~Q=(\\mathbf u\\ \\mathbf v)~ and ~D=\\operatorname{diag}(2,3)~ give ~AQ=QD=\\begin{pmatrix}2&6\\\\2&3\\end{pmatrix}~."]);
ask("Multiply one column","For ~A=\\begin{pmatrix}4&-2\\\\1&1\\end{pmatrix}~ and ~Q=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}~, give column two of ~AQ~.",
  a,start(1,0),[6,3],"Choose the second column of Q before multiplying.",
  "Its entries are 2 and 1. The first row gives ~4(2)-2(1)=6~.",
  "Row two gives ~2+1=3~, so the column is ~(6,3)^T~.","ordered");
ask("Identify the scale","The first column of Q is ~(2,-3)^T~. The first column of ~AQ~ is ~(-8,12)^T~. Find the first entry of the diagonal D if ~AQ=QD~.",
  a,start(2,0),-4,"Compare each coordinate with the same input coordinate.",
  "From the top coordinate ~2d=-8~, so ~d=-4~.",
  "The lower coordinate confirms it since ~(-3)(-4)=12~.");
ask("Columns or rows?","If ~D=\\operatorname{diag}(2,5)~, how does right multiplication by D change a two-by-two matrix Q?",
  a,start(2,1),"It scales its columns by 2 and 5","Apply the product to the first coordinate vector.",
  "Column one of ~QD~ is Q times ~(2,0)^T~, twice column one of Q.",
  "Column two is Q times ~(0,5)^T~, five times column two of Q.",["It scales its rows by 2 and 5","It adds 2 and 5 to diagonal entries","It scales its columns by 2 and 5"]);
ask("Fill an unknown entry","The column ~(1,k)^T~ has eigenvalue 3 for ~A=\\begin{pmatrix}4&-2\\\\1&1\\end{pmatrix}~. Find k.",
  a,start(1,1),"1/2","Equate the first components before checking the second.",
  "The first equation gives ~4-2k=3~, hence ~k=1/2~.",
  "The second gives ~1+k=3k~, also satisfied by ~1/2~.");
ask("A residual column","Column one of Q is ~(3,1)^T~ and column one of ~AQ~ is ~(8,3)^T~. Give column one of ~AQ-QD~ when ~D=\\operatorname{diag}(3,5)~.",
  a,start(2,0),[-1,0],"Compute the target column first.",
  "The target is ~3(3,1)^T=(9,3)^T~.",
  "Subtracting from the actual image gives ~(-1,0)^T~, so the proposed pairing fails.","ordered");

section("Build Q and D in matching order",undefined,10,[6,7,9,10],
  "Find the characteristic roots and a non-zero vector for each. Eigenvectors for distinct eigenvalues are independent. Put them into Q as columns and put the corresponding values down the diagonal of D in exactly the same order. The order is yours to choose, provided the pairs stay together.",
  ["Start from a matrix","For ~A=\\begin{pmatrix}4&-2\\\\1&1\\end{pmatrix}~, ~\\det(A-tI)=(4-t)(1-t)+2=(t-2)(t-3)~. For 3 the second equation gives ~x=2y~. For 2 it gives ~x=y~. Choosing ~y=1~ gives ~Q=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}~ and ~D=\\operatorname{diag}(3,2)~. Its columns give ~AQ=QD=\\begin{pmatrix}6&2\\\\3&2\\end{pmatrix}~."]);
ask("Factor before pairing","Find the eigenvalues of ~A=\\begin{pmatrix}5&2\\\\2&2\\end{pmatrix}~ in increasing order.",
  b,start(1,0),[1,6],"Expand ~\\det(A-tI)~.",
  "The determinant is ~(5-t)(2-t)-4=t^2-7t+6~.",
  "Factor as ~(t-1)(t-6)~ to get 1 and 6.","ordered");
ask("Complete a basis","For ~A=\\begin{pmatrix}5&2\\\\2&2\\end{pmatrix}~, choose ~D=\\operatorname{diag}(6,1)~. Give the first column of Q if its second component is 1.",
  b,start(2,1),[2,1],"Use the first diagonal value.",
  "For 6 the second equation reads ~2x+2=6~, giving ~x=2~.",
  "The first gives ~5(2)+2=12=6(2)~, so use ~(2,1)^T~.","ordered");
ask("A second direction","For ~A=\\begin{pmatrix}5&2\\\\2&2\\end{pmatrix}~, give an eigenvector for 1 whose first coordinate is 1.",
  b,start(1,1),[1,-2],"Solve the first row of ~A-I~.",
  "The equation ~4+2y=0~ gives ~y=-2~.",
  "Row two gives ~2-4=-2~, as required for ~(1,-2)^T~.","ordered");
ask("Read the order from Q","For ~A=\\begin{pmatrix}5&2\\\\2&2\\end{pmatrix}~ and ~Q=\\begin{pmatrix}1&2\\\\-2&1\\end{pmatrix}~, give the diagonal of D in order so that ~AQ=QD~.",
  b,start(2,0),[1,6],"Apply A to each column in turn.",
  "The first column maps to ~(1,-2)^T~, unchanged.",
  "The second maps to ~(12,6)^T~, six times itself. Write 1 then 6.","ordered");
ask("A new column order","The columns of Q correspond in order to ~D=\\operatorname{diag}(-3,2,7)~. If the new order is column three, then one, then two, give the new diagonal in order.",
  b,start(1,0),[7,-3,2],"Move each eigenvalue with its column.",
  "Column three brings 7 to the first position.",
  "Columns one and two bring ~-3~ and 2 into the remaining positions.","ordered");

section("Establish invertibility",undefined,11,[11,12,14,15],
  "A diagonalisation needs an invertible Q. Distinct eigenvalues give independent eigenvectors, and scaling any column by a non-zero factor preserves this property. A zero column can pass the product test while destroying invertibility. Check the determinant before multiplying by the inverse.",
  ["Separate two conditions","Set ~Q=\\begin{pmatrix}1&2s\\\\1&s\\end{pmatrix}~ with ~A=\\begin{pmatrix}4&-2\\\\1&1\\end{pmatrix}~ and ~D=\\operatorname{diag}(2,3)~. We have ~AQ=QD~ for every s because each side has columns ~(2,2)^T~ and ~(6s,3s)^T~. But ~\\det Q=-s~. Exactly the choice ~s=0~ prevents diagonalisation with this Q."]);
ask("Measure independence","Find ~\\det Q~ for ~Q=\\begin{pmatrix}1&6\\\\1&3\\end{pmatrix}~.",
  c,start(2,0),-3,"Use the difference of diagonal products.",
  "The main diagonal product is 3.",
  "Subtract 6 to obtain ~-3~, which is non-zero.");
ask("The missing condition","Suppose ~AQ=QD~ for a diagonal D and Q has one zero column. What prevents the deduction ~A=QDQ^{-1}~?",
  c,start(1,0),"Q is singular","Check whether the columns of Q are independent.",
  "Multiplying a zero column gives zero on either side.",
  "The zero column makes the determinant of Q zero, so the required inverse does not exist.",["Q is singular","D must be singular","A must have a zero row"]);
ask("Find a forbidden value","A proposed basis matrix is ~Q=\\begin{pmatrix}3&k\\\\-2&4\\end{pmatrix}~. Which k makes this matrix singular?",
  c,start(4,1),-6,"Put its determinant equal to zero.",
  "The determinant is ~12+2k~.",
  "This vanishes at ~k=-6~, when the second column is minus twice the first.");
ask("A new representative","An eigenvector for 7 is ~(3,-2)^T~. Replace it by the multiple with first component ~-9~. Give the new second component and the corresponding entry of D in that order.",
  c,start(3,0),[6,7],"Rescale the vector while keeping its eigenvalue.",
  "The multiplier is ~-3~, giving second component ~(-3)(-2)=6~.",
  "Linearity gives the same eigenvalue 7. The pair of requested numbers is ~6,7~.","ordered");
ask("Check an inverse","Give the first row of ~Q^{-1}~ for ~Q=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}~.",
  c,start(0,0),[-1,2],"Form the adjugate and divide by the determinant.",
  "The determinant is ~-1~ and the first adjugate row is ~(1,-2)~.",
  "Divide by ~-1~ to obtain ~(-1,2)~.","ordered");

section("Reconstruct the original matrix",undefined,10,[16,17,19],
  "From ~AQ=QD~ multiply on the right by ~Q^{-1}~ to get ~A=QDQ^{-1}~. Multiplying the original equation on the left by ~Q^{-1}~ gives ~Q^{-1}AQ=D~. The first formula recovers A. The second gives the matrix of the transformation in eigenvector coordinates.",
  ["Use the inverse last","Take ~Q=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}~ and ~D=\\operatorname{diag}(2,3)~. Then ~QD=\\begin{pmatrix}2&6\\\\2&3\\end{pmatrix}~ and ~Q^{-1}=\\begin{pmatrix}-1&2\\\\1&-1\\end{pmatrix}~. The first row of the product is ~(-2+6,4-6)=(4,-2)~. The second is ~(-2+3,4-3)=(1,1)~. This recovers ~A=\\begin{pmatrix}4&-2\\\\1&1\\end{pmatrix}~."]);
ask("Choose the correct side","Starting from ~AQ=QD~ with invertible Q, which operation immediately isolates A?",
  d,start(2,0),"Multiply both sides on the right by the inverse of Q","Find where the cancelling pair must occur.",
  "The left side ends in Q. It must become ~AQQ^{-1}~.",
  "Multiplication on the right gives ~A=QDQ^{-1}~.",["Multiply both sides on the left by the inverse of Q","Multiply both sides on the right by the inverse of Q","Multiply both sides on the right by Q"]);
ask("Prepare the left factor","If ~Q=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}~ and ~D=\\operatorname{diag}(3,2)~, give the top row of ~QD~.",
  d,start(1,1),[3,4],"Scale columns separately.",
  "The first entry is ~1(3)=3~.",
  "The second is ~2(2)=4~, so the row is ~(3,4)~.","ordered");
ask("Recover a single entry","Given ~QD=\\begin{pmatrix}3&4\\\\3&2\\end{pmatrix}~ and ~Q^{-1}=\\begin{pmatrix}-1&2\\\\1&-1\\end{pmatrix}~, find entry ~a_{21}~ of ~A=QDQ^{-1}~.",
  d,start(3,0),-1,"Select row two and column one of the two factors.",
  "Use the row ~(3,2)~ and the column ~(-1,1)^T~.",
  "Their scalar product is ~-3+2=-1~.");
ask("Reconstruct by rows","For ~Q=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}~ and ~D=\\operatorname{diag}(-1,4)~, give the top row of ~A=QDQ^{-1}~.",
  d,start(4,0),[-1,5],"Find the inverse of the triangular Q.",
  "The top row of ~QD~ is ~(-1,4)~ and ~Q^{-1}=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}~.",
  "Multiplication gives ~(-1,1+4)=(-1,5)~.","ordered");
ask("Return to eigenvector coordinates","If ~A=QDQ^{-1}~ and ~D=\\operatorname{diag}(3,2)~, give the diagonal of ~Q^{-1}AQ~ in order.",
  d,start(3,1),[3,2],"Substitute for A and keep the factors in order.",
  "The product becomes ~Q^{-1}QDQ^{-1}Q~.",
  "Each adjacent inverse pair gives I, leaving D with entries 3 and 2.","ordered");

section("Diagonalise in three dimensions",undefined,12,[21,22,24,26],
  "Match three independent columns with the three diagonal entries. For triangular A the diagonal gives the roots immediately. Solve each shifted system separately, then check ~AQ=QD~ by columns. For a general matrix use the characteristic equation to obtain the roots first.",
  ["A triangular example","Take ~T=\\begin{pmatrix}2&1&0\\\\0&3&2\\\\0&0&5\\end{pmatrix}~. For eigenvalue t the equations include ~y=(t-2)x~ and ~2z=(t-3)y~. With ~x=1~ the roots 2, 3 and 5 give columns ~(1,0,0)^T,(1,1,0)^T,(1,3,3)^T~. Their matrix Q has determinant 3. The images are ~(2,0,0)^T,(3,3,0)^T,(5,15,15)^T~, confirming ~T=Q\\operatorname{diag}(2,3,5)Q^{-1}~."]);
ask("Choose the diagonal","For ~T=\\begin{pmatrix}2&1&0\\\\0&3&2\\\\0&0&5\\end{pmatrix}~, give the diagonal of D in increasing order.",
  e,start(1,0),[2,3,5],"Look at the form of ~T-tI~.",
  "The determinant is ~(2-t)(3-t)(5-t)~.",
  "The three roots in order are 2, 3 and 5.","ordered");
ask("Supply a third column","For ~T=\\begin{pmatrix}2&1&0\\\\0&3&2\\\\0&0&5\\end{pmatrix}~ give a column for eigenvalue 5 with first component 2.",
  e,start(3,0),[2,6,6],"Solve the first and second rows of ~T-5I~.",
  "The first row gives ~y=3x=6~.",
  "The second gives ~2z=2y~, hence ~z=6~. Row three is automatic.","ordered");
ask("Validate three columns","Find the determinant of ~Q=\\begin{pmatrix}1&1&1\\\\0&1&3\\\\0&0&3\\end{pmatrix}~.",
  e,start(2,1),3,"The zeros below the diagonal simplify the product.",
  "For this triangular matrix the determinant is the product of its diagonal entries.",
  "This gives ~1(1)(3)=3~, so the columns form a basis.");
ask("Move a scale","~D=\\operatorname{diag}(2,3,5)~. Give the new diagonal if column two of Q is moved to the end and the other two columns keep their relative order.",
  e,start(3,1),[2,5,3],"Write out the new column indices.",
  "The order is now one, three, two.",
  "Copying the associated values gives 2, 5 and 3.","ordered");
ask("Find an image","Let ~TQ=QD~ with ~D=\\operatorname{diag}(2,3,5)~. Column three of Q is ~(1,3,3)^T~. Give column three of ~TQ~.",
  e,start(2,0),[5,15,15],"Read the third diagonal entry.",
  "The product on the right multiplies that column by 5.",
  "The image is ~(5,15,15)^T~.","ordered");
ask("Work backwards from a basis","The columns of Q are ~(1,0,0)^T,(1,1,0)^T,(1,3,3)^T~ and ~A=Q\\operatorname{diag}(2,3,5)Q^{-1}~. Give ~A(0,1,0)^T~.",
  e,start(1,0),[1,3,0],"Express the input as the difference of two columns of Q.",
  "Column two minus column one is ~(0,1,0)^T~.",
  "Its image is ~3(1,1,0)^T-2(1,0,0)^T=(1,3,0)^T~.","ordered");
ask("A missing scale","A three-by-three A is diagonalised by Q with ~\\det A=-30~ and ~D=\\operatorname{diag}(-2,k,5)~. Find k.",
  e,start(2,1),3,"Take determinants of ~QDQ^{-1}~.",
  "The determinants of Q and its inverse cancel, leaving ~-10k=-30~.",
  "Division gives ~k=3~.");

section("Certify a diagonalisation",undefined,7,[28,29,30],
  "Give both Q and D. Check that Q has non-zero determinant and that every column of ~AQ~ agrees with ~QD~. A matching trace and determinant are useful checks, but they do not establish that the eigenvalues have been assigned to the correct columns.",
  ["A convincing wrong answer","For ~A=\\begin{pmatrix}4&-2\\\\1&1\\end{pmatrix}~ take ~Q=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}~ and try ~D=\\operatorname{diag}(3,2)~. Both trace and determinant match A, yet column one of ~AQ~ is ~(2,2)^T~ and column one of ~QD~ is ~(3,3)^T~. Exchanging the diagonal entries while keeping Q fixed repairs the error."]);
ask("Exit · Read the scale","Column two of Q is ~(-2,1)^T~ and column two of ~AQ~ is ~(6,-3)^T~. What second diagonal entry makes those columns agree in ~AQ=QD~?",
  a,start(2,0),-3,"Use the lower component.",
  "The second component changes from 1 to ~-3~, suggesting a factor of ~-3~.",
  "The upper component satisfies ~(-3)(-2)=6~, confirming that entry.");
ask("Exit · Reject a proposed basis","Find the determinant of ~Q=\\begin{pmatrix}2&-6\\\\-1&3\\end{pmatrix}~ and hence decide whether it is invertible. Enter the determinant.",
  c,start(2,0),0,"Compare the columns before calculating.",
  "The second column is minus three times the first.",
  "The determinant is ~6-6=0~, so Q has no inverse.");
ask("Exit · Complete the reconstruction","For ~Q=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}~ and ~D=\\operatorname{diag}(6,2)~, give the first row of ~QDQ^{-1}~.",
  d,start(1,1),[4,2],"Use ~Q^{-1}=\\frac12Q~.",
  "The first row of ~QD~ is ~(6,2)~.",
  "Multiply by ~Q/2~ to get ~((6+2)/2,(6-2)/2)=(4,2)~.","ordered");

export const fp2DiagonalisationDeck=assemble(advancedLessons.find(l=>l.id==="fp2Diagonalisation")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Can two different choices of Q and D describe the same transformation, and how can you test a proposed pair quickly?",
  objective:"Build an invertible matrix of eigenvectors, match their diagonal values and derive and verify a diagonalisation.",
  success:"I can use the column equation to detect an error, justify the inverse and reconstruct a matrix in the correct order.",
  codes:"9231 Further Pure Mathematics 2 · Matrices · 2.2",
  homework:"Diagonalise ~\\begin{pmatrix}3&2\\\\1&4\\end{pmatrix}~ with the smaller eigenvalue first. Reconstruct the original by multiplication. Exchange both eigenpairs and verify that the same matrix returns.",
  examples,notes:[
    ["Column test","Compare ~AQ~ and ~QD~ one column at a time."],
    ["Independence","Check ~\\det Q\\ne0~."],
    ["Matching","Keep each diagonal entry paired with its column."],
    ["Inverse","Multiply ~AQ=QD~ on the right by ~Q^{-1}~ to isolate A."],
    ["Flexibility","Rescale individual columns by non-zero factors."]
  ]
});
