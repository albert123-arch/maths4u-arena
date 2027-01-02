import {expect,test} from "@playwright/test";
import {button,checkLesson,fits,localOnly} from "./public-lesson-checks";
import {p1SquareDeck} from "../../src/lib/public-p1-square-deck";
import {p1DiscriminantDeck} from "../../src/lib/public-p1-discriminant-deck";
import {p1InequalitiesDeck} from "../../src/lib/public-p1-inequalities-deck";
import {p1SimultaneousDeck} from "../../src/lib/public-p1-simultaneous-deck";
import {p1DisguisedDeck} from "../../src/lib/public-p1-disguised-deck";
import {p1MappingsDeck} from "../../src/lib/public-p1-mappings-deck";
import {p1CompositeDeck} from "../../src/lib/public-p1-composite-deck";
import {p1BranchesDeck} from "../../src/lib/public-p1-branches-deck";
import {p1MirrorsDeck} from "../../src/lib/public-p1-mirrors-deck";
import {p1TransformationsDeck} from "../../src/lib/public-p1-transformations-deck";
import {p1StraightsDeck} from "../../src/lib/public-p1-straights-deck";
import {p1DistancesDeck} from "../../src/lib/public-p1-distances-deck";
import {p1DirectionsDeck} from "../../src/lib/public-p1-directions-deck";
import {p1CirclesDeck} from "../../src/lib/public-p1-circles-deck";
import {p1ChordsDeck} from "../../src/lib/public-p1-chords-deck";
import {p1CrossingsDeck} from "../../src/lib/public-p1-crossings-deck";
import {p1RadiansDeck} from "../../src/lib/public-p1-radians-deck";
import {p1ArcsDeck} from "../../src/lib/public-p1-arcs-deck";
import {p1SectorAreaDeck} from "../../src/lib/public-p1-sector-area-deck";
import {p1SegmentsDeck} from "../../src/lib/public-p1-segments-deck";
import {p1CompositesDeck} from "../../src/lib/public-p1-composites-deck";
import {p1ExactRatiosDeck} from "../../src/lib/public-p1-exact-ratios-deck";
import {p1TrigGraphsDeck} from "../../src/lib/public-p1-trig-graphs-deck";
import {p1IdentitiesDeck} from "../../src/lib/public-p1-identities-deck";
import {p1IntervalsDeck} from "../../src/lib/public-p1-intervals-deck";
import {p1TrigQuadraticsDeck} from "../../src/lib/public-p1-trig-quadratics-deck";
import {p1ArithmeticDeck} from "../../src/lib/public-p1-arithmetic-deck";
import {p1GeometricDeck} from "../../src/lib/public-p1-geometric-deck";
import {p1ApConditionsDeck} from "../../src/lib/public-p1-ap-conditions-deck";
import {p1GpConditionsDeck} from "../../src/lib/public-p1-gp-conditions-deck";
import {p1SeriesModelsDeck} from "../../src/lib/public-p1-series-models-deck";
import {p1BinomialDeck} from "../../src/lib/public-p1-binomial-deck";
import {p1GeneralTermDeck} from "../../src/lib/public-p1-general-term-deck";
import {p1BinomialProductsDeck} from "../../src/lib/public-p1-binomial-products-deck";
import {p1BinomialParametersDeck} from "../../src/lib/public-p1-binomial-parameters-deck";
import {p1BinomialApproximationsDeck} from "../../src/lib/public-p1-binomial-approximations-deck";
import {p1DerivativesDeck} from "../../src/lib/public-p1-derivatives-deck";
import {p1TangentLinesDeck} from "../../src/lib/public-p1-tangent-lines-deck";
import {p1StationaryDeck} from "../../src/lib/public-p1-stationary-deck";
import {p1TimeRatesDeck} from "../../src/lib/public-p1-connected-rates-deck";
import {p1OptimisationDeck} from "../../src/lib/public-p1-optimisation-deck";
import {p1PowerIntegralsDeck} from "../../src/lib/public-p1-power-integrals-deck";
import {p1CurveRecoveryDeck} from "../../src/lib/public-p1-curve-recovery-deck";
import {p1IntegralAreasDeck} from "../../src/lib/public-p1-integral-areas-deck";
import {p1RevolutionDeck} from "../../src/lib/public-p1-revolution-deck";
import {p1AccumulationDeck} from "../../src/lib/public-p1-accumulation-deck";
import {p3ModulusGraphsDeck} from "../../src/lib/public-p3-modulus-graphs-deck";
import {p3ModulusEquationsDeck} from "../../src/lib/public-p3-modulus-equations-deck";
import {p3ModulusInequalitiesDeck} from "../../src/lib/public-p3-modulus-inequalities-deck";
import {p3PolynomialDivisionDeck} from "../../src/lib/public-p3-polynomial-division-deck";
import {p3FactorRemainderDeck} from "../../src/lib/public-p3-factor-remainder-deck";
import {p3PartialFractionsDeck} from "../../src/lib/public-p3-partial-fractions-deck";
import {p3FractionalBinomialDeck} from "../../src/lib/public-p3-fractional-binomial-deck";
import {p3LogarithmLawsDeck} from "../../src/lib/public-p3-logarithm-laws-deck";
import {p3LogarithmicEquationsDeck} from "../../src/lib/public-p3-logarithmic-equations-deck";
import {p3ExponentialEquationsDeck} from "../../src/lib/public-p3-exponential-equations-deck";
import {p3NaturalLogsDeck} from "../../src/lib/public-p3-natural-logs-deck";
import {p3LinearisationDeck} from "../../src/lib/public-p3-linearisation-deck";
import {p3ReciprocalFunctionsDeck} from "../../src/lib/public-p3-reciprocal-functions-deck";
import {p3CompoundAnglesDeck} from "../../src/lib/public-p3-compound-angles-deck";
import {p3DoubleAnglesDeck} from "../../src/lib/public-p3-double-angles-deck";
import {p3RFormDeck} from "../../src/lib/public-p3-r-form-deck";
import {p3TrigEquationsDeck} from "../../src/lib/public-p3-trig-equations-deck";
import {p3ElementaryDerivativesDeck} from "../../src/lib/public-p3-elementary-derivatives-deck";
import {p3ProductQuotientDeck} from "../../src/lib/public-p3-product-quotient-deck";
import {p3ImplicitDeck} from "../../src/lib/public-p3-implicit-deck";
import {p3ParametricDeck} from "../../src/lib/public-p3-parametric-deck";
import {p3TangentsNormalsDeck} from "../../src/lib/public-p3-tangents-normals-deck";
import {p3StandardIntegralsDeck} from "../../src/lib/public-p3-standard-integrals-deck";
import {p3TrigLogIntegralsDeck} from "../../src/lib/public-p3-trig-log-integrals-deck";
import {p3IntegrateFractionsDeck} from "../../src/lib/public-p3-integrate-fractions-deck";
import {p3SubstitutionDeck} from "../../src/lib/public-p3-substitution-deck";
import {p3PartsDeck} from "../../src/lib/public-p3-integration-by-parts-deck";
import {p3BracketsDeck} from "../../src/lib/public-p3-sign-change-brackets-deck";
import {p3SignLimitsDeck} from "../../src/lib/public-p3-sign-change-limits-deck";
import {p3RootAccuracyDeck} from "../../src/lib/public-p3-root-accuracy-deck";
import {p3FixedPointDeck} from "../../src/lib/public-p3-fixed-point-iteration-deck";
import {p3CobwebsDeck} from "../../src/lib/public-p3-iteration-diagrams-deck";
import {p3ComponentsDeck} from "../../src/lib/public-p3-vector-components-deck";
import {p3VectorLinesDeck} from "../../src/lib/public-p3-vector-lines-deck";
import {p3ScalarProductsDeck} from "../../src/lib/public-p3-scalar-products-deck";
import {p3LineRelationshipsDeck} from "../../src/lib/public-p3-line-relationships-deck";
import {p3FootDeck} from "../../src/lib/public-p3-perpendicular-foot-deck";
import {p3RateEquationsDeck} from "../../src/lib/public-p3-forming-rate-equations-deck";
import {p3RateFamiliesDeck} from "../../src/lib/public-p3-integrating-a-rate-deck";
import {p3SeparationDeck} from "../../src/lib/public-p3-separating-variables-deck";
import {p3InitialConditionsDeck} from "../../src/lib/public-p3-initial-conditions-deck";
import {p3ModelMeaningDeck} from "../../src/lib/public-p3-interpreting-models-deck";
import {p3ComplexCartesianDeck} from "../../src/lib/public-p3-complex-cartesian-deck";
import {p3ComplexRootsDeck} from "../../src/lib/public-p3-complex-roots-deck";
import {p3ComplexAnglesDeck} from "../../src/lib/public-p3-modulus-and-argument-deck";
import {p3PolarCalculationsDeck} from "../../src/lib/public-p3-polar-calculations-deck";
import {p3ArgandLociDeck} from "../../src/lib/public-p3-argand-loci-deck";
import {m1ForceDiagramsDeck} from "../../src/lib/public-m1-force-diagrams-deck";
import {m1ForceComponentsDeck} from "../../src/lib/public-m1-components-and-resultants-deck";
import {m1SmoothEquilibriumDeck} from "../../src/lib/public-m1-smooth-equilibrium-deck";
import {m1RoughEquilibriumDeck} from "../../src/lib/public-m1-rough-equilibrium-deck";
import {m1EquilibriumRangesDeck} from "../../src/lib/public-m1-equilibrium-ranges-deck";
import {m1PositionGraphsDeck} from "../../src/lib/public-m1-position-time-graphs-deck";
import {m1VelocityGraphsDeck} from "../../src/lib/public-m1-velocity-time-graphs-deck";
import {m1ConstantAccelerationDeck} from "../../src/lib/public-m1-constant-acceleration-deck";
import {m1VariableAccelerationDeck} from "../../src/lib/public-m1-variable-acceleration-deck";
import {m1PiecewiseMotionDeck} from "../../src/lib/public-m1-piecewise-motion-deck";
import {m1SignedMomentumDeck} from "../../src/lib/public-m1-signed-momentum-deck";
import {m1DirectCollisionsDeck} from "../../src/lib/public-m1-direct-collisions-deck";
import {m1CoalescenceDeck} from "../../src/lib/public-m1-coalescence-deck";
import {m1CollisionDataDeck} from "../../src/lib/public-m1-collision-data-deck";
import {m1SuccessiveImpactsDeck} from "../../src/lib/public-m1-successive-impacts-deck";
import {m1ResultantAccelerationDeck} from "../../src/lib/public-m1-resultant-acceleration-deck";
import {m1VerticalLiftDeck} from "../../src/lib/public-m1-vertical-lift-forces-deck";
import {m1RoughInclineDeck} from "../../src/lib/public-m1-rough-incline-deck";
import {m1StraightConnectionsDeck} from "../../src/lib/public-m1-straight-line-connections-deck";
import {m1PulleyModelsDeck} from "../../src/lib/public-m1-pulley-models-deck";
import {m1WorkByForcesDeck} from "../../src/lib/public-m1-work-by-constant-forces-deck";
import {m1KineticPotentialDeck} from "../../src/lib/public-m1-kinetic-and-potential-energy-deck";
import {m1WorkEnergyDeck} from "../../src/lib/public-m1-work-energy-principle-deck";
import {m1EnergyStagesDeck} from "../../src/lib/public-m1-energy-in-stages-deck";
import {m1DrivingPowerDeck} from "../../src/lib/public-m1-power-and-driving-force-deck";
import {fp1VectorBasicsDeck} from "../../src/lib/public-fp1-vector-fundamentals-deck";
import {fp1VectorProductDeck} from "../../src/lib/public-fp1-vector-product-deck";
import {fp1SpaceLinesDeck} from "../../src/lib/public-fp1-lines-in-space-deck";
import {fp1PlaneEquationsDeck} from "../../src/lib/public-fp1-equations-of-planes-deck";
import {fp1IntersectionsDeck} from "../../src/lib/public-fp1-line-plane-intersections-deck";
import {fp1SpaceAnglesDeck} from "../../src/lib/public-fp1-angles-in-space-deck";
import {fp1ProjectionFeetDeck} from "../../src/lib/public-fp1-distances-and-projections-deck";
import {fp1SkewDistanceDeck} from "../../src/lib/public-fp1-skew-line-distance-deck";
import {fp1CommonPerpendicularDeck} from "../../src/lib/public-fp1-common-perpendicular-deck";
import {fp1MixedVectorsDeck} from "../../src/lib/public-fp1-mixed-vector-problems-deck";
import {fp1InductionPrincipleDeck} from "../../src/lib/public-fp1-induction-principle-deck";
import {fp1InductionSumsDeck} from "../../src/lib/public-fp1-induction-sums-deck";
import {fp1InductionDivisibilityDeck} from "../../src/lib/public-fp1-induction-divisibility-deck";
import {fp1InductionRecurrencesDeck} from "../../src/lib/public-fp1-induction-recurrences-deck";
import {fp1InductionBoundsDeck} from "../../src/lib/public-fp1-induction-bounds-deck";
import {fp1InductionMatricesDeck} from "../../src/lib/public-fp1-induction-matrix-powers-deck";
import {fp1InductionDerivativesDeck} from "../../src/lib/public-fp1-induction-derivatives-deck";
import {fp1InductionMixedDeck} from "../../src/lib/public-fp1-induction-mixed-deck";
import {fp1SeriesPowerSumsDeck} from "../../src/lib/public-fp1-standard-summation-formulae-deck";
import {fp1SeriesPatternsDeck} from "../../src/lib/public-fp1-summation-patterns-deck";
import {fp1SeriesLimitsDeck} from "../../src/lib/public-fp1-summation-limits-deck";
import {fp1SeriesDifferencesDeck} from "../../src/lib/public-fp1-method-of-differences-deck";
import {fp1SeriesAdvancedDifferencesDeck} from "../../src/lib/public-fp1-advanced-method-of-differences-deck";
import {fp1SeriesConvergenceDeck} from "../../src/lib/public-fp1-series-convergence-deck";
import {fp1SeriesMixedDeck} from "../../src/lib/public-fp1-summation-mixed-deck";
import {fp1RootsQuadraticDeck} from "../../src/lib/public-fp1-quadratic-roots-deck";
import {fp1RootsCubicQuarticDeck} from "../../src/lib/public-fp1-cubic-quartic-roots-deck";
import {fp1RootsSymmetricDeck} from "../../src/lib/public-fp1-symmetric-functions-deck";
import {fp1RootsPowerSumsDeck} from "../../src/lib/public-fp1-power-sums-recurrences-deck";
import {fp1RootsLinearDeck} from "../../src/lib/public-fp1-linear-root-transformations-deck";
import {fp1RootsFractionalDeck} from "../../src/lib/public-fp1-reciprocal-fractional-roots-deck";
import {fp1RootsPowersDeck} from "../../src/lib/public-fp1-squares-cubes-roots-deck";
import {fp1RootsMixedDeck} from "../../src/lib/public-fp1-mixed-polynomial-roots-deck";
import {fp1RationalIntroductionDeck} from "../../src/lib/public-fp1-rational-functions-introduction-deck";
import {fp1RationalDivisionDeck} from "../../src/lib/public-fp1-rational-division-asymptotes-deck";
import {fp1RationalLinearDeck} from "../../src/lib/public-fp1-curves-linear-denominators-deck";
import {fp1RationalQuadraticDeck} from "../../src/lib/public-fp1-curves-quadratic-denominators-deck";
import {fp1RationalRangeDeck} from "../../src/lib/public-fp1-rational-function-range-deck";
import {fp1RationalGraphSolvingDeck} from "../../src/lib/public-fp1-rational-graph-solving-deck";
import {fp1RationalReciprocalDeck} from "../../src/lib/public-fp1-rational-reciprocal-graphs-deck";
import {fp1RationalModulusDeck} from "../../src/lib/public-fp1-rational-modulus-graphs-deck";
import {fp1RationalSquaredDeck} from "../../src/lib/public-fp1-rational-squared-curves-deck";
import {fp1RationalMixedDeck} from "../../src/lib/public-fp1-rational-mixed-problems-deck";
import {fp1PolarCoordinatesDeck} from "../../src/lib/public-fp1-polar-coordinate-system-deck";
import {fp1PolarEquationsDeck} from "../../src/lib/public-fp1-polar-cartesian-equations-deck";
import {fp1PolarSketchesDeck} from "../../src/lib/public-fp1-sketching-polar-curves-deck";
import {fp1PolarFamiliesDeck} from "../../src/lib/public-fp1-polar-circles-cardioids-petals-deck";
import {fp1PolarExtremaDeck} from "../../src/lib/public-fp1-polar-distances-tangents-deck";
import {fp1PolarIntersectionsDeck} from "../../src/lib/public-fp1-polar-intersections-deck";
import {fp1PolarSectorDeck} from "../../src/lib/public-fp1-polar-sector-area-deck";
import {fp1PolarBetweenDeck} from "../../src/lib/public-fp1-polar-between-curves-deck";
import {fp1PolarConditionsDeck} from "../../src/lib/public-fp1-polar-area-conditions-deck";
import {fp1PolarMixedDeck} from "../../src/lib/public-fp1-polar-mixed-problems-deck";
import {fp1MatrixOperationsDeck} from "../../src/lib/public-fp1-matrix-operations-deck";
import {fp1DeterminantsDeck} from "../../src/lib/public-fp1-determinants-singularity-deck";
import {fp1InverseMatricesDeck} from "../../src/lib/public-fp1-inverse-matrices-deck";
import {fp1MatrixEquationsDeck} from "../../src/lib/public-fp1-matrix-equations-deck";
import {fp1PlaneMapsDeck} from "../../src/lib/public-fp1-rotations-reflections-deck";
import {fp1StretchesShearsDeck} from "../../src/lib/public-fp1-stretches-shears-deck";
import {fp1CompositionsDeck} from "../../src/lib/public-fp1-combined-inverse-transformations-deck";
import {fp1InvariantPointsDeck} from "../../src/lib/public-fp1-invariant-points-deck";
import {fp1InvariantLinesDeck} from "../../src/lib/public-fp1-invariant-lines-deck";
import {fp1MixedMatricesDeck} from "../../src/lib/public-fp1-matrix-mixed-problems-deck";
import {fp2HyperbolicDefinitionsDeck} from "../../src/lib/public-fp2-exponential-definitions-deck";
import {fp2HyperbolicGraphsDeck} from "../../src/lib/public-fp2-hyperbolic-graphs-deck";
import {fp2HyperbolicIdentitiesDeck} from "../../src/lib/public-fp2-hyperbolic-identities-deck";
import {fp2HyperbolicAdditionDeck} from "../../src/lib/public-fp2-hyperbolic-addition-deck";
import {fp2HyperbolicEquationsDeck} from "../../src/lib/public-fp2-hyperbolic-equations-deck";
import {fp2HyperbolicInverseDeck} from "../../src/lib/public-fp2-inverse-hyperbolic-functions-deck";
import {fp2HyperbolicLogarithmsDeck} from "../../src/lib/public-fp2-inverse-hyperbolic-logarithms-deck";
import {fp2HyperbolicMixedDeck} from "../../src/lib/public-fp2-hyperbolic-mixed-problems-deck";
import {fp2ImplicitProductsDeck} from "../../src/lib/public-fp2-implicit-differentiation-deck";
import {fp2ImplicitSecondDeck} from "../../src/lib/public-fp2-implicit-second-derivatives-deck";
import {fp2ParametricDerivativesDeck} from "../../src/lib/public-fp2-parametric-differentiation-deck";
import {fp2HyperbolicDerivativesDeck} from "../../src/lib/public-fp2-hyperbolic-derivatives-deck";
import {fp2InverseDerivativesDeck} from "../../src/lib/public-fp2-inverse-derivatives-deck";
import {fp2MaclaurinDerivationDeck} from "../../src/lib/public-fp2-maclaurin-derivation-deck";
import {fp2StandardExpansionsDeck} from "../../src/lib/public-fp2-standard-expansions-deck";
import {fp2ImplicitSeriesDeck} from "../../src/lib/public-fp2-implicit-series-deck";
import {fp2DifferentiationMixedDeck} from "../../src/lib/public-fp2-differentiation-mixed-deck";
import {fp2HyperbolicIntegrationDeck} from "../../src/lib/public-fp2-hyperbolic-integration-deck";
import {fp2RadicalSubstitutionsDeck} from "../../src/lib/public-fp2-radical-substitutions-deck";
import {fp2IntegratingInversesDeck} from "../../src/lib/public-fp2-integrating-inverses-deck";
import {fp2ReductionFormulaeDeck} from "../../src/lib/public-fp2-reduction-formulae-deck";
import {fp2TrigReductionsDeck} from "../../src/lib/public-fp2-trigonometric-reductions-deck";
import {fp2FurtherReductionsDeck} from "../../src/lib/public-fp2-further-reductions-deck";
import {fp2CartesianArcLengthDeck} from "../../src/lib/public-fp2-cartesian-arc-length-deck";
import {fp2ParametricPolarArcLengthDeck} from "../../src/lib/public-fp2-parametric-and-polar-arc-length-deck";
import {fp2SurfacesOfRevolutionDeck} from "../../src/lib/public-fp2-surfaces-of-revolution-deck";
import {fp2RectangleBoundsDeck} from "../../src/lib/public-fp2-rectangle-estimates-and-bounds-for-sums-deck";
import {fp2LimitsOfSumsDeck} from "../../src/lib/public-fp2-limits-of-sums-and-convergence-deck";
import {fp2MixedIntegrationDeck} from "../../src/lib/public-fp2-integration-mixed-examination-problems-deck";
import {fp2DeMoivreDeck} from "../../src/lib/public-fp2-de-moivres-theorem-deck";
import {fp2ComplexRootsDeck} from "../../src/lib/public-fp2-complex-roots-and-rational-powers-deck";
import {fp2MultipleAnglesDeck} from "../../src/lib/public-fp2-multiple-angle-identities-deck";
import {fp2PolynomialAnglesDeck} from "../../src/lib/public-fp2-complex-polynomial-equations-deck";
import {fp2HarmonicPowersDeck} from "../../src/lib/public-fp2-powers-of-sine-and-cosine-deck";
import {fp2UnityRootsDeck} from "../../src/lib/public-fp2-roots-of-unity-deck";
import {fp2FiniteComplexSumsDeck} from "../../src/lib/public-fp2-finite-complex-summations-deck";
import {fp2InfiniteComplexSumsDeck} from "../../src/lib/public-fp2-infinite-complex-summations-deck";
import {fp2BinomialSumsDeck} from "../../src/lib/public-fp2-binomial-summations-deck";
import {fp2LinkedComplexDeck} from "../../src/lib/public-fp2-mixed-complex-problems-deck";
import {fp2MatrixSystemsDeck} from "../../src/lib/public-fp2-matrix-equations-and-systems-deck";
import {fp2SystemGeometryDeck} from "../../src/lib/public-fp2-consistency-and-geometry-deck";
import {fp2ParameterSystemsDeck} from "../../src/lib/public-fp2-systems-with-unknown-parameters-deck";
import {fp2EigenPairsDeck} from "../../src/lib/public-fp2-two-by-two-eigenvectors-deck";
import {fp2SpatialEigenvectorsDeck} from "../../src/lib/public-fp2-three-by-three-eigenvectors-deck";
import {fp2EigenPropertiesDeck} from "../../src/lib/public-fp2-eigenvalue-properties-deck";
import {fp2DiagonalisationDeck} from "../../src/lib/public-fp2-diagonalisation-deck";
import {fp2DiagonalPowersDeck} from "../../src/lib/public-fp2-powers-by-diagonalisation-deck";
import {fp2CayleyHamiltonDeck} from "../../src/lib/public-fp2-cayley-hamilton-deck";
import {fp2MatrixProblemsDeck} from "../../src/lib/public-fp2-mixed-matrices-deck";
import {fp2IntegratingFactorsDeck} from "../../src/lib/public-fp2-integrating-factors-deck";
import {fp2FurtherFirstOrderDeck} from "../../src/lib/public-fp2-further-first-order-deck";
import {fp2ComplementaryFunctionsDeck} from "../../src/lib/public-fp2-complementary-functions-deck";
import {fp2PolynomialExponentialPIDeck} from "../../src/lib/public-fp2-polynomial-exponential-particular-integrals-deck";
import {fp2TrigonometricPIDeck} from "../../src/lib/public-fp2-trigonometric-particular-integrals-deck";
import {fp2ModifiedTrialDeck} from "../../src/lib/public-fp2-modified-trials-deck";
import {fp2BoundaryDataDeck} from "../../src/lib/public-fp2-initial-boundary-conditions-deck";
import {fp2EquationModelsDeck} from "../../src/lib/public-fp2-differential-equation-models-deck";
import {fp2FirstSubstitutionDeck} from "../../src/lib/public-fp2-first-order-substitutions-deck";
import {fp2DependentChangeDeck} from "../../src/lib/public-fp2-change-dependent-variable-deck";
import {fp2IndependentChangeDeck} from "../../src/lib/public-fp2-change-independent-variable-deck";
import {fp2MixedEquationsDeck} from "../../src/lib/public-fp2-mixed-differential-equations-deck";
import {fmDirectImpactsDeck} from "../../src/lib/public-fm-restitution-and-direct-impacts-deck";
import {fmImpactParametersDeck} from "../../src/lib/public-fm-impact-parameters-energy-loss-deck";
import {fmFixedSurfaceDeck} from "../../src/lib/public-fm-impacts-fixed-surfaces-deck";
import {fmSphereImpactsDeck} from "../../src/lib/public-fm-oblique-sphere-impacts-deck";
import {fmAdvancedObliqueDeck} from "../../src/lib/public-fm-advanced-oblique-impacts-deck";
import {fmSuccessiveDeck} from "../../src/lib/public-fm-successive-impacts-deck";
import {fmReboundsDeck} from "../../src/lib/public-fm-multiple-surfaces-and-rebounds-deck";
import {fmCombinedDeck} from "../../src/lib/public-fm-combined-mechanics-deck";
import {fmMomentsDeck} from "../../src/lib/public-fm-moments-and-equilibrium-deck";
import {fmBeamsDeck} from "../../src/lib/public-fm-beams-hinges-and-reactions-deck";
import {fmWireCentresDeck} from "../../src/lib/public-fm-centres-of-mass-of-rods-and-wires-deck";
import {fmLaminasDeck} from "../../src/lib/public-fm-centres-of-mass-of-composite-laminas-deck";
import {fmSolidCentresDeck} from "../../src/lib/public-fm-centres-of-mass-of-composite-solids-deck";
import {fmSuspensionDeck} from "../../src/lib/public-fm-suspension-of-rigid-bodies-deck";
import {fmContactsDeck} from "../../src/lib/public-fm-contact-forces-and-limiting-friction-deck";
import {fmStabilityDeck} from "../../src/lib/public-fm-sliding-toppling-and-stability-deck";
import {fmEquilibriumReviewDeck} from "../../src/lib/public-fm-advanced-equilibrium-and-exam-modelling-deck";
import {fmAngularDeck} from "../../src/lib/public-fm-angular-speed-and-radial-acceleration-deck";
import {fmHorizontalDeck} from "../../src/lib/public-fm-horizontal-circles-and-friction-deck";
import {fmConicalDeck} from "../../src/lib/public-fm-conical-pendulums-and-smooth-surfaces-deck";
import {fmBankedDeck} from "../../src/lib/public-fm-banked-roads-and-limiting-speeds-deck";
import {fmConstraintsDeck} from "../../src/lib/public-fm-multiple-strings-and-elastic-constraints-deck";
import {fmVerticalDeck} from "../../src/lib/public-fm-vertical-circles-energy-and-signed-radial-forces-deck";
import {fmSlackDeck} from "../../src/lib/public-fm-complete-circles-turning-points-and-slackness-deck";
import {fmTrackContactDeck} from "../../src/lib/public-fm-loss-of-contact-and-joined-circular-tracks-deck";
import {fmFlightDeck} from "../../src/lib/public-fm-circular-motion-and-subsequent-flight-deck";
import {fmOrbitReviewDeck} from "../../src/lib/public-fm-advanced-circular-motion-and-exam-modelling-deck";
import {fmLaunchDataDeck} from "../../src/lib/public-fm-projectile-motion-and-components-deck";
import {fmFlightEventsDeck} from "../../src/lib/public-fm-time-of-flight-range-and-maximum-height-deck";
import {fmTrajectoryDeck} from "../../src/lib/public-fm-cartesian-equation-of-a-trajectory-deck";
import {fmLaunchInverseDeck} from "../../src/lib/public-fm-unknown-angles-and-initial-speed-deck";
import {fmTangentFlightDeck} from "../../src/lib/public-fm-velocity-and-direction-of-motion-deck";
import {fmFlightTargetsDeck} from "../../src/lib/public-fm-targets-obstacles-and-inclined-planes-deck";
import {fmFlightStagesDeck} from "../../src/lib/public-fm-multiple-projectiles-and-rebounds-deck";
import {fmReleaseStagesDeck} from "../../src/lib/public-fm-combined-mechanics-and-exam-modelling-deck";
import {fmHookeModelsDeck} from "../../src/lib/public-fm-elastic-strings-springs-and-hookes-law-deck";
import {fmLoadBalanceDeck} from "../../src/lib/public-fm-equilibrium-and-changes-of-load-deck";
import {fmElasticSystemsDeck} from "../../src/lib/public-fm-multiple-elastic-elements-and-geometry-deck";
import {fmElasticWorkDeck} from "../../src/lib/public-fm-elastic-potential-energy-and-work-deck";
import {fmElasticTurnsDeck} from "../../src/lib/public-fm-motion-maximum-speed-and-turning-points-deck";
import {fmElasticFrictionDeck} from "../../src/lib/public-fm-elastic-motion-with-friction-deck";
import {fmSlackStagesDeck} from "../../src/lib/public-fm-slack-strings-and-multistage-motion-deck";
import {fmElasticOrbitDeck} from "../../src/lib/public-fm-elastic-circular-motion-deck";
import {fmElasticExamDeck} from "../../src/lib/public-fm-advanced-elasticity-and-exam-modelling-deck";
import {fmMotionModelDeck} from "../../src/lib/public-fm-modelling-variable-acceleration-deck";
import {fmTimeForcesDeck} from "../../src/lib/public-fm-time-dependent-forces-deck";
import {fmPositionForcesDeck} from "../../src/lib/public-fm-position-dependent-forces-deck";
import {fmLinearDragDeck} from "../../src/lib/public-fm-linear-resistance-and-stopping-deck";
import {fmNonlinearDragDeck} from "../../src/lib/public-fm-quadratic-resistance-and-nonlinear-models-deck";
import {fmPowerLimitsDeck} from "../../src/lib/public-fm-terminal-speed-limiting-distance-and-power-deck";
import {fmInverseMotionDeck} from "../../src/lib/public-fm-inverse-problems-and-motion-analysis-deck";
import {fmMotionStagesDeck} from "../../src/lib/public-fm-multistage-motion-and-exam-modelling-deck";
import {s2CountEventsDeck} from "../../src/lib/public-s2-poisson-probabilities-and-count-events-deck";
import {s2CountIntervalsDeck} from "../../src/lib/public-s2-poisson-tails-and-intervals-deck";
import {s2RateInferenceDeck} from "../../src/lib/public-s2-poisson-mean-variance-and-rate-deck";
import {s2PoissonProcessDeck} from "../../src/lib/public-s2-modelling-poisson-events-deck";
import {s2RareEventsDeck} from "../../src/lib/public-s2-binomial-to-poisson-deck";
import {s2CountCorrectionDeck} from "../../src/lib/public-s2-poisson-to-normal-deck";
import {s2ShiftScaleDeck} from "../../src/lib/public-s2-shifting-and-scaling-deck";
import {s2IndependentCopiesDeck} from "../../src/lib/public-s2-sums-and-differences-deck";
import {s2NormalMixDeck} from "../../src/lib/public-s2-combining-normal-variables-deck";
import {s2PoissonTotalsDeck} from "../../src/lib/public-s2-adding-poisson-counts-deck";
import {s2DensityAreaDeck} from "../../src/lib/public-s2-probability-density-and-total-area-deck";
import {s2DensityIntervalDeck} from "../../src/lib/public-s2-density-intervals-deck";
import {s2AreaQuantilesDeck} from "../../src/lib/public-s2-percentiles-by-area-deck";
import {s2DensityMomentsDeck} from "../../src/lib/public-s2-density-mean-and-variance-deck";
import {s2InfiniteIntervalDeck} from "../../src/lib/public-s2-densities-on-an-infinite-interval-deck";
import {s2PopulationsDeck} from "../../src/lib/public-s2-populations-and-samples-deck";
import {s2SurveyBiasDeck} from "../../src/lib/public-s2-sampling-bias-deck";
import {s2SamplingMeansDeck} from "../../src/lib/public-s2-sample-means-deck";
import {s2NormalMeansDeck} from "../../src/lib/public-s2-normal-sample-means-deck";
import {s2CentralLimitDeck} from "../../src/lib/public-s2-central-limit-theorem-deck";
import {s2UnbiasedDeck} from "../../src/lib/public-s2-unbiased-estimates-deck";
import {s2MeanIntervalsDeck} from "../../src/lib/public-s2-confidence-intervals-for-a-mean-deck";
import {s2ProportionIntervalsDeck} from "../../src/lib/public-s2-confidence-intervals-for-a-proportion-deck";
import {s2HypothesesDeck} from "../../src/lib/public-s2-hypotheses-and-significance-deck";
import {s2RegionsDeck} from "../../src/lib/public-s2-critical-regions-deck";
import {s2BinomialTestsDeck} from "../../src/lib/public-s2-exact-binomial-tests-deck";
import {s2PoissonTestsDeck} from "../../src/lib/public-s2-exact-poisson-tests-deck";
import {s2ApproximateCountsDeck} from "../../src/lib/public-s2-approximating-tests-for-counts-deck";
import {s2MeanTestDeck} from "../../src/lib/public-s2-testing-a-population-mean-deck";
import {s2ErrorTypesDeck} from "../../src/lib/public-s2-types-of-error-deck";
import {s2ErrorProbabilitiesDeck} from "../../src/lib/public-s2-error-probabilities-and-power-deck";
import {p2TrapeziumRuleDeck} from "../../src/lib/public-p2-trapezium-rule-deck";
import {p2TrigonometricIntegralsDeck} from "../../src/lib/public-p2-trigonometric-integrals-deck";
import {p2StandardIntegralsDeck} from "../../src/lib/public-p2-standard-integrals-deck";
import {p2ParametricDeck} from "../../src/lib/public-p2-parametric-deck";
import {p2ElementaryDerivativesDeck} from "../../src/lib/public-p2-elementary-derivatives-deck";
import {fsDensityDeck} from "../../src/lib/public-fs-probability-density-deck";
import {fsPiecewiseDensityDeck} from "../../src/lib/public-fs-piecewise-density-deck";
import {fsCumulativeDeck} from "../../src/lib/public-fs-cumulative-distribution-deck";
import {fsQuantilesDeck} from "../../src/lib/public-fs-percentiles-and-mode-deck";
import {fsMomentsDeck} from "../../src/lib/public-fs-expectations-and-variances-deck";
import {fsInfiniteDeck} from "../../src/lib/public-fs-infinite-intervals-deck";
import {fsIncreasingDeck} from "../../src/lib/public-fs-increasing-transformations-deck";
import {fsDecreasingDeck} from "../../src/lib/public-fs-decreasing-transformations-deck";
import {fsPiecewiseTransformDeck} from "../../src/lib/public-fs-piecewise-transformations-deck";
import {fsMixedContinuousDeck} from "../../src/lib/public-fs-mixed-continuous-variables-deck";
import {fsSamplingDeck} from "../../src/lib/public-fs-sampling-distributions-deck";
import {fsCriticalRegionsDeck} from "../../src/lib/public-fs-critical-regions-deck";
import {fsOneSampleDeck} from "../../src/lib/public-fs-one-sample-t-tests-deck";
import {fsPooledVarianceDeck} from "../../src/lib/public-fs-pooled-variance-deck";
import {fsIndependentTDeck} from "../../src/lib/public-fs-independent-t-tests-deck";
import {fsPairedTDeck} from "../../src/lib/public-fs-paired-t-tests-deck";
import {fsNormalDifferenceDeck} from "../../src/lib/public-fs-normal-tests-for-mean-differences-deck";
import {fsMeanIntervalDeck} from "../../src/lib/public-fs-confidence-intervals-for-one-mean-deck";
import {fsGapIntervalDeck} from "../../src/lib/public-fs-confidence-intervals-for-differences-deck";
import {fsIntervalProblemsDeck} from "../../src/lib/public-fs-further-interval-problems-deck";
import {fsChooseTestDeck} from "../../src/lib/public-fs-choosing-statistical-tests-deck";
import {fsInferenceProblemsDeck} from "../../src/lib/public-fs-mixed-inference-problems-deck";
import {fsChiIntroductionDeck} from "../../src/lib/public-fs-introduction-to-chi-squared-tests-deck";
import {fsChiPoolingDeck} from "../../src/lib/public-fs-combining-categories-deck";
import {fsChiSpecifiedDeck} from "../../src/lib/public-fs-specified-discrete-models-deck";
import {fsChiEstimatedDeck} from "../../src/lib/public-fs-estimated-discrete-models-deck";
import {fsChiContinuousDeck} from "../../src/lib/public-fs-continuous-goodness-of-fit-deck";
import {fsChiNormalDeck} from "../../src/lib/public-fs-normal-goodness-of-fit-deck";
import {fsChiIndependenceDeck} from "../../src/lib/public-fs-contingency-tables-deck";
import {fsChiMergingDeck} from "../../src/lib/public-fs-combining-rows-and-columns-deck";
import {fsChiReverseDeck} from "../../src/lib/public-fs-interpretation-and-reverse-problems-deck";
import {fsChiMixedDeck} from "../../src/lib/public-fs-mixed-chi-squared-tests-deck";
import {fsNonparamIntroDeck} from "../../src/lib/public-fs-understanding-non-parametric-tests-deck";
import {fsNonparamSignDeck} from "../../src/lib/public-fs-single-sample-sign-tests-deck";
import {fsNonparamPairedSignDeck} from "../../src/lib/public-fs-paired-sign-tests-deck";
import {fsNonparamSignedDeck} from "../../src/lib/public-fs-single-sample-signed-rank-tests-deck";
import {fsNonparamMatchedDeck} from "../../src/lib/public-fs-matched-pairs-signed-rank-tests-deck";
import {fsNonparamSignedNormalDeck} from "../../src/lib/public-fs-signed-rank-normal-approximation-deck";
import {fsNonparamRankSumDeck} from "../../src/lib/public-fs-wilcoxon-rank-sum-tests-deck";
import {fsNonparamRankNormalDeck} from "../../src/lib/public-fs-normal-rank-sum-tests-deck";
import {fsNonparamCompareDeck} from "../../src/lib/public-fs-comparing-statistical-tests-deck";
import {fsNonparamMixedDeck} from "../../src/lib/public-fs-non-parametric-mixed-problems-deck";
import {fsPgfIntroDeck} from "../../src/lib/public-fs-probability-generating-functions-deck";
import {fsPgfStandardDeck} from "../../src/lib/public-fs-standard-distribution-pgfs-deck";
import {fsPgfExtractDeck} from "../../src/lib/public-fs-probabilities-from-pgfs-deck";
import {fsPgfMomentsDeck} from "../../src/lib/public-fs-pgf-mean-and-variance-deck";
import {fsPgfSumsDeck} from "../../src/lib/public-fs-independent-sums-deck";
import {fsPgfTransformDeck} from "../../src/lib/public-fs-pgf-transformations-deck";
import {fsPgfCopiesDeck} from "../../src/lib/public-fs-repeated-observations-deck";
import {fsPgfModellingDeck} from "../../src/lib/public-fs-pgf-modelling-deck";
import {s1StemReadingDeck} from "../../src/lib/public-s1-stem-reading-deck";
import {s1PairedStemsDeck} from "../../src/lib/public-s1-paired-stems-deck";
import {s1HistogramsDeck} from "../../src/lib/public-s1-histograms-deck";
import {s1CumulativeDeck} from "../../src/lib/public-s1-cumulative-deck";
import {s1BoxPlotsDeck} from "../../src/lib/public-s1-box-plots-deck";
import {s1CentresDeck} from "../../src/lib/public-s1-centres-deck";
import {s1CodingDeck} from "../../src/lib/public-s1-coding-deck";
import {s1FrequencyDeck} from "../../src/lib/public-s1-frequency-deck";
import {s1CombiningDeck} from "../../src/lib/public-s1-combining-deck";
import {s1CorrectionsDeck} from "../../src/lib/public-s1-corrections-deck";
import {s1VariationDeck} from "../../src/lib/public-s1-variation-deck";
import {s1CodedTotalsDeck} from "../../src/lib/public-s1-coded-totals-deck";
import {s1ReconstructionDeck} from "../../src/lib/public-s1-reconstruction-deck";
import {s1PooledVariationDeck} from "../../src/lib/public-s1-pooled-variation-deck";
import {s1FrequencySynthesisDeck} from "../../src/lib/public-s1-frequency-synthesis-deck";
import {s1SampleSpacesDeck} from "../../src/lib/public-s1-sample-spaces-deck";
import {s1FiniteSequencesDeck} from "../../src/lib/public-s1-finite-sequences-deck";
import {s1TablesConditioningDeck} from "../../src/lib/public-s1-tables-conditioning-deck";
import {s1TreeMixturesDeck} from "../../src/lib/public-s1-tree-mixtures-deck";
import {s1ChangingSamplesDeck} from "../../src/lib/public-s1-changing-samples-deck";
import {s1DistinctArrangementsDeck} from "../../src/lib/public-s1-distinct-arrangements-deck";
import {s1RepeatedObjectsDeck} from "../../src/lib/public-s1-repeated-objects-deck";
import {s1SelectionsDeck} from "../../src/lib/public-s1-selections-deck";
import {s1AllocationsDeck} from "../../src/lib/public-s1-allocations-deck";
import {s1MixedCountingDeck} from "../../src/lib/public-s1-mixed-counting-deck";
import {s1DistributionTablesDeck} from "../../src/lib/public-s1-distribution-tables-deck";
import {s1FiniteExperimentsDeck} from "../../src/lib/public-s1-finite-experiments-deck";
import {s1SamplingPositionsDeck} from "../../src/lib/public-s1-sampling-positions-deck";
import {s1ConditionalProcessesDeck} from "../../src/lib/public-s1-conditional-processes-deck";
import {s1InverseApplicationsDeck} from "../../src/lib/public-s1-inverse-applications-deck";
import {s1BinomialModelsDeck} from "../../src/lib/public-s1-binomial-models-deck";
import {s1InverseBinomialDeck} from "../../src/lib/public-s1-inverse-binomial-deck";
import {s1MixedBinomialDeck} from "../../src/lib/public-s1-mixed-binomial-deck";
import {s1GeometricDeck} from "../../src/lib/public-s1-geometric-deck";
import {s1SuccessSequencesDeck} from "../../src/lib/public-s1-success-sequences-deck";
import {s1NormalTablesDeck} from "../../src/lib/public-s1-normal-tables-deck";
import {s1InverseDeck} from "../../src/lib/public-s1-inverse-deck";
import {s1NormalModelsDeck} from "../../src/lib/public-s1-normal-models-deck";
import {s1BinomialNormalDeck} from "../../src/lib/public-s1-binomial-normal-deck";
import {s1NormalDecisionsDeck} from "../../src/lib/public-s1-normal-decisions-deck";

test.beforeEach(async({context,baseURL})=>localOnly(context,baseURL));

checkLesson(p1SquareDeck,"Question 1 of 16",[
  [1,[6,1,2],/heights are -4 and -4\. Axis found/],
  [6,[2,2,2],/Trial constant 17\. Exact match/],
  [12,[4,1,2],/distance 2 the height is 5/],
  [17,[8,2,2],/Level 8: x = -1\./],
  [22,[0,2,2],/minimum is -16 and the maximum is 5/]
]);

test("9709 P1 1.2 touch aligns a chord, repairs a vertical error and moves a domain",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1SquareDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1SquareDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-square-report]");
  await visit(1);
  await touch(347.5);
  await expect(report).toContainText("Axis found");
  await tap("Next curve");
  await touch(113.75);
  await expect(report).toContainText("Axis found");
  await visit(8);
  await expect(report).toContainText("Trial constant 2.75");
  await touch(347.5);
  await expect(report).toContainText("Exact match");
  await visit(12);
  await tap("Find vertex");
  await expect(report).toContainText("distance 0 the height is -3");
  await visit(18);
  await tap("Find zeros");
  await expect(report).toContainText("x = -3 and x = 1");
  await touch(390);
  await expect(report).toContainText("no real intersection");
  await visit(22);
  await touch(50);
  await expect(report).toContainText("minimum is 33 and the maximum is 99");
  await expect(lab).toContainText("Vertex outside");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPgfModellingDeck,"Unfamiliar distributions and exam modelling · alternating trials",[
  [1,[6,1,2],/P\(T = 6\) = 0.001953/],
  [6,[6,1,2],/Last probability = 0.015873/],
  [11,[6,1,2],/P\(X = 3\) = 0.375. Mean = 2/],
  [16,[6,1,2],/Conditional P\(T = 6\) = 0.046875/],
  [21,[6,1,2],/Through 6 = 1. Mean = 3.5. Variance = 1.375/]
]);

test("9231 FS 5.8 touch checks the order of scans and the effect of limits, selection and conditioning",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPgfModellingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPgfModellingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Mean = 1.714286.");
  await tap("Let scanner B start");
  await expect(report).toContainText("P(T = 3) = 0.09375.");
  await visit(6);
  await expect(report).toContainText("Last probability = 0.125.");
  await tap("Keep only runs ending in success");
  await expect(report).toContainText("Last probability = 0.066667.");
  await visit(11);
  await expect(report).toContainText("Mean = 0.875.");
  await tap("Use both independent sources");
  await expect(report).toContainText("P(X = 3) = 0.375. Mean = 2.");
  await visit(16);
  await expect(report).toContainText("Conditional P(T = 3) = 0.1875.");
  await tap("Condition on an even wait");
  await expect(report).toContainText("Conditional P(T = 3) = 0.");
  await visit(21);
  await tap("Combine two independent runs");
  await expect(report).toContainText("Through 3 = 0.5.");
  await touch(333);
  await expect(report).toContainText("Through 5 = 0.9375.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPgfCopiesDeck,"Repeated counts with support gaps",[
  [1,[6,1,2],/P\(S = 8\) = 0.046875/],
  [6,[6,1,2],/Selected = 0.980469/],
  [11,[6,1,2],/Arrangements = 84. P\(S = 10\) = 0.082031/],
  [16,[6,1,2],/Mean = 2.4. Variance = 8.64/],
  [21,[6,1,2],/P\(S = 1\) = 0.324. c = 0.1/]
]);

test("9231 FS 5.7 touch tests earliest powers, alternative compositions, last success and recovery",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPgfCopiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPgfCopiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("P(S = 4) = 0.0625.");
  await tap("Select the next attainable total");
  await expect(report).toContainText("P(S = 6) = 0.125.");
  await touch(390);
  await expect(report).toContainText("P(S = 8) = 0.046875.");
  await visit(6);
  await expect(report).toContainText("(0, 1) gives 32/256.");
  await tap("Include lower totals");
  await expect(report).toContainText("Selected = 0.40625.");
  await visit(11);
  await expect(report).toContainText("Arrangements = 6.");
  await tap("Require four successes");
  await expect(report).toContainText("Arrangements = 10. P(S = 6) = 0.15625.");
  await visit(16);
  await expect(report).toContainText("Mean = 2. Variance = 1.2.");
  await tap("Use one reading multiplied by n");
  await expect(report).toContainText("Mean = 2. Variance = 6.");
  await visit(21);
  await expect(report).toContainText("P(S = 1) = 0.144. c = 0.3.");
  await tap("Give three quarters of the remaining mass to one");
  await expect(report).toContainText("P(S = 1) = 0.216. c = 0.15.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPgfTransformDeck,"The entire transformed distribution",[
  [1,[6,1,2],/Range = 6 to 10. Mean = 8.75/],
  [6,[6,1,2],/Range = 2 to 6. Mean = 3.25/],
  [11,[6,1,2],/Pairs = none. P\(S = 6\) = 0. Variance = 0.96875/],
  [16,[6,1,2],/Pairs = none. P\(S = 6\) = 0/],
  [21,[6,1,2],/Coefficient at 3 = 0.3125. Tie power = 2/]
]);

test("9231 FS 5.6 touch moves supports, compares copies and reads negative powers after shifting",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPgfTransformDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPgfTransformDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await tap("Double the count before shifting");
  await expect(report).toContainText("Range = 2 to 6. Mean = 4.75.");
  await visit(6);
  await expect(report).toContainText("P(S < 0) = 0.5.");
  await tap("Deduct two per count");
  await expect(report).toContainText("Range = -3 to 1. Mean = -1.75. P(S < 0) = 0.875.");
  await visit(11);
  await expect(report).toContainText("P(S = 2) = 0.375.");
  await tap("Use two independent draws");
  await expect(report).toContainText("P(S = 2) = 0.265625.");
  await visit(16);
  await expect(report).toContainText("(0, 2), (1, 0). P(S = 3) = 0.21875.");
  await tap("Subtract Y instead");
  await expect(report).toContainText("(1, 0), (2, 2). P(S = 3) = 0.3125.");
  await visit(21);
  await expect(report).toContainText("Coefficient at 0 = 0.28125.");
  await tap("Shift every difference up by two");
  await expect(report).toContainText("Coefficient at 0 = 0.03125.");
  await touch(263);
  await expect(report).toContainText("Coefficient at 2 = 0.28125. Tie power = 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPgfSumsDeck,"A full independent-sum distribution",[
  [1,[6,1,2],/P\(total = 2\) = 0.75/],
  [6,[6,1,2],/Pairs at 6 = \(3, 3\). Exact = 0.0625. Selected = 1/],
  [11,[6,1,2],/8 \/ 729. Different probabilities/],
  [16,[6,1,2],/Mean = 3. P\(S = 6\) = 0.050409/],
  [21,[6,1,2],/Minimum = 1. Coefficient = 0.002743/]
]);

test("9231 FS 5.5 touch tests independence, contributing pairs, matched factors, rates and cancellation",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPgfSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPgfSumsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("P(total = 1) = 0.46875.");
  await tap("Copy the first result");
  await expect(report).toContainText("P(total = 1) = 0. P(total = 2) = 0.375.");
  await touch(220);
  await expect(report).toContainText("P(total = 2) = 0.5.");
  await visit(6);
  await expect(report).toContainText("(0, 3), (3, 0).");
  await tap("Include all smaller totals");
  await expect(report).toContainText("Selected = 0.75.");
  await visit(11);
  await expect(report).toContainText("160 / 729.");
  await tap("Change the second chance to two thirds");
  await expect(report).toContainText("245 / 729.");
  await visit(16);
  await expect(report).toContainText("Mean = 2. P(S = 2) = 0.270671.");
  await tap("Increase the second mean by one");
  await expect(report).toContainText("Mean = 3. P(S = 2) = 0.224042.");
  await visit(21);
  await expect(report).toContainText("Minimum = 2. Coefficient = 0.333333.");
  await tap("Divide out the first waiting time");
  await expect(report).toContainText("Minimum = 1. Coefficient = 0.222222.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPgfMomentsDeck,"All moments needed for a variance",[
  [1,[6,1,2],/Value = 2.25. At one = 3.75/],
  [6,[6,1,2],/Mean = 4.5. G″\(1\) = 16.875. Variance = 1.125/],
  [11,[6,1,2],/Variance = 1.111111/],
  [16,[6,1,2],/c = 0.4. a = 0. Mean = 1.2/],
  [21,[6,1,2],/G″\(1\) = 5. Variance = 3/]
]);

test("9231 FS 5.4 touch checks derivative order, fixed means, impossible masses and a tangent",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPgfMomentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPgfMomentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("At one = 1.75.");
  await tap("Use the second derivative");
  await expect(report).toContainText("At one = 3.75.");
  await touch(50);
  await expect(report).toContainText("Value = 0. At one = 3.75.");
  await visit(6);
  await expect(report).toContainText("Mean = 3.");
  await tap("Change p to 0.75");
  await expect(report).toContainText("Mean = 1. G″(1) = 0.75. Variance = 0.75.");
  await visit(11);
  await expect(report).toContainText("Mean = 1.5.");
  await tap("Count trials including success");
  await expect(report).toContainText("Mean = 2.5. G″(1) = 7.5. Variance = 3.75.");
  await visit(16);
  await tap("Raise the mean to 1.2");
  await expect(report).toContainText("Variance = 0.36.");
  await touch(50);
  await expect(report).toContainText("Invalid law.");
  await visit(21);
  await expect(report).toContainText("Variance = 0.5.");
  await tap("Use endpoints zero and four");
  await expect(report).toContainText("Variance = 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPgfExtractDeck,"Recovering probabilities from PGFs · geometric coefficient",[
  [1,[6,1,2],/Binomial index = 4. Coefficient = 0.041152/],
  [6,[6,1,2],/Pairs of indices = 7. Coefficient = 0.004268/],
  [11,[6,1,2],/Selected = 0.987446/],
  [16,[6,1,2],/Selected = 0.984832/],
  [21,[6,1,2],/Through 6 = 0.875/]
]);

test("9231 FS 5.3 touch picks expanded coefficients and distinguishes the two parity supports",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPgfExtractDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPgfExtractDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Binomial index = 2.");
  await tap("Add all earlier terms");
  await expect(report).toContainText("Selected = 0.790123.");
  await touch(390);
  await expect(report).toContainText("Outside support. Coefficient = 0. Selected = 1.");
  await visit(6);
  await expect(report).toContainText("Pairs of indices = 3.");
  await tap("Add all earlier terms");
  await expect(report).toContainText("Selected = 0.888889.");
  await visit(11);
  await tap("Add all earlier terms");
  await expect(report).toContainText("Selected = 0.496229.");
  await visit(16);
  await tap("Add all earlier terms");
  await expect(report).toContainText("Selected = 0.611111.");
  await visit(21);
  await expect(report).toContainText("No even term. Coefficient = 0. Through 4 = 0.6875.");
  await tap("Use the even dispenser count");
  await expect(report).toContainText("Coefficient = 0.25. Through 4 = 0.75.");
  await touch(305);
  await expect(report).toContainText("Through 6 = 0.875.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPgfStandardDeck,"PGFs of standard distributions · binomial",[
  [1,[6,1,2],/First = 2. Last = 7/],
  [6,[6,1,2],/P\(X = 2\) = 0.032959/],
  [11,[6,1,2],/First = 0. P\(X = 0\) = 0.6/],
  [16,[6,1,2],/Ratio = 6. P\(X ≥ 12\) = 0.020092/],
  [21,[6,1,2],/G\(0.5\) = 0.367879/]
]);

test("9231 FS 5.2 touch distinguishes support, trials, failures and unbounded counts",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPgfStandardDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPgfStandardDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await tap("Start at two");
  await expect(report).toContainText("First = 2. Last = 5.");
  await touch(390);
  await expect(report).toContainText("Last = 9.");
  await visit(6);
  await expect(report).toContainText("0.316406.");
  await tap("Raise the success probability to 0.75");
  await expect(report).toContainText("0.003906. P(X = 2) = 0.210938.");
  await visit(11);
  await expect(report).toContainText("First = 1.");
  await tap("Count failures before success");
  await expect(report).toContainText("First = 0. P(X = 0) = 0.4.");
  await visit(16);
  await expect(report).toContainText("Ratio = 1.5.");
  await tap("Double the observation time");
  await expect(report).toContainText("Ratio = 3.");
  await visit(21);
  await expect(report).toContainText("G(0) = 0.0625.");
  await tap("Use a Poisson count");
  await expect(report).toContainText("G(0) = 0.135335.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPgfIntroDeck,"The whole distribution, including a missing count",[
  [1,[6,1,2],/Coefficient = 0. Selected probability = 1/],
  [6,[6,1,2],/Weight total = 15. k = 1 \/ 15/],
  [11,[6,1,2],/c = -0.05. F\(1\) = 1. Invalid coefficient/],
  [16,[6,1,2],/G\(0.5\) = 0.203125/],
  [21,[6,1,2],/Even = 0.75. Odd = 0.25. G\(-1\) = 0.5/]
]);

test("9231 FS 5.1 touch tracks missing terms, renormalisation, signs, inputs and parity",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPgfIntroDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPgfIntroDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Selected probability = 0.");
  await tap("Include all lower powers");
  await expect(report).toContainText("probability = 0.75.");
  await touch(390);
  await expect(report).toContainText("probability = 1.");
  await visit(6);
  await expect(report).toContainText("Weight total = 10.");
  await tap("Double the last weight");
  await expect(report).toContainText("k = 1 / 13.");
  await visit(11);
  await expect(report).toContainText("Invalid coefficient");
  await tap("Reduce the weight at two to 0.25");
  await expect(report).toContainText("c = 0.15. F(1) = 1. Valid PGF");
  await visit(16);
  await expect(report).toContainText("G(0.5) = 0.421875.");
  await tap("Move the mass at zero to three");
  await expect(report).toContainText("G(0.5) = 0.203125.");
  await visit(21);
  await expect(report).toContainText("G(-1) = 0.25.");
  await tap("Move the odd outcome from one to three");
  await expect(report).toContainText("G(-1) = 0.25.");
  await touch(220);
  await expect(report).toContainText("G(-1) = 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamMixedDeck,"Mixed examination problems · 1",[
  [1,[6,1,2],/S = 6. Exact p = 260 \/ 512/],
  [6,[6,1,2],/P = 9. Q = 36. Exact p = 33 \/ 512/],
  [11,[6,1,2],/Reversed A = 16. Cutoff = 11. Exact p = 52 \/ 126/],
  [16,[6,1,2],/z = 1.2646. Approximate p = 0.103/],
  [21,[6,1,2],/z = 2.0357. Approximate p = 0.04178/]
]);

test("9231 FS 4.10 touch compares the decisions in all five independent and matched investigations",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await tap("Allow either direction");
  await expect(report).toContainText("20 / 512. Reject");
  await touch(135);
  await expect(report).toContainText("92 / 512. Do not reject");
  await visit(6);
  await tap("Reverse the change and alternative");
  await expect(report).toContainText("P = 5. Q = 40. Exact p = 10 / 512.");
  await visit(11);
  await expect(report).toContainText("4 / 126. Reject");
  await tap("Test for either shift");
  await expect(report).toContainText("8 / 126. Do not reject");
  await visit(16);
  await expect(report).toContainText("z = -1.6682. Approximate p = 0.04764.");
  await tap("Follow Q instead of P");
  await expect(report).toContainText("z = 1.6682. Approximate p = 0.04764.");
  await visit(21);
  await expect(report).toContainText("0.04662. Reject");
  await tap("Allow either shift");
  await expect(report).toContainText("0.09324. Do not reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamCompareDeck,"Comparing and evaluating statistical tests · 1",[
  [1,[6,1,2],/Mean = 24.222. Median = 17. Positive signs = 4/],
  [6,[6,1,2],/Sign p = 18 \/ 256. Signed-rank p = 28 \/ 256/],
  [11,[6,1,2],/Mean difference = 2.1667. Sample variance = 616.5667/],
  [16,[6,1,2],/Mean saving = 6 s. Order contribution = 3 s/],
  [21,[6,1,2],/Sample size = 400. Expected mean = 55. Bias = 5/]
]);

test("9231 FS 4.9 touch compares two tests, diagnoses broken pairs and balances both sequences",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamCompareDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamCompareDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await tap("Raise the proposed median to 18.5");
  await expect(report).toContainText("Positive signs = 4.");
  await visit(6);
  await expect(report).toContainText("Sign p = 9 / 256. Signed-rank p = 14 / 256.");
  await touch(135);
  await tap("Plan a two-sided comparison");
  await expect(report).toContainText("Sign p = 18 / 256. Signed-rank p = 6 / 256.");
  await visit(11);
  await expect(report).toContainText("Sample variance = 12.5667");
  await tap("Misalign the second column for diagnosis");
  await expect(report).toContainText("Sample variance = 110.1667");
  await visit(16);
  await tap("Increase the practice benefit to six");
  await expect(report).toContainText("Mean saving = 9 s.");
  await touch(220);
  await expect(report).toContainText("Mean saving = 3 s. Order contribution = 0 s.");
  await visit(21);
  await tap("Recruit ten times as many in each block");
  await expect(report).toContainText("Sample size = 400. Expected mean = 55. Bias = 5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamRankNormalDeck,"Normal approximations for rank-sum tests · 1",[
  [1,[6,1,2],/Ascending A = 300. Reversed A = 240. Ascending B = 330/],
  [6,[6,1,2],/Mean = 357. Variance = 1428. Standard deviation = 37.7889/],
  [11,[6,1,2],/z = 1.7167. Approximate p = 0.04302/],
  [16,[6,1,2],/Reversed. z = 1.3167. Approximate p = 0.09398/],
  [21,[6,1,2],/Uncorrected comparison. z = 2.0333. Approximate p = 0.04202/]
]);

test("9231 FS 4.8 touch moves one integer across the critical boundary and checks both sample directions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamRankNormalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamRankNormalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Ascending A = 315. Reversed A = 225.");
  await tap("Reverse the selected ranks");
  await expect(lab.locator("tbody tr").first().locator("td")).toHaveText(["14","22"]);
  await visit(6);
  await tap("Increase the other sample from 20 to 24");
  await expect(report).toContainText("Mean = 300. Variance = 1200.");
  await visit(11);
  await tap("Compare neighbouring p-values");
  await touch(177);
  await expect(report).toContainText("0.05298. Do not reject");
  await touch(220);
  await expect(report).toContainText("0.04947. Reject");
  await visit(16);
  await expect(report).toContainText("Ascending. z = -1.65.");
  await tap("Use the reversed sum for B");
  await expect(report).toContainText("Reversed. z = 1.65. Approximate p = 0.04947.");
  await visit(21);
  await expect(report).toContainText("0.05118. Do not reject");
  await tap("Compare without continuity correction");
  await expect(report).toContainText("0.04922. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamRankSumDeck,"Wilcoxon rank-sum tests · 1",[
  [1,[6,1,2],/A = 27. B = 28. Total = 55/],
  [6,[6,1,2],/A = 28. B = 27. Reversed A = 16/],
  [11,[6,1,2],/Compare 28 with 13. Exact p = 192 \/ 210. Do not reject/],
  [16,[6,1,2],/Compare 16 with 12. Exact p = 54 \/ 210/],
  [21,[6,1,2],/Compare 21 with 19. Exact p = 28 \/ 252/]
]);

test("9231 FS 4.7 touch keeps the smaller group and exact probabilities through a reversal",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamRankSumDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamRankSumDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("A = 16. B = 39.");
  await touch(220);
  await expect(report).toContainText("A = 17. B = 38.");
  await visit(6);
  await tap("Display ranks from largest to smallest");
  await expect(report).toContainText("Reversed A = 13.");
  await visit(11);
  await expect(report).toContainText("7 / 210. Reject.");
  await tap("Predict lower values for A");
  await expect(report).toContainText("206 / 210. Do not reject.");
  await visit(16);
  await expect(report).toContainText("Compare 13 with 13. Exact p = 7 / 210. Reject.");
  await tap("Test for either shift");
  await expect(report).toContainText("Compare 13 with 12. Exact p = 14 / 210. Do not reject.");
  await tap("Test for either shift");
  await expect(report).toContainText("7 / 210. Reject.");
  await visit(21);
  await tap("Use B for the calculation");
  await expect(report).toContainText("Compare 19 with 19. Exact p = 12 / 252. Reject.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamSignedNormalDeck,"Normal approximations for signed-rank tests · 1",[
  [1,[6,1,2],/Mean of P = 18. Variance of P = 51/],
  [6,[6,1,2],/Mean = 189. Standard deviation = 41.6233/],
  [11,[6,1,2],/Uncorrected comparison. z = 2. Approximate p = 0.02275/],
  [16,[6,1,2],/Using Q. z = 1.3. Approximate p = 0.0968/],
  [21,[6,1,2],/Two-sided. z = 2.2429. Approximate p = 0.02491/]
]);

test("9231 FS 4.6 touch reflects corrected rank cuts and exposes a borderline decision",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamSignedNormalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamSignedNormalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await tap("Show variance contributions");
  await expect(report).toContainText("Variance of P = 22.75");
  await touch(390);
  await expect(report).toContainText("Variance of P = 96.25");
  await visit(6);
  await expect(report).toContainText("Shaded from 115 to 185.");
  await tap("Shade two standard deviations each way");
  await expect(report).toContainText("Shaded from 80 to 220.");
  await visit(11);
  await expect(report).toContainText("0.05021. Do not reject");
  await tap("Compare without the half step");
  await expect(report).toContainText("0.04875. Reject");
  await visit(16);
  await expect(report).toContainText("Using P. z = -1.6429. Approximate p = 0.05021");
  await tap("Express the same event using Q");
  await expect(report).toContainText("Using Q. z = 1.6429. Approximate p = 0.05021");
  await visit(21);
  await expect(report).toContainText("0.05033. Do not reject");
  await tap("Use both tails");
  await expect(report).toContainText("0.02517. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamMatchedDeck,"Wilcoxon matched-pairs signed-rank tests · 1",[
  [1,[6,1,2],/Last D = 6.5 s. Faster on 5 of 7 jobs/],
  [6,[6,1,2],/Last R = 6. P = 26. Q = 2. T = 2/],
  [11,[6,1,2],/Compare Q = 6 with 3. Exact p = 14 \/ 128. Do not reject/],
  [16,[6,1,2],/Compare T = 6 with 3. Exact p = 28 \/ 256. Do not reject/],
  [21,[6,1,2],/Compare P = 9 with 5. Exact p = 33 \/ 1024. Do not reject/]
]);

test("9231 FS 4.5 touch keeps both records together, reverses the claim and compares planned levels",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamMatchedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamMatchedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Last D = -3.5 s.");
  await tap("Make the last job slower");
  await expect(report).toContainText("Last D = 3.5 s.");
  await visit(6);
  await tap("Reverse the subtraction");
  await expect(report).toContainText("Last R = 3. P = 26. Q = 2.");
  await visit(11);
  await expect(report).toContainText("Compare P = 3 with 3. Exact p = 5 / 128. Reject.");
  await tap("Use old minus new and reverse the alternative");
  await expect(report).toContainText("Compare Q = 3 with 3. Exact p = 5 / 128. Reject.");
  await touch(220);
  await expect(report).toContainText("Compare Q = 4 with 3. Exact p = 7 / 128. Do not reject.");
  await visit(16);
  const pair=lab.locator("tbody tr").nth(1).locator("td");
  await expect(pair).toHaveText(["31","28","-3","-3"]);
  await tap("Add the same delay to both times in each pair");
  await expect(pair).toHaveText(["35","32","-3","-3"]);
  await expect(report).toContainText("Compare T = 3 with 3. Exact p = 10 / 256. Reject.");
  await visit(21);
  await expect(report).toContainText("Compare P = 8 with 10. Exact p = 25 / 1024. Reject.");
  await tap("Use a 1% test");
  await expect(report).toContainText("Compare P = 8 with 5. Exact p = 25 / 1024. Do not reject.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamSignedDeck,"Single-sample Wilcoxon signed-rank tests · 1",[
  [1,[6,1,2],/Final signed rank = -5. P = 11. Q = 10/],
  [6,[6,1,2],/P = 15. Q = 21. T = 15. Total = 36/],
  [11,[6,1,2],/Positive signs = 8. P = 38. Q = 7. Exact p = 19 \/ 512/],
  [16,[6,1,2],/Compare P = 30 with 5. Exact p = 246 \/ 256. Do not reject/],
  [21,[6,1,2],/Compare T = 6 with 3. Exact p = 28 \/ 256. Do not reject/]
]);

test("9231 FS 4.4 touch moves a signed rank, reflects the null law and changes the preselected tail",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamSignedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamSignedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Final signed rank = 4.");
  await tap("Move the last reading below 40");
  await expect(report).toContainText("Final signed rank = -4.");
  await visit(6);
  await tap("Reverse every sign");
  await expect(report).toContainText("P = 9. Q = 27.");
  await visit(11);
  await touch(390);
  await expect(report).toContainText("Exact p = 33 / 512.");
  await tap("Double all the deviations");
  await expect(report).toContainText("Exact p = 33 / 512.");
  await visit(16);
  await expect(report).toContainText("Compare Q = 5 with 5. Exact p = 10 / 256. Reject.");
  await tap("Test for a decrease");
  await expect(report).toContainText("Compare P = 31 with 5. Exact p = 249 / 256. Do not reject.");
  await visit(21);
  await expect(report).toContainText("Compare T = 4 with 3. Exact p = 14 / 256. Do not reject.");
  await tap("Test for either change");
  await expect(report).toContainText("Compare Q = 4 with 5. Exact p = 7 / 256. Reject.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamPairedSignDeck,"Paired sign tests and normal approximations · 1",[
  [1,[6,1,2],/Positive signs = 1. Negative signs = 7/],
  [6,[6,1,2],/Exact p = 112 \/ 1024. Do not reject/],
  [11,[6,1,2],/Uncorrected comparison. z = 2.25. Approximate p = 0.01222/],
  [16,[6,1,2],/Reversed. z = 1.7. Approximate p = 0.04457/],
  [21,[6,1,2],/Two-sided. z = 2.3. Approximate p = 0.02145/]
]);

test("9231 FS 4.3 touch keeps all links and reflects the corrected boundary when the paired difference is reversed",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamPairedSignDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamPairedSignDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Positive signs = 7.");
  await tap("Subtract after from before");
  await expect(report).toContainText("Positive signs = 1.");
  await visit(6);
  await expect(report).toContainText("Exact p = 11 / 1024.");
  await tap("Use a two-sided alternative");
  await expect(report).toContainText("Exact p = 22 / 1024.");
  await visit(11);
  await expect(report).toContainText("z = 1.625. Approximate p = 0.05208. Do not reject");
  await tap("Compare without the half step");
  await expect(report).toContainText("z = 1.75. Approximate p = 0.04006. Reject");
  await visit(16);
  await expect(report).toContainText("Original. z = -1.9. Approximate p = 0.02872.");
  await tap("Reverse the differences and the alternative");
  await expect(report).toContainText("Reversed. z = 1.9. Approximate p = 0.02872.");
  await visit(21);
  await expect(report).toContainText("Two-sided. z = 1.7. Approximate p = 0.08913.");
  await tap("Use both tails");
  await expect(report).toContainText("Upper. z = 1.7. Approximate p = 0.04457.");
  await touch(390);
  await expect(report).toContainText("Upper. z = 2.7.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamSignDeck,"Single-sample sign tests · 1",[
  [1,[6,1,2],/S = 3. Negative signs = 5. Null mean = 4/],
  [6,[6,1,2],/Point probability = 45 \/ 1024/],
  [11,[6,1,2],/Upper p = 37 \/ 256/],
  [16,[6,1,2],/Two-sided p = 4096 \/ 4096/],
  [21,[6,1,2],/Reject for S ≤ 2 or S ≥ 10. Size = 158 \/ 4096/]
]);

test("9231 FS 4.2 touch includes each observed outcome, reflects counts and chooses the planned sign tail",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamSignDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamSignDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]"),bars=lab.locator("svg [data-band]");
  await visit(1);
  await expect(report).toContainText("S = 7.");
  await tap("Replace 8 by 21");
  await expect(report).toContainText("S = 8.");
  await visit(6);
  await expect(report).toContainText("Upper p = 56 / 1024");
  await expect(bars).toHaveCount(3);
  await tap("Show the observed count alone");
  await expect(bars).toHaveCount(1);
  await expect(report).toContainText("Point probability = 45 / 1024");
  await visit(11);
  await expect(report).toContainText("Lower p = 9 / 256");
  await tap("Test for an increase");
  await expect(report).toContainText("Upper p = 255 / 256");
  await visit(16);
  await tap("Reflect the observed count");
  await expect(report).toContainText("Two-sided p = 158 / 4096");
  await touch(305);
  await expect(bars).toHaveCount(13);
  await visit(21);
  await expect(report).toContainText("Reject for S ≤ 1. Size = 9 / 256");
  await tap("Use a two-sided test");
  await expect(report).toContainText("Reject for S ≤ 0 or S ≥ 8. Size = 2 / 256");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNonparamIntroDeck,"Understanding non-parametric tests · 1",[
  [1,[6,1,2],/Mean = 10.143. Median = 7/],
  [6,[8,1,2],/Positive signs = 3. Negative signs = 3/],
  [11,[6,1,2],/S = 3. P = 10. Q = 11/],
  [16,[6,1,2],/Positive changes = 2. Median D = -4. Difference of medians = -3/],
  [21,[6,1,2],/A rank sum = 18. B rank sum = 10/]
]);

test("9231 FS 4.1 touch distinguishes paired signs, rank order and independent group labels",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNonparamIntroDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNonparamIntroDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Mean = 7. Median = 7.");
  await touch(390);
  await expect(report).toContainText("Mean = 11.571. Median = 7.");
  await visit(6);
  await tap("Increase the largest reading by 20");
  await expect(report).toContainText("Positive signs = 4. Negative signs = 2.");
  await expect(lab.getByRole("table")).toContainText("46");
  await touch(390);
  await expect(report).toContainText("Positive signs = 3.");
  await visit(11);
  await expect(report).toContainText("S = 4. P = 16. Q = 5.");
  await tap("Make the final difference negative");
  await expect(report).toContainText("S = 3. P = 11. Q = 10.");
  await visit(16);
  await expect(report).toContainText("Median D = 3.5. Difference of medians = 3.");
  await tap("Use before minus after");
  await expect(report).toContainText("Median D = -3.5. Difference of medians = -3.");
  await visit(21);
  await expect(report).toContainText("A rank sum = 11. B rank sum = 17.");
  await tap("Exchange the two extreme group labels");
  await expect(report).toContainText("A rank sum = 17. B rank sum = 11.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiMixedDeck,"Mixed examination problems · 1",[
  [1,[6,1,2],/Source and channel. χ² = 0.9448. df = 2/],
  [6,[6,1,2],/Fitted p = 0.5. χ² = 1.75. df = 2/],
  [11,[6,1,2],/Fully specified. χ² = 11.6687. df = 3/],
  [16,[6,1,2],/Test groups = 2. χ² = 7.2. df = 2. Cut = 5.991. Reject/],
  [21,[6,1,2],/First expectation = 10. χ² = 15.6. df = 2/]
]);

test("9231 FS 3.10 touch selects a test, fits from raw summaries and keeps the classification after pooling",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Overall fit. χ² = 6.075. df = 2. Cut = 5.991. Reject");
  await tap("Test independence by source");
  await expect(report).toContainText("Source and channel. χ² = 0.2283. df = 2. Cut = 5.991. Do not reject");
  await expect(lab.getByRole("table")).toContainText("14 / 14.5");
  await visit(6);
  await expect(report).toContainText("Expected count below 5");
  await tap("Join four and later");
  await expect(report).toContainText("χ² = 1.75. df = 2");
  await visit(11);
  await expect(report).toContainText("χ² = 3.9422. df = 1. Cut = 3.841. Reject");
  await tap("Specify both parameters in advance");
  await expect(report).toContainText("χ² = 3.9422. df = 3. Cut = 7.815. Do not reject");
  await visit(16);
  await tap("Combine both delay groups");
  await expect(report).toContainText("χ² = 7.2. df = 2. Cut = 5.991. Reject");
  await touch(220);
  await expect(report).toContainText("χ² = 3.2. df = 2. Cut = 5.991. Do not reject");
  await visit(21);
  await expect(report).toContainText("χ² = 3.4667. df = 2. Cut = 5.991. Do not reject");
  await tap("Use a double-sized sample");
  await expect(report).toContainText("χ² = 6.9333. df = 2. Cut = 5.991. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiReverseDeck,"Interpretation and reverse problems · 1",[
  [1,[6,1,2],/A = 24%. B = 8%. χ² = 6. df = 1/],
  [6,[6,1,2],/Multiplier = 7. χ² = 8.4. df = 2. Cut = 9.210. Do not reject/],
  [11,[6,1,2],/First minus expected = -9. χ² = 8.1. df = 2/],
  [16,[6,1,2],/Upper cuts = 7.779, 9.488, 13.277. 0.01 < p < 0.05/],
  [21,[6,1,2],/Distance = 6. χ² = 6. df = 1. Cut = 3.841. Reject/]
]);

test("9231 FS 3.9 touch recovers reverse-test branches and checks upper-tail intervals and sample sizes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiReverseDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiReverseDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("A = 16%. B = 32%. χ² = 6.");
  await tap("Move failures towards A");
  await expect(report).toContainText("A = 24%. B = 8%. χ² = 6.");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("Multiplier = 5. χ² = 6. df = 2. Cut = 5.991. Reject");
  await tap("Test at 1%");
  await expect(report).toContainText("Cut = 9.210. Do not reject");
  await visit(11);
  await expect(report).toContainText("First minus expected = 6. χ² = 3.6");
  await tap("Use the smaller first count");
  await expect(report).toContainText("First minus expected = -6. χ² = 3.6");
  await visit(16);
  await expect(report).toContainText("0.01 < p < 0.05");
  await tap("Use four degrees of freedom");
  await expect(report).toContainText("0.05 < p < 0.10");
  await visit(21);
  await expect(lab.getByRole("table")).toContainText("25 / 20");
  await tap("Move below expectation");
  await expect(lab.getByRole("table")).toContainText("15 / 20");
  await expect(report).toContainText("Cut = 3.841. Reject");
  await touch(220);
  await expect(report).toContainText("Cut = 3.841. Do not reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiMergingDeck,"Combining rows and columns · 1",[
  [1,[6,1,2],/Columns = 2. χ² = 2.6667. df = 1/],
  [6,[6,1,2],/Rows = 2. χ² = 5.625. df = 1/],
  [11,[6,1,2],/Minimum expected = 4. Expected cells below 5 = 2/],
  [16,[6,1,2],/Last column total = 50. χ² = 6. df = 1/],
  [21,[6,1,2],/Final shape = 3 by 2. χ² = 6. df = 2. Cut = 5.991. Reject/]
]);

test("9231 FS 3.8 touch rechecks every expected frequency after a complete row or column merger",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiMergingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiMergingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]"),table=lab.getByRole("table");
  await visit(1);
  await expect(report).toContainText("Expected cells below 5 = 2");
  await tap("Join middle and high");
  await touch(390);
  await expect(table).toContainText("16 / 20");
  await expect(report).toContainText("χ² = 2.6667. df = 1");
  await visit(6);
  await expect(table).toContainText("6 / 4.8");
  await tap("Group ages 10 to 19");
  await expect(table).toContainText("29 / 24");
  await expect(report).toContainText("χ² = 3.9063. df = 1");
  await visit(11);
  await expect(report).toContainText("Expected cells below 5 = 5");
  await tap("Increase merge stage");
  await expect(report).toContainText("Expected cells below 5 = 2");
  await tap("Increase merge stage");
  await expect(report).toContainText("Minimum expected = 30. χ² = 2.1333. df = 1");
  await expect(table).toContainText("34 / 30");
  await visit(16);
  await tap("Combine staff bookings");
  await expect(report).toContainText("χ² = 4.1667. df = 1. Cut = 3.841. Reject");
  await visit(21);
  await tap("Combine all repeat visits");
  await expect(report).toContainText("χ² = 4.1667. df = 2. Cut = 5.991. Do not reject");
  await touch(305);
  await expect(report).toContainText("χ² = 6. df = 2. Cut = 5.991. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiIndependenceDeck,"Contingency tables and independence · 1",[
  [1,[6,1,2],/AM tea expected = 42. Contribution = 0.8571. χ² = 7.1429/],
  [6,[6,1,2],/A blue expected = 18. χ² = 5.3333. df = 2/],
  [11,[6,1,2],/Each contribution = 4.9. χ² = 19.6. df = 1/],
  [16,[6,1,2],/A and X expected = 15. χ² = 9. df = 2/],
  [21,[6,1,2],/Level = 1%. χ² = 9.8. df = 4. Cut = 13.277. Do not reject/]
]);

test("9231 FS 3.7 touch checks row and column totals through transfers, transposition and changes of significance",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiIndependenceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiIndependenceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]"),table=lab.getByRole("table");
  await visit(1);
  await expect(table).toContainText("46 / 42");
  await tap("Reverse the transfer");
  await expect(table).toContainText("38 / 42");
  await expect(report).toContainText("χ² = 3.1746. df = 1");
  await visit(6);
  await expect(report).toContainText("χ² = 8.3333. df = 2");
  await tap("Swap the second and third columns instead");
  await expect(report).toContainText("χ² = 5.3333. df = 2");
  await visit(11);
  await expect(report).toContainText("χ² = 3.2. df = 1. Cut = 3.841. Do not reject");
  await tap("Double the sample at the same proportions");
  await expect(report).toContainText("χ² = 6.4. df = 1. Cut = 3.841. Reject");
  await visit(16);
  await expect(table.getByRole("row")).toHaveCount(4);
  await tap("Exchange rows and columns");
  await expect(table.getByRole("row")).toHaveCount(5);
  await expect(report).toContainText("χ² = 6.25. df = 2");
  await visit(21);
  await expect(report).toContainText("Cut = 9.488. Reject");
  await tap("Use the 1% level");
  await expect(report).toContainText("Cut = 13.277. Do not reject");
  await touch(390);
  await expect(report).toContainText("Cut = 13.277. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiNormalDeck,"Testing normal distribution models · 1",[
  [1,[6,1,2],/Limits = 99.5 and 101.5. z = -0.25 and 0.75. Expected count = 74.416/],
  [6,[6,1,2],/z = -2. Probability = 0.02275. Expected count = 4.55/],
  [11,[6,1,2],/Fitted mean. χ² = 9.3989. df = 2. Cut = 5.991. Reject/],
  [16,[6,1,2],/One estimate. χ² = 14.961. df = 3/],
  [21,[6,1,2],/Groups = 4. χ² = 5.4684. df = 3. Cut = 7.815. Do not reject/]
]);

test("9231 FS 3.6 touch rebuilds rounded limits and normal tail groups before a fitted decision",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiNormalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiNormalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Limits = 98 and 100. z = -1 and 0. Expected count = 68.269");
  await tap("Record to the nearest unit");
  await expect(report).toContainText("Limits = 97.5 and 99.5. z = -1.25 and -0.25. Expected count = 59.129");
  await visit(6);
  await touch(305);
  await expect(report).toContainText("z = 2. Probability = 0.02275");
  await tap("Inspect the lower tail");
  await expect(report).toContainText("z = -2. Probability = 0.02275");
  await visit(11);
  await expect(report).toContainText("χ² = 6.9488. df = 3. Cut = 7.815. Do not reject");
  await tap("Estimate the mean from the sample");
  await expect(report).toContainText("χ² = 6.9488. df = 2. Cut = 5.991. Reject");
  await visit(16);
  await expect(report).toContainText("Two estimates. χ² = 6.9594. df = 2. Cut = 5.991. Reject");
  await tap("Supply the variance in advance");
  await expect(report).toContainText("One estimate. χ² = 6.9594. df = 3. Cut = 7.815. Do not reject");
  await visit(21);
  await expect(report).toContainText("Groups = 6. Expected count below 5");
  await tap("Combine both tails");
  await touch(390);
  await expect(report).toContainText("Groups = 4. χ² = 9.7532. df = 3. Cut = 7.815. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiContinuousDeck,"Goodness of fit for continuous distributions · 1",[
  [1,[6,1,2],/Area = 0.2. Expected count = 24/],
  [6,[6,1,2],/Area = 0.28. Expected count = 28/],
  [11,[6,1,2],/Probability = 0.015625. Expected count = 2.5/],
  [16,[6,1,2],/Final classes = 3. χ² = 4.2. df = 2/],
  [21,[6,1,2],/Uniform. χ² = 10.6. df = 3. Cut = 7.815. Reject/]
]);

test("9231 FS 3.5 touch links probability bands and CDF differences to the continuous fit test",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiContinuousDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiContinuousDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Expected count = 12.");
  await touch(390);
  await tap("Use width two");
  await expect(report).toContainText("Expected count = 24.");
  await visit(6);
  await expect(report).toContainText("Area = 0.12. Expected count = 12.");
  await touch(305);
  await expect(report).toContainText("Area = 0.28. Expected count = 28.");
  await visit(11);
  await expect(report).toContainText("Probability = 0.0625. Expected count = 10.");
  await tap("Include the full upper tail");
  await expect(report).toContainText("Probability = 0.125. Expected count = 20.");
  await visit(16);
  await tap("Join the last intervals");
  await expect(report).toContainText("χ² = 2.1429. df = 2");
  await touch(390);
  await expect(report).toContainText("χ² = 6.9429. df = 2. Cut = 5.991. Reject");
  await visit(21);
  await expect(report).toContainText("Rising. χ² = 3.6571. df = 3. Cut = 7.815. Do not reject");
  await tap("Test a uniform law");
  await expect(report).toContainText("Uniform. χ² = 14.6. df = 3. Cut = 7.815. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiEstimatedDeck,"Goodness of fit with estimated parameters · 1",[
  [1,[6,1,2],/Stated p = 0.5. χ² = 5.1733. df = 3/],
  [6,[6,1,2],/Fitted mean = 1. χ² = 7.1297. df = 2. Cut = 5.991. Reject/],
  [11,[6,1,2],/Fitted p = 0.4969. χ² = 1.072. df = 2/],
  [16,[6,1,2],/Stated p = 0.5. χ² = 13.0667. df = 2/],
  [21,[6,1,2],/Fitted p = 0.2. Groups = 2. No positive degrees of freedom/]
]);

test("9231 FS 3.4 touch distinguishes fixed and fitted parameters and retains open-group trial totals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiEstimatedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiEstimatedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Fitted p = 0.4. χ² = 0.9259");
  await tap("Use a preassigned half");
  await expect(report).toContainText("Stated p = 0.5. χ² = 14.7733. df = 3");
  await visit(6);
  await tap("Pool the upper counts");
  await expect(report).toContainText("Fitted mean = 1. χ² = 3.3241");
  await touch(390);
  await expect(report).toContainText("Fitted mean = 1. χ² = 12.4575");
  await visit(11);
  await expect(report).toContainText("Fitted p = 0.5. χ² = 1.5. df = 3");
  await touch(50);
  await expect(report).toContainText("Fitted p = 0.5161. Expected count below 5");
  await tap("Collect all waits from four");
  await expect(report).toContainText("χ² = 1.4475. df = 2");
  await visit(16);
  await expect(report).toContainText("χ² = 4.2667. df = 1. Cut = 3.841. Reject");
  await tap("Set one half in advance");
  await expect(report).toContainText("χ² = 4.2667. df = 2. Cut = 5.991. Do not reject");
  await visit(21);
  await tap("Increase pair case");
  await expect(report).toContainText("No positive degrees of freedom");
  await tap("Increase pair case");
  await expect(report).toContainText("Groups = 3. χ² = 0.64. df = 1");
  await visit(29);
  await expect(report).toContainText("Groups = 3. χ² = 4. df = 1. Cut = 3.841. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiSpecifiedDeck,"Goodness of fit for specified discrete distributions · 1",[
  [1,[6,1,2],/Each expectation = 50. χ² = 13.12. df = 3. Cut = 7.815. Reject/],
  [6,[6,1,2],/Expected threes = 5.12. χ² = 13.6343. df = 3/],
  [11,[6,1,2],/Last expectation = 12. χ² = 1.125. df = 3/],
  [16,[6,1,2],/Last expectation = 8.03. χ² = 5.6957. df = 3/],
  [21,[6,1,2],/Groups = 3. χ² = 6.4. df = 2. Cut = 5.991. Reject/]
]);

test("9231 FS 3.3 touch preserves complete support while changing the specified discrete model",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiSpecifiedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiSpecifiedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("χ² = 4. df = 3");
  await tap("Repeat the counts twice");
  await expect(report).toContainText("χ² = 8. df = 3. Cut = 7.815. Reject");
  await visit(6);
  await expect(report).toContainText("Expected threes = 10. χ² = 1.0667");
  await tap("Specify a probability of 0.4");
  await expect(report).toContainText("Expected threes = 5.12. χ² = 13.1713");
  await visit(11);
  await touch(390);
  await expect(report).toContainText("χ² = 13.125. df = 4. Cut = 9.488. Reject");
  await tap("Report four trials or more");
  await expect(report).toContainText("χ² = 1.125. df = 3. Cut = 7.815. Do not reject");
  await visit(16);
  await expect(report).toContainText("Last expectation = 1.899. Expected count below 5");
  await tap("Combine three and above");
  await expect(report).toContainText("Last expectation = 8.03. χ² = 2.6513");
  await touch(390);
  await expect(report).toContainText("χ² = 7.8704. df = 3. Cut = 7.815. Reject");
  await visit(21);
  await tap("Join both extreme pairs");
  await expect(report).toContainText("Groups = 3. χ² = 6.4. df = 2");
  await touch(220);
  await expect(report).toContainText("Cut = 5.991. Do not reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiPoolingDeck,"Combining categories and degrees of freedom · 1",[
  [1,[6,1,2],/Minimum expected = 6. All expectations meet/],
  [6,[6,1,2],/Final groups = 4. χ² = 1.75. df = 3. Cut = 7.815. Do not reject/],
  [11,[6,1,2],/Small expectations = 1. Expected count below 5/],
  [16,[6,1,2],/Calculation = 8 − 1 − 1 = 6. Use row 6/],
  [21,[6,1,2],/Original tail contributions = 3.75. Expected count below 5/]
]);

test("9231 FS 3.2 touch retains both totals when grouping ordered scores and checks the remaining degrees of freedom",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiPoolingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiPoolingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]"),rows=lab.getByRole("row");
  await visit(1);
  await expect(report).toContainText("Minimum expected = 4.5. Combine");
  await touch(220);
  await tap("Observe eight in the last group");
  await expect(report).toContainText("Minimum expected = 5. All expectations meet");
  await visit(6);
  await expect(rows).toHaveCount(6);
  await tap("Combine groups 4 and 5");
  await expect(rows).toHaveCount(5);
  await touch(390);
  await expect(report).toContainText("χ² = 1.75. df = 3");
  await visit(11);
  await expect(report).toContainText("Small expectations = 3");
  await tap("Increase grouping stage");
  await expect(report).toContainText("Small expectations = 1");
  await tap("Increase grouping stage");
  await expect(report).toContainText("χ² = 0.25. df = 3");
  await visit(16);
  await tap("Increase estimated parameters");
  await tap("Increase estimated parameters");
  await expect(report).toContainText("Use row 1.");
  await touch(50);
  await expect(report).toContainText("No valid row.");
  await visit(21);
  await tap("Inspect the original four groups");
  await expect(report).toContainText("χ² = 5.3333. df = 2. Cut = 5.991. Do not reject");
  await touch(390);
  await expect(report).toContainText("χ² = 8.3333. df = 2. Cut = 5.991. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChiIntroductionDeck,"Introduction to chi-squared tests · 1",[
  [1,[6,1,2],/Expected counts = 26.667, 26.667, 26.667. Total before rounding = 80/],
  [6,[6,1,2],/Receiving group = 1.8. Group 3 = 1.2. χ² = 3/],
  [11,[6,1,2],/Each expectation = 40. χ² = 10.4. df = 3. Cut = 7.815. Reject/],
  [16,[6,1,2],/χ² = 8. df = 4. Cut = 9.488. Do not reject/],
  [21,[6,1,2],/χ² = 8.0667. df = 2. Cut = 9.210. Do not reject/]
]);

test("9231 FS 3.1 touch compares frequencies and contributions before choosing the upper-tail reference",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChiIntroductionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChiIntroductionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]"),table=lab.getByRole("table");
  await visit(1);
  await expect(table.getByRole("columnheader")).toHaveCount(4);
  await touch(305);
  await expect(report).toContainText("Expected counts = 20, 40, 20");
  await tap("Use equal probabilities");
  await expect(table.getByRole("cell",{name:"26.667",exact:true})).toHaveCount(3);
  await fits(page);
  await visit(6);
  await expect(report).toContainText("Receiving group = 3.6. Group 3 = 1.2.");
  await tap("Transfer into the second group");
  await expect(report).toContainText("Receiving group = 1.8. Group 3 = 1.2.");
  await visit(11);
  await expect(report).toContainText("χ² = 5.2. df = 3. Cut = 7.815. Do not reject");
  await tap("Double every count");
  await expect(report).toContainText("χ² = 10.4. df = 3. Cut = 7.815. Reject");
  await visit(16);
  await expect(table).toHaveCount(0);
  await expect(report).toContainText("Cut = 5.991. Reject");
  await tap("Use four degrees of freedom");
  await expect(report).toContainText("Cut = 9.488. Do not reject");
  await visit(21);
  await expect(report).toContainText("Cut = 5.991. Reject");
  await tap("Use a 1% level");
  await expect(report).toContainText("Cut = 9.210. Do not reject");
  await touch(390);
  await expect(report).toContainText("Cut = 9.210. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsInferenceProblemsDeck,"Mixed examination problems · 1",[
  [1,[6,1,2],/SE = 0.8. t = 0.5. Cuts = ±2.262. Do not reject/],
  [6,[6,1,2],/df = 12. SE = 0.9354. t = 2.1381. Critical magnitude = 2.179. Do not reject/],
  [11,[6,1,2],/Saving = -1. 95% interval \[-2.182, 0.182\]/],
  [16,[6,1,2],/SE = 1.25. z = 0.2. p = 0.84148. Do not reject/],
  [21,[6,1,2],/Approximate interval \[-0.176, 4.976\]. Includes zero. Does not clear one second/]
]);

test("9231 FS 2.12 touch audits six reports with a change of direction, target, units and confidence",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsInferenceProblemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsInferenceProblemsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Cut = -1.833. Reject");
  await tap("Check any change instead");
  await expect(report).toContainText("Cuts = ±2.262. Do not reject");
  await visit(6);
  await expect(report).toContainText("Critical magnitude = 1.782. Reject");
  await tap("Test for any departure from two");
  await expect(report).toContainText("Critical magnitude = 2.179. Do not reject");
  await visit(11);
  await expect(report).toContainText("Change = -1.5. 95% interval [-2.682, -0.318]");
  await tap("Report time saved");
  await expect(report).toContainText("Saving = 1.5. 95% interval [0.318, 2.682]");
  await visit(16);
  await expect(report).toContainText("p = 0.04550. Reject");
  await tap("Allow a one-unit calibration offset");
  await expect(report).toContainText("p = 0.23014. Do not reject");
  await visit(21);
  await expect(report).toContainText("Excludes zero. Does not clear one second");
  await touch(390);
  await expect(report).toContainText("Excludes zero. Clears one second");
  await tap("Inspect 99% confidence");
  await expect(report).toContainText("Excludes zero. Does not clear one second");
  await visit(30);
  await expect(report).toContainText("t = -2. Cut = -1.833. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsChooseTestDeck,"Choosing and evaluating statistical tests · 1",[
  [1,[6,1,2],/One-sample t, df = 5. Cuts = ±2.571. Do not reject/],
  [6,[6,1,2],/Invalid independent calculation. SE = 4.4385. Statistic = 0.2253/],
  [11,[6,1,2],/Separate SE = 0.3266. Pooled SE = 0.3266/],
  [16,[6,1,2],/Estimated variance = 0.2544. Share from B = 98.25%/],
  [21,[6,1,2],/Actual size = 10%. Cuts = ±1.645. Invalid rule: Do not reject/]
]);

test("9231 FS 2.11 touch uses the stated design, exposes invalid pairing assumptions and counts both tails",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsChooseTestDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsChooseTestDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Exact normal. Cuts = ±1.960. Reject");
  await tap("Increase design setting");
  await expect(report).toContainText("One-sample t, df = 5. Cuts = ±2.571. Do not reject");
  await tap("Increase design setting");
  await tap("Increase distance index");
  await expect(report).toContainText("Paired t, df = 5. Cut = -2.015. Reject");
  await visit(6);
  await expect(report).toContainText("Statistic = 2.8284");
  await tap("Show the mistaken independent calculation");
  await expect(report).toContainText("Invalid independent calculation. SE = 4.4385. Statistic = 0.4506.");
  await visit(11);
  await touch(50);
  await tap("Use equal sample variance estimates");
  await expect(report).toContainText("Separate SE = 0.6325. Pooled SE = 0.9678.");
  await visit(16);
  await expect(report).toContainText("Share from B = 96.15%");
  await tap("Use 900 readings in A");
  await expect(report).toContainText("Share from B = 99.56%");
  await visit(21);
  await expect(report).toContainText("Invalid rule: Reject");
  await tap("Inspect the incorrect rule");
  await expect(report).toContainText("Actual size = 5%. Cuts = ±1.960. Do not reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsIntervalProblemsDeck,"Further confidence interval problems · 1",[
  [1,[6,1,2],/Midpoint = 32. Margin = 2.94. SE = 1.5/],
  [6,[6,1,2],/SE = 1.75. Sample SD = 5.25. Sample variance = 27.5625/],
  [11,[6,1,2],/Original \[0.217, 3.783\]. New \[0.217, 3.783\]. Width ratio = 1/],
  [16,[6,1,2],/Margin = 0.7508. Meets the limit. Minimum n = 68/],
  [21,[6,1,2],/t = 1. Interval \[0.140, 3.860\]. Inside. Do not reject/]
]);

test("9231 FS 2.10 touch recovers missing quantities and identifies the smallest integer meeting a margin",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsIntervalProblemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsIntervalProblemsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("Midpoint = 30. Margin = 2.94");
  await tap("Triple the standard error");
  await expect(report).toContainText("Midpoint = 30. Margin = 0.98");
  await visit(6);
  await expect(report).toContainText("Sample variance = 2.25");
  await tap("Use a 90% interval");
  await expect(report).toContainText("Sample variance = 2.25");
  await visit(11);
  await expect(report).toContainText("Width ratio = 1.3142");
  await tap("Use a pooled t reference");
  await expect(report).toContainText("Width ratio = 1.4224");
  await visit(16);
  await expect(report).toContainText("Exceeds the limit. Minimum n = 97");
  await tap("Increase candidate index");
  await expect(report).toContainText("Meets the limit. Minimum n = 97");
  await tap("Increase level setting");
  await tap("Increase level setting");
  await expect(report).toContainText("Exceeds the limit. Minimum n = 166");
  await visit(21);
  await expect(report).toContainText("Outside. Reject");
  await tap("Use a 10% test");
  await expect(report).toContainText("Inside. Do not reject");
  await touch(50);
  await expect(report).toContainText("Outside. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsGapIntervalDeck,"Confidence intervals for differences in means · 1",[
  [1,[6,1,2],/B − A = -2. Interval \[-3.960, -0.040\]. Width = 3.920/],
  [6,[6,1,2],/SE = 1.4142. 95% interval \[-1.033, 5.033\]/],
  [11,[6,1,2],/Approximate normal method. SE = 0.8969. Interval \[0.242, 3.758\]/],
  [16,[6,1,2],/Mean change = 2. SE = 0.5. Interval \[0.612, 3.388\]. Excludes zero/],
  [21,[6,1,2],/95% interval \[0.694, 5.306\]. Includes 1.5/]
]);

test("9231 FS 2.9 touch reflects signed boundaries, switches interval models and checks a practical threshold",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsGapIntervalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsGapIntervalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("[-4.960, -1.040]");
  await tap("Report B minus A");
  await expect(report).toContainText("[1.040, 4.960]");
  await visit(6);
  await tap("Raise B’s sample variance to 14");
  await expect(report).toContainText("[-0.033, 6.033]");
  await visit(11);
  await expect(report).toContainText("Exact normal method. SE = 1.");
  await tap("Use a large-sample estimate");
  await expect(report).toContainText("Approximate normal method. SE = 0.8969.");
  await visit(16);
  await touch(305);
  await expect(report).toContainText("Includes zero");
  await tap("Halve the deviations in the gains");
  await expect(report).toContainText("Excludes zero");
  await visit(21);
  await expect(report).toContainText("[0.694, 5.306]. Entirely above 0.");
  await tap("Compare with a gap of 1.5");
  await expect(report).toContainText("[0.694, 5.306]. Includes 1.5.");
  await touch(390);
  await expect(report).toContainText("[1.694, 6.306]. Entirely above 1.5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsMeanIntervalDeck,"Confidence intervals for one mean · 1",[
  [1,[6,1,2],/Area per tail = 0.025. Column = 0.975. Multiplier = 2.306/],
  [6,[6,1,2],/Mean = 22. s² = 1.25. SE = 0.5. Interval \[20.612, 23.388\]/],
  [11,[6,1,2],/df = 9. Multiplier = 1.833. Width = 3.478/],
  [16,[6,1,2],/Student interval \[49.094, 53.706\]. Includes 50/],
  [21,[6,1,2],/Covers 100. Total covering = 8 of 9/]
]);

test("9231 FS 2.8 touch compares equal-tail multipliers, controlled widths and repeated coverage",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsMeanIntervalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsMeanIntervalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Multiplier = 1.960");
  await tap("Use Student with 8 degrees of freedom");
  await expect(report).toContainText("Multiplier = 2.306");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("[17.224, 22.776]");
  await tap("Halve all deviations");
  await expect(report).toContainText("[18.612, 21.388]");
  await visit(11);
  await expect(report).toContainText("df = 8. Multiplier = 2.306. Width = 4.612");
  await tap("Use 90% confidence");
  await expect(report).toContainText("Multiplier = 1.860. Width = 3.719");
  await visit(16);
  await expect(report).toContainText("Excludes 50");
  await tap("Estimate the spread from the sample");
  await expect(report).toContainText("Includes 50");
  await visit(21);
  await expect(report).toContainText("Misses 100. Total covering = 7 of 9");
  await tap("Use 99% confidence");
  await expect(report).toContainText("Covers 100. Total covering = 8 of 9");
  await touch(347);
  await expect(report).toContainText("Misses 100. Total covering = 8 of 9");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsNormalDifferenceDeck,"Normal tests for differences in means · 1",[
  [1,[6,1,2],/Variance = 1.25. SE = 1.118. Mean gap = 2/],
  [6,[6,1,2],/A contribution = 0.45. B contribution = 0.45. SE = 0.9487/],
  [11,[6,1,2],/SE = 1. z = 0.5. Cuts = ±1.960. Do not reject/],
  [16,[6,1,2],/Estimated SE = 0.5. z = 2. Approximate upper p = 0.02275. Reject/],
  [21,[6,1,2],/p-value = 0.07186. Reject at 10%/]
]);

test("9231 FS 2.7 touch checks separate contributions, distribution shifts, margin tests and possible levels",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsNormalDifferenceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsNormalDifferenceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(50);
  await expect(report).toContainText("Mean gap = -4");
  await tap("Reduce the second variance contribution");
  await expect(report).toContainText("Variance = 1.25. SE = 1.118. Mean gap = -4");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("SE = 1.2649");
  await tap("Use equal population spreads");
  await touch(305);
  await expect(report).toContainText("SE = 0.9487");
  await visit(11);
  await expect(report).toContainText("Cuts = ±1.960. Reject");
  await tap("Use a target of one");
  await expect(report).toContainText("Cuts = ±1.960. Do not reject");
  await visit(16);
  await touch(305);
  await expect(report).toContainText("Estimated SE = 1. z = 1.");
  await tap("Quadruple both sample sizes");
  await expect(report).toContainText("Estimated SE = 0.5. z = 2.");
  await visit(21);
  await expect(report).toContainText("p-value = 0.03593. Reject at 5%, 10%");
  await tap("Decrease alternative setting");
  await expect(report).toContainText("p-value = 0.07186. Reject at 10%");
  await tap("Decrease alternative setting");
  await expect(report).toContainText("p-value = 0.96407. Reject at none");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPairedTDeck,"Paired t-tests · 1",[
  [1,[6,1,2],/Difference = 2. Mean difference = -0.8889. Pairs = 9/],
  [6,[6,1,2],/Mean = 2. Within sum = 80. Variance estimate = 20. SE = 2/],
  [11,[6,1,2],/Σxy = 1192. Σd² = 372. Mean change = 4. Sample variance = 73/],
  [16,[6,1,2],/t = -2. Boundary = 1.860. p = 0.95974. Do not reject/],
  [21,[6,1,2],/SE = 1. t = 2. Critical mean gain = 3.132. Do not reject/]
]);

test("9231 FS 2.6 touch preserves real pairs, exposes broken matches and reflects the rejection region",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPairedTDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPairedTDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(178);
  await expect(report).toContainText("Difference = 0.");
  await tap("Define before minus after");
  await expect(report).toContainText("Mean difference = -0.8889");
  await visit(6);
  await tap("Increase spread setting");
  await expect(report).toContainText("Variance estimate = 20");
  await tap("Increase spread setting");
  await expect(report).toContainText("Variance estimate = 0. SE = 0.");
  await visit(11);
  await expect(report).toContainText("Σxy = 1188. Σd² = 40.");
  await tap("Reverse the after list");
  await expect(report).toContainText("Σxy = 1052. Σd² = 312. Mean change = 2.");
  await visit(16);
  await expect(report).toContainText("t = -2.25. Boundary = -1.860. p = 0.02728. Reject");
  await tap("Define a saving as positive");
  await expect(report).toContainText("t = 2.25. Boundary = 1.860. p = 0.02728. Reject");
  await visit(21);
  await expect(report).toContainText("Critical mean gain = 3.132. Do not reject");
  await tap("Require an extra point");
  await expect(report).toContainText("Critical mean gain = 2.132. Reject");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsIndependentTDeck,"Independent two-sample t-tests · 1",[
  [1,[6,1,2],/B − A = -2. Planned tail = left/],
  [6,[6,1,2],/Pooled SD = 4. SE = 2.4495. Degrees of freedom = 10/],
  [11,[6,1,2],/Pooled variance = 8. SE = 1.4142. t = 1.4142. Cuts = ±2.145. Do not reject/],
  [16,[6,1,2],/Critical gap = 1.761. Reject H₀/],
  [21,[6,1,2],/p-value = 0.16451. At 5%: Do not reject/]
]);

test("9231 FS 2.5 touch retains the population claim across reversal and distinguishes two margins",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsIndependentTDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsIndependentTDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("A − B = 4. Planned tail = right");
  await tap("Use B minus A");
  await expect(report).toContainText("B − A = -4. Planned tail = left");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("SE = 1.1547");
  await tap("Double the pooled standard deviation");
  await expect(report).toContainText("SE = 2.3094");
  await visit(11);
  await expect(report).toContainText("Cuts = ±2.145. Reject");
  await tap("Increase the second variance");
  await expect(report).toContainText("t = 2.1213. Cuts = ±2.145. Do not reject");
  await visit(16);
  await expect(report).toContainText("Critical gap = 3.761. Do not reject");
  await tap("Increase study setting");
  await expect(report).toContainText("Critical gap = 1.761. Reject");
  await tap("Increase study setting");
  await expect(report).toContainText("Critical gap = 2.860. Reject");
  await tap("Increase study setting");
  await touch(50);
  await expect(report).toContainText("SE = 0.75. t = -2.");
  await visit(21);
  await touch(92);
  await expect(report).toContainText("p-value = 0.02409");
  await tap("Plan for either direction");
  await expect(report).toContainText("p-value = 0.04818");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPooledVarianceDeck,"Pooled estimates of population variance · 1",[
  [1,[6,1,2],/Within = 40. Overall = 94. Extra = 54. Pooled variance = 10/],
  [6,[6,1,2],/Within sums = 96 and 16. Pooled variance = 11.2/],
  [11,[6,1,2],/Corrected A = 72. Corrected B = 48. Numerator = 120/],
  [16,[6,1,2],/Divisors 4 and 6. Within sums = 24 and 24. Pooled variance = 6/],
  [21,[6,1,2],/Variance B = 6. Pooled variance = 5.5. Pooled SD = 2.3452/]
]);

test("9231 FS 2.4 touch shows translation invariance, unequal weights and reverse variance calculations",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPooledVarianceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPooledVarianceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(50);
  await expect(report).toContainText("Within = 16. Overall = 16.");
  await touch(390);
  await expect(report).toContainText("Within = 16. Overall = 112.");
  await tap("Double the gaps inside B");
  await expect(report).toContainText("Within = 40. Overall = 136.");
  await visit(6);
  await touch(305);
  await expect(report).toContainText("Weights 7 and 3.");
  await tap("Exchange the two variances");
  await expect(report).toContainText("Pooled variance = 12.4");
  await visit(11);
  await expect(report).toContainText("Numerator = 20.");
  await tap("Double the deviations in B");
  await expect(report).toContainText("Numerator = 56.");
  await visit(16);
  await expect(report).toContainText("Pooled variance = 6.");
  await tap("Treat inputs as mean squares about sample means");
  await expect(report).toContainText("Pooled variance = 4.75.");
  await visit(21);
  await expect(report).toContainText("Pooled SD = 2.4495");
  await tap("Give B three times the weight");
  await touch(220);
  await expect(report).toContainText("Variance B = 4. Pooled variance = 4. Pooled SD = 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsOneSampleDeck,"Student’s t-distribution and one-sample tests · 1",[
  [1,[6,1,2],/Student = 0.01396. Normal = 0.00621/],
  [6,[6,1,2],/Row 10. Column 0.975. Positive cut = 2.228/],
  [11,[6,1,2],/Variance estimate = 1.25. SE = 0.5. t = 2. Do not reject/],
  [16,[6,1,2],/Critical value = -2.896. Lower p = 0.5000/],
  [21,[6,1,2],/df = 15. t = 2. Cuts = ±2.131. Two-sided p = 0.0639/]
]);

test("9231 FS 2.3 touch compares Student tails, rows, estimated spread and signed tests",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsOneSampleDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsOneSampleDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(50);
  await expect(report).toContainText("Student = 0.09175");
  await tap("Measure beyond 2.5");
  await expect(report).toContainText("Normal = 0.00621");
  await visit(6);
  await touch(305);
  await expect(report).toContainText("Row 10. Column 0.95. Positive cut = 1.812");
  await tap("Plan a two-sided test");
  await expect(report).toContainText("Positive cut = 2.228");
  await visit(11);
  await touch(390);
  await expect(report).toContainText("t = 2. Do not reject");
  await tap("Halve the deviations");
  await expect(report).toContainText("t = 4. Reject");
  await visit(16);
  await expect(report).toContainText("Reject H₀");
  await tap("Use a 1% level");
  await expect(report).toContainText("Do not reject");
  await visit(21);
  await touch(92);
  await expect(report).toContainText("t = -2.25");
  await tap("Use 16 measurements");
  await expect(report).toContainText("t = -3. Cuts = ±2.131");
  await expect(report).toContainText("Reject H₀");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsCriticalRegionsDeck,"Hypothesis testing and critical regions · 1",[
  [1,[6,1,2],/Boundary = -1.645. Observed z = 1. Do not reject H₀/],
  [6,[6,1,2],/Standard error = 1. Observed z = 1. Do not reject H₀/],
  [11,[6,1,2],/Area per tail = 0.025. Positive boundary = 1.960. Reject H₀/],
  [16,[6,1,2],/p-value = 0.31731. At 5%: Do not reject H₀/],
  [21,[6,1,2],/p-value = 0.02145. Critical magnitude = 2.576. Do not reject H₀/]
]);

test("9231 FS 2.2 touch compares a fixed critical region with observed p-value shading in three directions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsCriticalRegionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsCriticalRegionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(50);
  await expect(report).toContainText("Do not reject");
  await tap("Test for a decrease");
  await expect(report).toContainText("Reject H₀");
  await visit(6);
  await touch(390);
  await expect(report).toContainText("Observed z = 1.");
  await tap("Use 36 observations");
  await expect(report).toContainText("Observed z = 2. Reject H₀");
  await visit(11);
  await expect(report).toContainText("1.960. Do not reject");
  await tap("Split between two tails");
  await expect(report).toContainText("1.645. Reject H₀");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("p-value = 0.97725");
  await tap("Increase tail setting");
  await expect(report).toContainText("p-value = 0.04550");
  await tap("Increase tail setting");
  await expect(report).toContainText("p-value = 0.02275");
  await visit(21);
  await expect(report).toContainText("1.960. Reject H₀");
  await tap("Use a 1% level");
  await expect(report).toContainText("2.576. Do not reject H₀");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsSamplingDeck,"Sampling distributions and unbiased estimators · 1",[
  [1,[6,1,2],/Mean = 7.6. Sum of squared deviations = 27.2. Sample variance = 6.8/],
  [6,[6,1,2],/Population variance = 16. Average estimate = 8. Biased low/],
  [11,[6,1,2],/Possible means = 9. Centre = 0.25. Standard error = 0.1531/],
  [16,[6,1,2],/Sample size = 49. Variance of mean = 2.9388. Standard error = 1.7143/],
  [21,[6,1,2],/Standard error = 1.5. z = 2. Upper probability = 0.02275/]
]);

test("9231 FS 2.1 touch translates data, exposes variance bias and narrows the sampling distribution",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsSamplingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsSamplingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Mean = 5. Sum of squared deviations = 20");
  await tap("Add two to every reading");
  await expect(report).toContainText("Mean = 7. Sum of squared deviations = 20");
  await visit(6);
  await tap("Divide by n");
  await expect(report).toContainText("Population variance = 9. Average estimate = 4.5");
  await visit(11);
  await touch(305);
  await tap("Use a success probability of 0.25");
  await expect(report).toContainText("Possible means = 9. Centre = 0.25");
  await visit(16);
  await tap("Double the population spread");
  await expect(report).toContainText("Standard error = 3.");
  await visit(21);
  await touch(305);
  await expect(report).toContainText("Upper probability = 0.15866");
  await tap("Use a sample of 64");
  await expect(report).toContainText("Upper probability = 0.02275");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsMixedContinuousDeck,"Mixed examination problems · 1",[
  [1,[6,1,2],/Ramp area = 0.3333. Plateau area = 0.1667. F\(x\) = 0.5/],
  [6,[6,1,2],/Mapped join = 2. Input tail = 0.5. G\(y\) = 0.5/],
  [11,[6,1,2],/First integral = 0.1667. Second integral = 0.2639. Sum = 0.4306/],
  [16,[6,1,2],/Minimum delay = 0.3333. G\(y\) = 0.5625/],
  [21,[6,1,2],/Input interval = \[-1.5, 1\]. G\(y\) = 0.9722/]
]);

test("9231 FS 1.10 touch checks the median, reflected join, squared weight and a one-sided clipping boundary",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsMixedContinuousDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsMixedContinuousDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await tap("View the CDF");
  await touch(220);
  await expect(report).toContainText("F(x) = 0.5");
  await visit(6);
  await tap("View the density");
  await expect(report).toContainText("G(y) = 0.6667");
  await visit(11);
  await expect(report).toContainText("Sum = 1.5556");
  await tap("Use second moment");
  await expect(report).toContainText("Sum = 3.0556");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("No finite input qualifies");
  await tap("View the density");
  await touch(135);
  await expect(report).toContainText("Minimum delay = 3. G(y) = 0.0625");
  await visit(21);
  await tap("View the CDF");
  await touch(305);
  await expect(report).toContainText("Input interval = [-1.5, 1]. G(y) = 0.9722");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPiecewiseTransformDeck,"Transformations of piecewise distributions · 1",[
  [1,[6,1,2],/Join on this axis = 3. F\(2.5\) = 0.875. G\(6\) = 0.875/],
  [6,[6,1,2],/Output gap from 2 to 3. First area = 0.75. Last area = 0. G\(y\) = 0.75/],
  [11,[6,1,2],/Input interval = \[-1.5, 1.5\]. Output cut = 1.5. Probability = 0.75/],
  [16,[6,1,2],/Input interval = \[-1, 1.5\]. G\(y\) = 0.625. Left edge fixed/],
  [21,[6,1,2],/Left = 0.2109. Right = 0.2109. G\(y\) = 0.4219/]
]);

test("9231 FS 1.9 touch maps a join and a gap, clips a square and checks a folded density on both sides",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPiecewiseTransformDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPiecewiseTransformDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await tap("View output CDF");
  await expect(report).toContainText("Join on this axis = 3. F(1) = 0.5. G(3) = 0.5");
  await visit(6);
  await tap("View output density");
  await expect(report).toContainText("G(y) = 0.75");
  await touch(347);
  await expect(report).toContainText("Last area = 0.125");
  await visit(11);
  await expect(report).toContainText("Output cut = 2.25");
  await tap("Use absolute value");
  await expect(report).toContainText("Output cut = 1.5. Probability = 0.75");
  await visit(16);
  await touch(277);
  await expect(report).toContainText("Left edge fixed");
  await tap("View output CDF");
  await expect(report).toContainText("G(y) = 0.75");
  await visit(21);
  await expect(report).toContainText("Left = 0.1875. Right = 0.3125");
  await tap("Use a symmetric PDF");
  await expect(report).toContainText("Left = 0.0625. Right = 0.0625");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsDecreasingDeck,"Decreasing transformations · 1",[
  [1,[6,1,2],/Input cut = 1.5. Output cut = 2. Shaded probability = 0.25/],
  [6,[6,1,2],/Input upper area = 0.9375. G\(y\) = 0.9375. Density from inside = 0.125/],
  [11,[6,1,2],/G\(y\) = 0.9231. Density from inside = 0.1262/],
  [16,[6,1,2],/Input cut = 2. Output cut = 4. Input level = 0.25/],
  [21,[6,1,2],/Time cut = 0.2877. G\(y\) = 0.5625/]
]);

test("9231 FS 1.8 touch reverses cutoffs and carries an upper quartile to the lower output level",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsDecreasingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsDecreasingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(305);
  await expect(report).toContainText("Shaded probability = 0.4375");
  await tap("Use a uniform input");
  await expect(report).toContainText("Shaded probability = 0.25");
  await visit(6);
  await tap("Show the density");
  await expect(report).toContainText("G(y) = 0.75. Density from inside = 0.25");
  await visit(11);
  await tap("Show the density");
  await expect(report).toContainText("G(y) = 0.8");
  await visit(16);
  await tap("Show the input CDF");
  await expect(report).toContainText("Input level = 0.75");
  await touch(305);
  await expect(report).toContainText("Output cut = 4. Input level = 0.25");
  await visit(21);
  await expect(report).toContainText("No finite delay reaches zero");
  await tap("Double the input rate");
  await touch(220);
  await expect(report).toContainText("Time cut = 0.6931. G(y) = 0.25");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsIncreasingDeck,"Increasing transformations · 1",[
  [1,[6,1,2],/Y ≤ 3.25 means X ≤ 1.5/],
  [6,[6,1,2],/F\(1.5\) = 0.5625. G\(4\) = 0.5625/],
  [11,[6,1,2],/Inverse cut = 0.9086. G\(y\) = 0.5625/],
  [16,[6,1,2],/G\(y\) = 0.5625. Area under output density to cut = 0.5625/],
  [21,[6,1,2],/G\(y\) = 0.5449. Density from inside = 0.7015/]
]);

test("9231 FS 1.7 touch transports a cut and compares cumulative levels with density areas",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsIncreasingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsIncreasingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(305);
  await expect(report).toContainText("Y ≤ 4 means X ≤ 1.5");
  await tap("Use a curved rule");
  await expect(report).toContainText("Y ≤ 3.25 means X ≤ 1.5");
  await visit(6);
  await tap("Use the output scale");
  await expect(report).toContainText("F(1) = 0.25. G(3) = 0.25");
  await visit(11);
  await expect(report).toContainText("Inverse cut = 0.5");
  await tap("Use input power six");
  await touch(220);
  await expect(report).toContainText("G(y) = 0.25");
  await visit(16);
  await tap("Show the output PDF");
  await touch(305);
  await expect(report).toContainText("Area under output density to cut = 0.5625");
  await visit(21);
  await tap("Show the output PDF");
  await expect(report).toContainText("G(y) = 0.2689. Density from inside = 0.4255");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsInfiniteDeck,"Continuous distributions on infinite intervals · 1",[
  [1,[6,1,2],/Area to b = 0.7769. Remaining tail = 0.2231/],
  [6,[6,1,2],/Visible tail = 0.0076. Beyond 5 = 0.008. Whole tail = 0.0156/],
  [11,[6,1,2],/Partial second moment = 3.8918. No finite second moment/],
  [16,[6,1,2],/Block kept = 0.5. Tail kept = 0.3333. Remaining = 0.1667/],
  [21,[6,1,2],/Left probability = 0.9908. Reflected left probability = 0.0092/]
]);

test("9231 FS 1.6 touch retains unseen probability, varies a moment cutoff and reflects a left tail",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsInfiniteDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsInfiniteDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await tap("Halve the rate");
  await expect(report).toContainText("Remaining tail = 0.3679");
  await visit(6);
  await touch(390);
  await expect(report).toContainText("Visible tail = 0. Beyond 5 = 0.04");
  await tap("Use the faster decay");
  await expect(report).toContainText("Whole tail = 0.008");
  await visit(11);
  await expect(report).toContainText("Limit = 3");
  await tap("Use the heavier tail");
  await expect(report).toContainText("No finite second moment");
  await visit(16);
  await tap("Use a power tail");
  await touch(220);
  await expect(report).toContainText("Remaining = 0.25");
  await visit(21);
  await touch(178);
  await expect(report).toContainText("Left probability = 0.1839");
  await touch(262);
  await expect(report).toContainText("Reflected left probability = 0.1839");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsMomentsDeck,"Expectations and variances of functions · 1",[
  [1,[6,1,2],/Partial moment = 0.1582. Full moment = 0.5/],
  [6,[6,1,2],/Mean = 0.6667. Squared error expectation = 0.0833. Excess = 0.0278/],
  [11,[6,1,2],/E\(Y\) = 0.5. E\(Y²\) = 0.3333. Variance = 0.0833/],
  [16,[6,1,2],/First piece = 0.25. Second piece = 0.1979. Sum = 0.4479/],
  [21,[6,1,2],/Partial moment = 1.5938. Full moment = 2.5/]
]);

test("9231 FS 1.5 touch finds the optimal centre and squares the complete output without squaring the density",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsMomentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsMomentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("Partial moment = 0.0833");
  await tap("Use the square weight");
  await expect(report).toContainText("Full moment = 0.5");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("At minimum");
  await tap("Use the rising density");
  await expect(report).toContainText("Excess = 0.0278");
  await touch(277);
  await expect(report).toContainText("At minimum");
  await visit(11);
  await expect(report).toContainText("E(Y) = -1. E(Y²) = 1.3333");
  await tap("Show squared output");
  await touch(390);
  await expect(report).toContainText("E(Y) = 1. E(Y²) = 1.3333. Variance = 0.3333");
  await visit(16);
  await expect(report).toContainText("Sum = 0.75");
  await tap("Use second moment");
  await expect(report).toContainText("Sum = 0.8333");
  await visit(21);
  await expect(report).toContainText("Full moment = 1.5556");
  await tap("Square the root output");
  await expect(report).toContainText("Full moment = 2.5");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsQuantilesDeck,"Median, quartiles, percentiles and mode · 1",[
  [1,[6,1,2],/Level = 0.75. Cut on support = 0.9086/],
  [6,[6,1,2],/At the join. Cut on support = 1/],
  [11,[6,1,2],/CDF level = 0.3. Cut = 0.1783. Upper tail = 0.7/],
  [16,[6,1,2],/Boundary levels = 0.503409 and 0.505309. Too high/],
  [21,[6,1,2],/Mode = 4. Median = 3.4641. Mean = 3.3333. Left area = 0.463/]
]);

test("9231 FS 1.4 touch locates a quartile, certifies a cut and separates three centres",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsQuantilesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsQuantilesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Cut on support = 0.5");
  await tap("Use the cubic CDF");
  await touch(220);
  await expect(report).toContainText("Cut on support = 0.7937");
  await visit(6);
  await tap("Raise the join");
  await expect(report).toContainText("First branch.");
  await touch(305);
  await expect(report).toContainText("At the join.");
  await visit(11);
  await tap("Double the rate");
  await expect(report).toContainText("Cut = 0.602");
  await visit(16);
  await expect(report).toContainText("Correct to three decimal places");
  await tap("Target probability 0.499");
  await expect(report).toContainText("Too high");
  await tap("Decrease candidate index");
  await expect(report).toContainText("Correct to three decimal places");
  await visit(21);
  await tap("Mark the mean");
  await touch(220);
  await expect(report).toContainText("Mode = 3. Median = 3. Mean = 3. Left area = 0.5");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsCumulativeDeck,"Cumulative distribution functions · 1",[
  [1,[6,1,2],/Area to cut = 1. Cumulative height = 1. Right tail = 0/],
  [6,[6,1,2],/First slope = 0.25. Second slope = 0.375. F\(3\) = 1/],
  [11,[6,1,2],/Cumulative height = 0.9844. Slope from the support = 0.1875/],
  [16,[6,1,2],/F\(3\) = 0.875. Probability from 1 to 2 = 0. Last slope = 0.125/],
  [21,[6,1,2],/Change at join = 0.25. Point mass at 1/]
]);

test("9231 FS 1.3 touch transfers an area, compares a slope and repairs a cumulative jump",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsCumulativeDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsCumulativeDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Area to cut = 0.25");
  await tap("Show the CDF");
  await expect(report).toContainText("Cumulative height = 0.25");
  await touch(347);
  await expect(report).toContainText("Right tail = 0.");
  await visit(6);
  await tap("Reduce the first density");
  await expect(report).toContainText("F(1) = 0.25");
  await touch(220);
  await expect(report).toContainText("F(2) = 0.625");
  await visit(11);
  await tap("Reflect the density");
  await expect(report).toContainText("Cumulative height = 0.875. Slope from the support = 0.75");
  await visit(16);
  await tap("Move mass to the left");
  await expect(report).toContainText("F(1.5) = 0.75");
  await tap("Increase cut index");
  await expect(report).toContainText("F(2) = 0.75");
  await visit(21);
  await expect(report).toContainText("Point mass at 1");
  await touch(135);
  await expect(report).toContainText("Downward step");
  await touch(220);
  await tap("Curve the second branch");
  await expect(report).toContainText("Continuous CDF for a density");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsPiecewiseDensityDeck,"Piecewise probability density functions · 1",[
  [1,[6,1,2],/Height = 0.75. Left area = 0.625/],
  [6,[6,1,2],/Triangle = 0.5. Plateau = 1.5. Total = 2/],
  [11,[6,1,2],/Slopes = 0.1667 and -0.5. Area to cut = 0.75/],
  [16,[6,1,2],/First area = 0.6667. Second area = 0.1667. Total = 0.8333/],
  [21,[6,1,2],/Overlap = 0.75. Reference = 0.875. Probability = 0.8571/]
]);

test("9231 FS 1.2 touch moves the join, rescales the pieces and compares a gap with a conditional event",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsPiecewiseDensityDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsPiecewiseDensityDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await expect(report).toContainText("Height = 0.75. Left area = 0.25");
  await tap("Assign join to left");
  await expect(report).toContainText("Height = 0.25. Left area = 0.25");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("Valid density");
  await tap("Raise the plateau");
  await expect(report).toContainText("Adjust the scale");
  await tap("Decrease scale index");
  await expect(report).toContainText("Valid density");
  await visit(11);
  await tap("Move peak to 3");
  await touch(305);
  await expect(report).toContainText("Area to cut = 0.75");
  await visit(16);
  await tap("Increase cut index");
  await expect(report).toContainText("Total = 0.3333");
  await tap("Increase cut index");
  await expect(report).toContainText("Total = 0.6667");
  await visit(21);
  await tap("Keep only x above 0.5");
  await expect(report).toContainText("Probability = 0.8571");
  await touch(135);
  await expect(report).toContainText("Overlap = 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fsDensityDeck,"Continuous random variables and probability density · 1",[
  [1,[6,1,2],/Height = 1. Shaded probability = 0.75/],
  [6,[6,1,2],/Total area = 1.5. Too much area/],
  [11,[6,1,2],/Minimum = 0. Valid density/],
  [16,[6,1,2],/Height = 1.5. Shaded probability = 0.4375/],
  [21,[6,1,2],/Event area kept = 0.2969. Reference area = 0.875. Probability = 0.3393/]
]);

test("9231 FS 1.1 touch varies scale, changes the tail and conditions on a subset",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fsDensityDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fsDensityDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stat-report]");
  await visit(1);
  await touch(305);
  await expect(report).toContainText("Height = 2. Shaded probability = 0.75");
  await tap("Use width 1");
  await expect(report).toContainText("Height = 1. Shaded probability = 0.75");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("Total area = 1. Valid density");
  await tap("Increase height index");
  await expect(report).toContainText("Too much");
  await visit(11);
  await expect(report).toContainText("Invalid density");
  await touch(305);
  await expect(report).toContainText("Minimum = 0. Valid");
  await visit(16);
  await tap("Shade right tail");
  await expect(report).toContainText("probability = 0.4375");
  await visit(21);
  await touch(305);
  await expect(report).toContainText("Probability = 0.3393");
  await touch(135);
  await expect(report).toContainText("Probability = 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p2ElementaryDerivativesDeck,"Question 1 of 30",[
  [1,[0,0,3,2],/Gradient = 1. Chord slope 1.0319/],
  [6,[2,3,1,2],/No tangent here. Argument 0/],
  [11,[2,1,0,2],/Gradient = 1. Inner rate 2/],
  [16,[3,1,0,2],/No tangent here/],
  [21,[-4,1,0,2],/Gradient = -1. Inner rate -2/]
]);

test("9709 P2 4.1 touch compares slopes without inverse tangent and recovers from a pole",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(p2ElementaryDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p2ElementaryDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  await visit(16);
  await touch(390);
  await expect(lab.locator("[data-gradient-report]")).toContainText("No tangent here");
  await tap("Next rate");
  await expect(lab.locator("[data-gradient-report]")).toContainText("Gradient = 2.");
  await tap("Toggle derivative");
  await expect(svg.locator("[data-secondary]")).toHaveCount(1);
  await touch(220);
  await expect(lab.locator("[data-gradient-report]")).toContainText("Inner rate 2");
  await visit(21);
  await touch(220);
  await tap("Swap function");
  await tap("Toggle derivative");
  await expect(svg.locator("[data-secondary]")).toHaveCount(1);
  await expect(lab.locator("[data-gradient-report]")).toContainText("Gradient = 0.");
  await expect(lab).not.toContainText(/inverse tangent|arctan/i);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p2ParametricDeck,"Question 1 of 30",[
  [1,[4,1,0,2],/Different arrival times/],
  [6,[0,0,1,2],/Vertical tangent/],
  [11,[0,1,0,2],/Gradient = -2/],
  [16,[6,1,1,2],/Horizontal tangent/],
  [21,[4,1,1,2],/Gradient = 2/]
]);

test("9709 P2 4.4 touch reverses one exponential rate and checks the two visits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(p2ParametricDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p2ParametricDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-param-report]");
  await visit(15);
  await touch(220);
  await expect(report).toContainText("Gradient = -2.");
  await tap("Reverse sign");
  await expect(report).toContainText("Gradient = 2.");
  await visit(21);
  await touch(220);
  await expect(report).toContainText("Vertical tangent.");
  await touch(50+340/6);
  await expect(report).toContainText("Gradient = -1.");
  await touch(390-340/6);
  await expect(report).toContainText("Gradient = 1.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p2StandardIntegralsDeck,"Question 1 of 30",[
  [1,[0,1,1,2],/Primitive.*f\(x\) = 1/],
  [6,[8,1,0,2],/Integral from 0 to x = -0.6931/],
  [11,[0,1,0,2],/Integrand.*f\(x\) = 1/],
  [16,[0,1,1,2],/Integral from 0 to x = 0/],
  [21,[4,2,1,2],/Change = 1 · F\(x\) = 3/]
]);

test("9709 P2 5.1 touch changes the constant while preserving the accumulated change",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(p2StandardIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p2StandardIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  await visit(21);
  const report=lab.locator("[data-net-report]");
  await expect(svg.locator("[data-fill]")).toHaveCount(1);
  await touch(305);
  await expect(report).toContainText("Change = 1 · F(x) = 2");
  await tap("Change start");
  await expect(report).toContainText("Change = 1 · F(x) = 3");
  await tap("Show primitive");
  await expect(svg.locator("[data-slope]")).toHaveCount(1);
  await touch(390);
  await expect(report).toContainText("Change = 0 · F(x) = 2");
  await touch(135);
  await expect(report).toContainText("Change = -1 · F(x) = 1");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p2TrigonometricIntegralsDeck,"Question 1 of 30",[
  [1,[0,1,1,2],/Primitive.*f\(x\) = 1/],
  [6,[0,1,0,2],/Integral from 0 to x = 0/],
  [11,[8,1,0,2],/Integral = 2/],
  [16,[0,1,1,2],/Integral = 0/],
  [21,[8,0,1,2],/Area = 0.3183/]
]);

test("9709 P2 5.2 touch distinguishes signed change from area under two frequencies",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(p2TrigonometricIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p2TrigonometricIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-area-report]");
  await visit(11);
  await touch(390);
  await expect(result).toContainText("Integral = 2.");
  await tap("Change weight");
  await expect(result).toContainText("Integral = 1.5");
  await visit(16);
  await tap("Show integrand");
  await tap("Change angle");
  await touch(390);
  await expect(result).toContainText("Integral = 0.0926");
  await visit(21);
  await touch(390);
  await expect(result).toContainText("Signed change = 0.");
  await tap("Reflect below axis");
  await expect(result).toContainText("Area = 0.3183");
  await tap("Change frequency");
  await touch(220);
  await expect(result).toContainText("Area = 0.1592");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p2TrapeziumRuleDeck,"Question 1 of 30",[
  [1,[1,1,1,2],/T = 12\. Exact/],
  [6,[4,1,1,2],/Weight 1 at x = 2\. T = 6/],
  [11,[4,5,1,2],/T = 1\.103846/],
  [16,[2,1,1,2],/T = 14\. Underestimate/],
  [21,[2,2,1,2],/T = 6\. T at 2n = 6\. Exact/]
]);

test("9709 P2 5.3 touch compares shared heights, curved gaps and midpoint estimates",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(p2TrapeziumRuleDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p2TrapeziumRuleDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-strip-report]");
  await visit(1);
  await touch(50);
  await expect(result).toContainText("T = 12. Overestimate");
  await tap("Try line");
  await touch(390);
  await expect(result).toContainText("T = 12. Exact");
  await visit(6);
  await touch(50);
  await expect(result).toContainText("Weight 1 at x = 0");
  await touch(220);
  await tap("Use half steps");
  await expect(result).toContainText("Weight 2 at x = 1. T = 6");
  await visit(11);
  await tap("Try square root");
  await touch(390);
  await expect(lab.locator("tbody tr")).toHaveCount(9);
  await expect(result).toContainText("Underestimate");
  await visit(16);
  await tap("Show reflection");
  await expect(result).toContainText("Overestimate");
  await tap("Try arch");
  await expect(result).toContainText("Underestimate");
  await visit(21);
  await touch(50);
  await tap("Show finer chords");
  await expect(result).toContainText("T = 12. T at 2n = 10");
  await tap("Try arch");
  await tap("Try cubic");
  await touch(390);
  await expect(result).toContainText("T = 6. T at 2n = 6. Exact");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2ErrorProbabilitiesDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Keep the same boundary/],
  [6,[5,1,1,2],/Hold both limits fixed/],
  [11,[5,1,1,2],/Test seed viability/],
  [16,[5,1,1,2],/Monitor a fault rate/],
  [21,[5,1,1,2],/Change sample size/]
]);

test("9709 S2 5.8 touch integrate both sampling curves and sum both exact count models",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2ErrorProbabilitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2ErrorProbabilitiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Test a decrease","Shade Type I error","Keep the same boundary"],
    [6,"Shift downwards","Shade the null tails","Hold both limits fixed"],
    [11,"Reject through six","Show the null model","Test seed viability"],
    [16,"Reject from eight","Show the null rate","Monitor a fault rate"],
    [21,"Use a 1% test","Show correct detection","Change sample size"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2ErrorTypesDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Match truth and decision/],
  [6,[5,1,1,2],/Measure a false alarm/],
  [11,[5,1,1,2],/Find a missed increase/],
  [16,[5,1,1,2],/Reverse the direction/],
  [21,[5,1,1,2],/Balance two risks/]
]);

test("9709 S2 5.7 touch reconcile both rows of the decision table and the conditional risks",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2ErrorTypesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2ErrorTypesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Set true p to 0.5","Reject from nine","Match truth and decision"],
    [6,"Raise the cutoff to nine","Mark correct decisions","Measure a false alarm"],
    [11,"Set true p to 0.6","Move the cutoff to nine","Find a missed increase"],
    [16,"Reduce true mean to two","Reject through two","Reverse the direction"],
    [21,"Try true p of 0.4","Use 1000 per group","Balance two risks"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2MeanTestDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Shrink the standard error/],
  [6,[5,1,1,2],/Test the mean fill/],
  [11,[5,1,1,2],/Inspect both limits/],
  [16,[5,1,1,2],/Estimate the spread/],
  [21,[5,1,1,2],/Find the sample size/]
]);

test("9709 S2 5.6 touch recover original measurement scales and verify normal decision regions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2MeanTestDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2MeanTestDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Raise SD to 18","Test a fall of 3","Shrink the standard error"],
    [6,"Test for an increase","Shade critical region","Test the mean fill"],
    [11,"Use an upper test","Use a 1% level","Inspect both limits"],
    [16,"Take 144 observations","Shade the p-value","Estimate the spread"],
    [21,"Allow a change either way","Reduce level to 1%","Find the sample size"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2ApproximateCountsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Check the null model/],
  [6,[5,1,1,2],/Move the cell edge/],
  [11,[5,1,1,2],/Test a Poisson rate/],
  [16,[5,1,1,2],/Reflect a count tail/],
  [21,[5,1,1,2],/Compare two decisions/]
]);

test("9709 S2 5.5 touch compare model spread, half-unit edges and exact probabilities",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2ApproximateCountsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2ApproximateCountsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use probability 0.1","Take a lower tail","Check the null model"],
    [6,"Use a lower test","Omit correction","Move the cell edge"],
    [11,"Set mean to 100","Investigate a decrease","Test a Poisson rate"],
    [16,"Observe fewer successes","Test at 1%","Reflect a count tail"],
    [21,"Reduce mean to 49","Use a 1% test","Compare two decisions"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2PoissonTestsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Match the exposure/],
  [6,[5,1,1,2],/Investigate small counts/],
  [11,[5,1,1,2],/Subtract the lower sum/],
  [16,[5,1,1,2],/Check unequal tails/],
  [21,[5,1,1,2],/Track a moving boundary/]
]);

test("9709 S2 5.4 touch check exposure conversion, full Poisson tails and critical boundaries",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2PoissonTestsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2PoissonTestsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use eight per hour","Try a lower test","Match the exposure"],
    [6,"Raise the mean to 8","Isolate the observation","Investigate small counts"],
    [11,"Use null mean 6","Show the lower sum","Subtract the lower sum"],
    [16,"Use null mean 9","Use a 1% two-sided test","Check unequal tails"],
    [21,"Use a lower rule","Reduce the level to 1%","Track a moving boundary"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2BinomialTestsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Change the null chance/],
  [6,[5,1,1,2],/Collect a lower tail/],
  [11,[5,1,1,2],/Complement an upper tail/],
  [16,[5,1,1,2],/Split a discrete test/],
  [21,[5,1,1,2],/Keep the same count/]
]);

test("9709 S2 5.3 touch compare exact null masses, point events and both critical tails",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2BinomialTestsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2BinomialTestsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Observe 14 successes","Test for a decrease","Change the null chance"],
    [6,"Set null p to 0.5","Isolate one count","Collect a lower tail"],
    [11,"Set null p to 0.2","Show just one bar","Complement an upper tail"],
    [16,"Use a fair trial","Raise the level to 10%","Split a discrete test"],
    [21,"Use null p of 0.4","Use a 10% upper test","Keep the same count"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2RegionsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Propose a boundary/],
  [6,[5,1,1,2],/Adjust the level/],
  [11,[5,1,1,2],/Find two critical tails/],
  [16,[5,1,1,2],/Read the complement/],
  [21,[5,1,1,2],/Decide on a fault rate/]
]);

test("9709 S2 5.2 touch verify integer boundaries, both neighbours and acceptance complements",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2RegionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2RegionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use the lower tail","Mark the complement","Propose a boundary"],
    [6,"Try a lower test","Mark non-rejection","Adjust the level"],
    [11,"Use null p of 0.35","Set a 10% level","Find two critical tails"],
    [16,"Use a two-tailed test","Underline the acceptance region","Read the complement"],
    [21,"Investigate a decrease","Use a 10% level","Decide on a fault rate"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2HypothesesDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Match a claim/],
  [6,[5,1,1,2],/Choose a tail/],
  [11,[5,1,1,2],/Move the significance level/],
  [16,[5,1,1,2],/Measure a p-value/],
  [21,[5,1,1,2],/Write the conclusion/]
]);

test("9709 S2 5.1 touch verify claim cards and compare normal tail areas with rejection rules",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2HypothesesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2HypothesesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Change the claim","Reveal the match","Match a claim"],
    [6,"Use a lower tail","Choose two tails","Choose a tail"],
    [11,"Split between tails","Reflect the trial","Move the significance level"],
    [16,"Test for a decrease","Use both directions","Measure a p-value"],
    [21,"Test for shorter times","Use the 1% level","Write the conclusion"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2ProportionIntervalsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Count both outcomes/],
  [6,[5,1,1,2],/Build a proportion interval/],
  [11,[5,1,1,2],/Spot a margin error/],
  [16,[5,1,1,2],/Repeat a poll/],
  [21,[5,1,1,2],/Plan for precision/]
]);

test("9709 S2 4.8 touch check poll bounds, outcome reversal and integer planning targets",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2ProportionIntervalsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2ProportionIntervalsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double the sample","Estimate the no proportion","Count both outcomes"],
    [6,"Use proportion 0.8","Raise confidence to 99%","Build a proportion interval"],
    [11,"Try another error","Show the corrected rule","Spot a margin error"],
    [16,"Use 200 responses","Use 99% intervals","Repeat a poll"],
    [21,"Require margin 0.03","Choose 99% confidence","Plan for precision"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2MeanIntervalsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Find the critical value/],
  [6,[5,1,1,2],/Slide the sample mean/],
  [11,[5,1,1,2],/Estimate the spread/],
  [16,[5,1,1,2],/Repeat the interval/],
  [21,[5,1,1,2],/Control the width/]
]);

test("9709 S2 4.7 touch integrate critical areas and verify interval coverage and width",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2MeanIntervalsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2MeanIntervalsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use the higher range","Show the two tails","Find the critical value"],
    [6,"Use 36 observations","Raise confidence to 99%","Slide the sample mean"],
    [11,"Use 100 observations","Switch to 99% confidence","Estimate the spread"],
    [16,"Use 99% intervals","Simulate a new set","Repeat the interval"],
    [21,"Use population SD 12","Increase confidence to 99%","Control the width"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2UnbiasedDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Move one observation/],
  [6,[5,1,1,2],/Measure deviations/],
  [11,[5,1,1,2],/Match the summary/],
  [16,[5,1,1,2],/Decode the sample/],
  [21,[5,1,1,2],/Average the estimates/]
]);

test("9709 S2 4.6 touch reconcile squared differences with summary cards and all samples",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2UnbiasedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2UnbiasedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Add 5 to all values","Compare the median","Move one observation"],
    [6,"Double all readings","Divide by n","Measure deviations"],
    [11,"Include a sixth value","Use the biased rule","Match the summary"],
    [16,"Triple the scale","Raise the offset to 100","Decode the sample"],
    [21,"Set the higher value to 6","Use divisor 4","Average the estimates"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2CentralLimitDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Watch the shape/],
  [6,[5,1,1,2],/Compare two scales/],
  [11,[5,1,1,2],/Estimate a mean event/],
  [16,[5,1,1,2],/Switch from mean to sum/],
  [21,[5,1,1,2],/Test a model boundary/]
]);

test("9709 S2 4.5 touch check simulations, standard scores, sum equivalence and support limits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2CentralLimitDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2CentralLimitDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use a uniform population","Use another run","Watch the shape"],
    [6,"Use two possible values","Fix the horizontal scale","Compare two scales"],
    [11,"Use a sample of 100","Shade above the cut","Estimate a mean event"],
    [16,"Take 100 readings","Switch to the sum","Switch from mean to sum"],
    [21,"Raise SD to 3","Show the feasible side","Test a model boundary"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2NormalMeansDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Simulate 600 averages/],
  [6,[5,1,1,2],/One reading or a mean\?/],
  [11,[5,1,1,2],/Move the two limits/],
  [16,[5,1,1,2],/Recover the boundary/],
  [21,[5,1,1,2],/Choose the sample size/]
]);

test("9709 S2 4.4 touch verify sample mean areas by integration and test design boundaries",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2NormalMeansDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2NormalMeansDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double the bin width","Use a second run","Simulate 600 averages"],
    [6,"Use one observation","Shade the upper tail","One reading or a mean?"],
    [11,"Use 25 observations","Select both tails","Move the two limits"],
    [16,"Use a sample of 25","Set right-hand area","Recover the boundary"],
    [21,"Increase SD to 6","Require 95 percent","Choose the sample size"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2SamplingMeansDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/From sample to mean/],
  [6,[5,1,1,2],/Find the centre/],
  [11,[5,1,1,2],/Scale the variance/],
  [16,[5,1,1,2],/Set a precision goal/],
  [21,[5,1,1,2],/Copies or fresh draws\?/]
]);

test("9709 S2 4.3 touch compare exact sampling laws with variance and standard error",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2SamplingMeansDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2SamplingMeansDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use high probability 0.25","Shift both values by 2","From sample to mean"],
    [6,"Add 6 to each value","Use the total","Find the centre"],
    [11,"Double the population SD","Show total variance","Scale the variance"],
    [16,"Use population SD 6","Raise the goal to 2","Set a precision goal"],
    [21,"Copy the first value","Select both extremes","Copies or fresh draws?"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2SurveyBiasDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Audit the list/],
  [6,[5,1,1,2],/Follow up replies/],
  [11,[5,1,1,2],/Count repeated entries/],
  [16,[5,1,1,2],/Spot a repeating pattern/],
  [21,[5,1,1,2],/Bias and spread/]
]);

test("9709 S2 4.2 touch verify selection effects, cycles and repeated survey spread",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2SurveyBiasDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2SurveyBiasDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Restore the last six","Give missing units lower values","Audit the list"],
    [6,"Alternate the groups","Reverse the two values","Follow up replies"],
    [11,"Repeat lower values","Use three copies","Count repeated entries"],
    [16,"Shuffle the values","Take every third item","Spot a repeating pattern"],
    [21,"Use a skewed list","Reverse the skew","Bias and spread"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2PopulationsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Build a sample/],
  [6,[5,1,1,2],/Read random labels/],
  [11,[5,1,1,2],/Check the list/],
  [16,[5,1,1,2],/Repeat a survey/],
  [21,[5,1,1,2],/Which pairs can occur\?/]
]);

test("9709 S2 4.1 touch check draws, rejected labels, missing units and possible pairs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2PopulationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2PopulationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use 18 units","Shuffle again","Build a sample"],
    [6,"Use labels 01 to 18","Allow replacement","Read random labels"],
    [11,"Omit the last six","Select eight units","Check the list"],
    [16,"Select twelve readings","Use two reading values","Repeat a survey"],
    [21,"Draw one fixed pair","Switch pair layout or shuffle","Which pairs can occur?"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2InfiniteIntervalDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Move the upper limit/],
  [6,[5,1,1,2],/Subtract two tails/],
  [11,[5,1,1,2],/Place a percentile/],
  [16,[5,1,1,2],/Test a moment integral/],
  [21,[5,1,1,2],/Explore exponential decay/]
]);

test("9709 S2 3.5 touch check tail limits and partial moments by quadrature",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2InfiniteIntervalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2InfiniteIntervalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use inverse cubes","Start at 2","Move the upper limit"],
    [6,"Use inverse fourth powers","Double the width","Subtract two tails"],
    [11,"Use inverse cubes","Shade the upper tail","Place a percentile"],
    [16,"Use a heavier tail","Weight by x squared","Test a moment integral"],
    [21,"Double the rate","Show the time above the cut","Explore exponential decay"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2DensityMomentsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Balance a density/],
  [6,[5,1,1,2],/Weight the heights/],
  [11,[5,1,1,2],/Minimise squared distance/],
  [16,[5,1,1,2],/Rescale a variable/],
  [21,[5,1,1,2],/Track signed contributions/]
]);

test("9709 S2 3.4 touch check first and second moment integrals and squared loss",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2DensityMomentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2DensityMomentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use a falling density","Show weighted areas","Balance a density"],
    [6,"Use a quadratic density","Weight by x squared","Weight the heights"],
    [11,"Use a symmetric arch","Double the interval","Minimise squared distance"],
    [16,"Use a uniform input","Add 3 after scaling","Rescale a variable"],
    [21,"Use a cubic tilt","Plot x times the density","Track signed contributions"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2AreaQuantilesDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Balance the two areas/],
  [6,[5,1,1,2],/From area to a cut/],
  [11,[5,1,1,2],/Read a right tail/],
  [16,[5,1,1,2],/Keep equal tails/],
  [21,[5,1,1,2],/Narrow the bracket/]
]);

test("9709 S2 3.3 touch integrate both sides of each cut and bound every search step",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2AreaQuantilesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2AreaQuantilesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use a symmetric arch","Mark the median","Balance the two areas"],
    [6,"Use a quadratic","Start at 2","From area to a cut"],
    [11,"Use a falling quadratic","Show lower area","Read a right tail"],
    [16,"Use a uniform density","Double the width","Keep equal tails"],
    [21,"Use a rising curve","Target the upper quartile","Narrow the bracket"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-density]")).toHaveAttribute("data-density","curve");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2DensityIntervalDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Clip to the support/],
  [6,[5,1,1,2],/Slide a fixed width/],
  [11,[5,1,1,2],/Inside or outside\?/],
  [16,[5,1,1,2],/Condition on a smaller region/],
  [21,[5,1,1,2],/Repeat independent draws/]
]);

test("9709 S2 3.2 touch integrate clipped and conditional areas and enumerate repeated outcomes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2DensityIntervalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2DensityIntervalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use a falling density","Set width to 1","Clip to the support"],
    [6,"Use a quadratic","Set width to 1","Slide a fixed width"],
    [11,"Use an arch","Shade the outside","Inside or outside?"],
    [16,"Require X above 1","Use the upper part","Condition on a smaller region"],
    [21,"Exactly one below","Use three draws","Repeat independent draws"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-density]")).toHaveAttribute("data-density","curve");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2DensityAreaDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Keep unit area/],
  [6,[5,1,1,2],/Tune a rectangle/],
  [11,[5,1,1,2],/Normalise a power/],
  [16,[5,1,1,2],/Test the sign/],
  [21,[5,1,1,2],/Find the right endpoint/]
]);

test("9709 S2 3.1 touch measure candidate areas and check signs at the boundaries",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2DensityAreaDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2DensityAreaDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Start at 1","Shade the left half","Keep unit area"],
    [6,"Use width 0.5","Mark the left half","Tune a rectangle"],
    [11,"Use a quadratic","Double the width","Normalise a power"],
    [16,"Reverse the tilt","Use width 2","Test the sign"],
    [21,"Use a quadratic","Use a smaller multiplier","Find the right endpoint"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-density]")).toHaveAttribute("data-density","curve");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2PoissonTotalsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Pool independent sources/],
  [6,[5,1,1,2],/Use different durations/],
  [11,[5,1,1,2],/Split a known total/],
  [16,[5,1,1,2],/Copy or count twice\?/],
  [21,[5,1,1,2],/Count a shared region/]
]);

test("9709 S2 2.4 touch verify every conditional split and repeated-source probability",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2PoissonTotalsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2PoissonTotalsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use mean 2 for Y","Include smaller totals","Pool independent sources"],
    [6,"Set A to 4 per hour","Set B to 6 per hour","Use different durations"],
    [11,"Fix the total at 6","Select two from X","Split a known total"],
    [16,"Use independent copies","Add a third stream","Copy or count twice?"],
    [21,"Double both window means","Count the union","Count a shared region"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2NormalMixDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Reverse the score/],
  [6,[5,1,1,2],/Combine independent times/],
  [11,[5,1,1,2],/Which is larger\?/],
  [16,[5,1,1,2],/Batch risk/],
  [21,[5,1,1,2],/Work back from an area/]
]);

test("9709 S2 2.3 touch check shaded regions and both ways to combine normal observations",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2NormalMixDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2NormalMixDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use a negative multiplier","Use scale magnitude 1","Reverse the score"],
    [6,"Double Y","Use a band of width 10","Combine independent times"],
    [11,"Set equal means","Use the lower tail","Which is larger?"],
    [16,"Repeat a single reading","Require an average above 6","Batch risk"],
    [21,"Use means 24 and 21","Set a right-tail target","Work back from an area"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-normal-area]")).toHaveAttribute("data-normal-area","inside");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2IndependentCopiesDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Keep the margins fixed/],
  [6,[5,1,1,2],/Add variance contributions/],
  [11,[5,1,1,2],/Many draws or one draw\?/],
  [16,[5,1,1,2],/Average independent draws/],
  [21,[5,1,1,2],/Spot the shared term/]
]);

test("9709 S2 2.2 touch compare joint weights and independent draws with shared ingredients",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2IndependentCopiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2IndependentCopiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double X","Subtract Y","Keep the margins fixed"],
    [6,"Use coefficient −2 for Y","Use SD 3 for Y","Add variance contributions"],
    [11,"Use variance 4","Show standard deviation","Many draws or one draw?"],
    [16,"Use variance 4","Show standard deviation","Average independent draws"],
    [21,"Replace X in B with W","Use variance 9 for Z","Spot the shared term"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2ShiftScaleDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Translation/],
  [6,[5,1,1,2],/Rescaling/],
  [11,[5,1,1,2],/Spread comparison/],
  [16,[5,1,1,2],/Inverse map/],
  [21,[5,1,1,2],/Calibration/]
]);

test("9709 S2 2.1 touch move two equally likely outcomes and calibrate both directions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2ShiftScaleDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2ShiftScaleDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double the input spread","Start at mean zero","Translation"],
    [6,"Use input SD 4","Add 4 after scaling","Rescaling"],
    [11,"Use input SD 2","Plot standard deviation","Spread comparison"],
    [16,"Use scale −2","Set output SD to 4","Inverse map"],
    [21,"Set the mean to 20","Target SD 6","Calibration"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2CountCorrectionDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Shape comparison/],
  [6,[5,1,1,2],/Upper boundary/],
  [11,[5,1,1,2],/Lower boundary/],
  [16,[5,1,1,2],/Complete cells/],
  [21,[5,1,1,2],/Trigger search/]
]);

test("9709 S2 1.6 touch slide whole bars through corrected normal regions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2CountCorrectionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2CountCorrectionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Add 16 to the mean","Within one standard deviation","Shape comparison"],
    [6,"Use a mean of 64","Use strictly more","Upper boundary"],
    [11,"Use a mean of 64","Use strictly fewer","Lower boundary"],
    [16,"Use a mean of 64","Use one count","Complete cells"],
    [21,"Use a mean of 64","Use a 10% limit","Trigger search"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-boundary]")).toHaveAttribute("data-boundary",/Y/);
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2RareEventsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Trial screen/],
  [6,[5,1,1,2],/Point or lower tail/],
  [11,[5,1,1,2],/Upper tail/],
  [16,[5,1,1,2],/Failure count/],
  [21,[5,1,1,2],/Fixed mean/]
]);

test("9709 S2 1.5 touch screen rare events and compare exact and approximate probabilities",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2RareEventsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2RareEventsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Set p to 0.06","Start with 50 trials","Trial screen"],
    [6,"Raise the mean to 4","Include lower counts","Point or lower tail"],
    [11,"Use mean 3","Exclude the boundary","Upper tail"],
    [16,"Use 98% success","Allow two failures","Failure count"],
    [21,"Fix the mean at 4","Select count three","Fixed mean"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2PoissonProcessDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Paired arrivals\. Population P\(empty\) = 0\.3679/],
  [6,[5,1,1,2],/Rate 0\.5 per minute/],
  [11,[5,1,1,2],/Height 3 m\./],
  [16,[5,1,1,2],/Window length 6 min\./],
  [21,[5,1,1,2],/Exactly one empty\./]
]);

test("9709 S2 1.4 touch compare simulated event clusters and disjoint observation regions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2PoissonProcessDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2PoissonProcessDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use paired arrivals","Change the sample","Paired arrivals. Population P(empty) = 0.3679"],
    [6,"Double the rate","Target two events","Rate 0.5 per minute"],
    [11,"Use one defect per m²","Set height to 3 m","Height 3 m."],
    [16,"Double the rate","Use six-minute windows","Window length 6 min."],
    [21,"Use mean 1","Exactly one empty","Exactly one empty."]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2RateInferenceDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Standard deviation · target 3/],
  [6,[5,1,1,2],/Ratio p4 \/ p3 · target 1\.5/],
  [11,[5,1,1,2],/Ratio p5 \/ p3 · target 1\.5/],
  [16,[5,1,1,2],/Non-empty · target 0\.9502/],
  [21,[5,1,1,2],/Exactly 2 · target 0\.25/]
]);

test("9709 S2 1.3 touch check spread, adjacent ratios, inverse logarithms and multiple rates",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2RateInferenceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2RateInferenceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use standard deviation","Target 3","Standard deviation · target 3"],
    [6,"Start at count 3","Target ratio 1.5","Ratio p4 / p3 · target 1.5"],
    [11,"Start at count 3","Target ratio 1.5","Ratio p5 / p3 · target 1.5"],
    [16,"Use non-empty intervals","Change the reference mean","Non-empty · target 0.9502"],
    [21,"Use count 2","Raise the target","Exactly 2 · target 0.25"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-target]")).toHaveCount(1);
    await tap("Midpoint");await expect(svg.locator("[data-parameter]")).toHaveAttribute("data-parameter","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2CountIntervalsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Mean 4 · Set a lower tail/],
  [6,[5,1,1,2],/Mean 4 · Test the complement/],
  [11,[5,1,1,2],/Mean 4 · Slide an interval/],
  [16,[5,1,1,2],/Mean 4 · Combine two tails/],
  [21,[5,1,1,2],/Mean 4 · Condition on a lower bound/]
]);

test("9709 S2 1.2 touch test strict boundaries, complementary bands and conditional weights",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2CountIntervalsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2CountIntervalsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use mean 4","Use strict less than","Mean 4 · Set a lower tail"],
    [6,"Use mean 4","Use strict greater than","Mean 4 · Test the complement"],
    [11,"Use mean 4","Widen the band","Mean 4 · Slide an interval"],
    [16,"Use mean 4","Widen the band","Mean 4 · Combine two tails"],
    [21,"Use mean 4","Require at least two","Mean 4 · Condition on a lower bound"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-count]")).toHaveCount(19);
    await tap("At the mean");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","4");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s2CountEventsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Target = 4\. Event probability = 0\.1755/],
  [6,[5,1,1,2],/Rate = 0\.5 per minute/],
  [11,[5,1,1,2],/Mean = 5\./],
  [16,[5,1,1,2],/Mean = 6\.5\./],
  [21,[5,1,1,2],/Card = 0\.1708\./]
]);

test("9709 S2 1.1 touch match counts to windows, event bars and adjacent terms",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(s2CountEventsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s2CountEventsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Target four arrivals","Use mean 5","Target = 4. Event probability = 0.1755"],
    [6,"Use 0.5 per minute","Target two arrivals","Rate = 0.5 per minute"],
    [11,"Use base mean 4","Add one to the mean","Mean = 5."],
    [16,"Use base mean 6","Add half to the mean","Mean = 6.5."],
    [21,"Use mean 4.5","Change the card","Card = 0.1708."]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    if(n===11)await expect(svg.locator('[data-count="16"]')).toHaveAttribute("data-selected","true");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmMotionStagesDeck,"Question 1 of 18",[
  [1,[5,1,1,2],/Speed = 4\.625/],
  [6,[5,1,1,2],/Height = 48\.333/],
  [11,[5,1,1,2],/Limiting position = 20\.444/],
  [16,[5,1,1,2],/Additional time to halve again = 0\.333/],
  [21,[5,1,1,2],/Final position = 17\.333/]
]);

test("9231 FM 5.8 touch check first events, force jumps and transferred states",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmMotionStagesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmMotionStagesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Start at 2 m/s","Set timer to 0.5 s","Speed = 4.625"],
    [6,"Launch at 5 m/s","Add 5 N of thrust","Height = 48.333"],
    [11,"Start at 4 m/s","Halve the drag coefficient","Limiting position = 20.444"],
    [16,"Start at 12 m/s","Double quadratic drag","Additional time to halve again = 0.333"],
    [21,"Start at 2 m/s","Use a weaker brake","Final position = 17.333"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Plot force");
    await expect(svg.locator("[data-motion-axis]")).toHaveAttribute("data-motion-axis","F");
    await tap("Shade area");
    await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Plot x");await expect(button(lab,"Shade area")).toBeDisabled();
    await tap("Plot v");await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Hide area");await tap("Start position");
    await tap("Plot force");
    const line=svg.locator("[data-force-jump]");
    await expect(line).toHaveAttribute("data-force-jump",n===21?"4":"8");
    const points=(await line.getAttribute("points"))!.split(" ").map(pair=>pair.split(",").map(Number));
    const jump=n===21?32:64;
    expect(points).toHaveLength(130);
    expect(points[jump][0]).toEqual(points[jump+1][0]);
    expect(points[jump][1]).not.toEqual(points[jump+1][1]);
    await tap("Event");await tap("Shade area");
    await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Hide area");await tap("Plot v");
    await expect(line).toHaveCount(0);
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmInverseMotionDeck,"Question 1 of 17",[
  [1,[5,1,1,2],/Recovered A = 6 N and B = 3/],
  [6,[5,1,1,2],/Gate time = 1\.022/],
  [11,[5,1,1,2],/Maximum speed = 16/],
  [16,[5,1,1,2],/First reversal at 1\.099/],
  [21,[5,1,1,2],/Recovered b = 1 per second/]
]);

test("9231 FM 5.7 touch verify inverse fits, turns and upper bounds",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmInverseMotionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmInverseMotionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Start at −1 m/s","Use the gentler slope","Recovered A = 6 N and B = 3"],
    [6,"Read 6 m/s","Set the gate at 8 m","Gate time = 1.022"],
    [11,"Turn at 5 s","Observe one more second","Maximum speed = 16"],
    [16,"Start at 4 m/s","Use a 12 N initial pull","First reversal at 1.099"],
    [21,"Start at 12 m/s","Double the limiting distance","Recovered b = 1 per second"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Plot force");
    await expect(svg.locator("[data-motion-axis]")).toHaveAttribute("data-motion-axis","F");
    await tap("Shade area");
    await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Plot x");await expect(button(lab,"Shade area")).toBeDisabled();
    await tap("Plot v");await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Hide area");await tap("Start position");

    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmPowerLimitsDeck,"Question 1 of 31",[
  [1,[5,1,1,2],/Event speed = 6 m\/s/],
  [6,[5,1,1,2],/First rest at 6 s/],
  [11,[5,1,1,2],/Energy gained = 48 J/],
  [16,[5,1,1,2],/Event speed = 7\.071/],
  [21,[5,1,1,2],/Event speed = 9 m\/s/]
]);

test("9231 FM 5.6 touch test time, distance and power limits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmPowerLimitsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmPowerLimitsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Start at 9 m/s","Set drag to 4v","Event speed = 6 m/s"],
    [6,"Start at 9 m/s","Use square-root drag","First rest at 6 s"],
    [11,"Start at 4 m/s","Supply 24 W","Energy gained = 48 J"],
    [16,"Start at 8 m/s","Supply 36 W","Event speed = 7.071"],
    [21,"Start at 10 m/s","Supply 48 W","Event speed = 9 m/s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Plot force");
    await expect(svg.locator("[data-motion-axis]")).toHaveAttribute("data-motion-axis","F");
    await tap("Shade area");
    await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Plot x");await expect(button(lab,"Shade area")).toBeDisabled();
    await tap("Plot v");await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Hide area");await tap("Start position");

    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmNonlinearDragDeck,"Question 1 of 35",[
  [1,[5,1,1,2],/Half-speed time = 0\.5 s/],
  [6,[5,1,1,2],/Event velocity = 6\.6/],
  [11,[5,1,1,2],/Distance to zero = 13\.863/],
  [16,[5,1,1,2],/Event velocity = 3\.75/],
  [21,[5,1,1,2],/Distance to zero = 2\.043/]
]);

test("9231 FM 5.5 touch check sign changes and integral branches for nonlinear drag",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmNonlinearDragDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmNonlinearDragDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Launch left","Use coefficient 1","Half-speed time = 0.5 s"],
    [6,"Start at 8 m/s","Set drive to 18 N","Event velocity = 6.6"],
    [11,"Launch at 20 m/s","Use coefficient 0.025","Distance to zero = 13.863"],
    [16,"Start at 2 m/s","Use coefficient 0.4","Event velocity = 3.75"],
    [21,"Start at 8 m/s","Apply an 18 N brake","Distance to zero = 2.043"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Plot force");
    await expect(svg.locator("[data-motion-axis]")).toHaveAttribute("data-motion-axis","F");
    await tap("Shade area");
    await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Plot x");await expect(button(lab,"Shade area")).toBeDisabled();
    await tap("Plot v");await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Hide area");await tap("Start position");

    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmLinearDragDeck,"Question 1 of 23",[
  [1,[5,1,1,2],/Limiting distance = 12 m/],
  [6,[5,1,1,2],/Halfway reading = 8 m\/s/],
  [11,[5,1,1,2],/Height gain = 9\.014 m/],
  [16,[5,1,1,2],/Distance = 7\.172 m/],
  [21,[5,1,1,2],/Speed at switch = 4 m\/s/]
]);

test("9231 FM 5.4 touch verify one-sided switch forces, exponential decay and stopping time",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmLinearDragDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmLinearDragDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Start at 12 m/s","Set drag to 2 kg/s","Limiting distance = 12 m"],
    [6,"Start at 10 m/s","Double mass to 4 kg","Halfway reading = 8 m/s"],
    [11,"Launch at 20 m/s","Set drag to 2 kg/s","Height gain = 9.014 m"],
    [16,"Start at 12 m/s","Set drag to 2 kg/s","Distance = 7.172 m"],
    [21,"Use drive 16 N","Set drag to 2 kg/s","Speed at switch = 4 m/s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Plot force");
    await expect(svg.locator("[data-motion-axis]")).toHaveAttribute("data-motion-axis","F");
    await tap("Shade area");
    await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Plot x");await expect(button(lab,"Shade area")).toBeDisabled();
    await tap("Plot v");await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Hide area");await tap("Start position");

    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmPositionForcesDeck,"Question 1 of 28",[
  [1,[5,1,1,2],/First turn at x = 5\.464 m/],
  [6,[5,1,1,2],/First turn at x = 8 m/],
  [11,[5,1,1,2],/0\.573 m\/s/],
  [16,[5,1,1,2],/-5\.454 m\/s/],
  [21,[5,1,1,2],/3\.354 m\/s/]
]);

test("9231 FM 5.3 touch test signed work, forbidden intervals and the return velocity",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmPositionForcesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmPositionForcesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Launch at 4 m/s","Use gradient −4","First turn at x = 5.464 m"],
    [6,"Launch at 3 m/s","Use strength 24","First turn at x = 8 m"],
    [11,"Oppose motion","Double decay rate","0.573 m/s"],
    [16,"Launch at 6 m/s","Return branch","-5.454 m/s"],
    [21,"Launch at 5 m/s","Use gradient 8","3.354 m/s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Force graph");await expect(svg.locator("[data-graph]")).toHaveAttribute("data-graph","force");
    await expect(svg.locator("[data-reachable]")).toHaveAttribute("data-reachable",n===11||n===21?"true":"false");
    await tap("Energy graph");await expect(svg.locator("[data-graph]")).toHaveAttribute("data-graph","energy");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmTimeForcesDeck,"Question 1 of 25",[
  [1,[5,1,1,2],/Final force = -48 N/],
  [6,[5,1,1,2],/Final velocity = 2\.927/],
  [11,[5,1,1,2],/Final velocity = 0 m\/s/],
  [16,[5,1,1,2],/Final velocity = 3\.2/],
  [21,[5,1,1,2],/Final velocity = 2\.634/]
]);

test("9231 FM 5.2 touch cross-check initial conditions, impulse and displacement for five drives",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmTimeForcesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmTimeForcesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Start at −2 m/s","Use a 3 kg cart","Final force = -48 N"],
    [6,"Start at −1 m/s","Use a 3 kg mass","Final velocity = 2.927"],
    [11,"Double frequency","Use a 3 kg puck","Final velocity = 0 m/s"],
    [16,"Square the denominator","Use a 3 kg cart","Final velocity = 3.2"],
    [21,"Launch at −1 m/s","Use a 3 kg body","Final velocity = 2.634"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Plot force");
    await expect(svg.locator("[data-motion-axis]")).toHaveAttribute("data-motion-axis","F");
    await tap("Shade area");
    await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Plot x");await expect(button(lab,"Shade area")).toBeDisabled();
    await tap("Plot v");await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Hide area");await tap("Start position");

    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmMotionModelDeck,"Question 1 of 23",[
  [1,[5,1,1,2],/Final force = 36 N/],
  [6,[5,1,1,2],/Final velocity = 7 m\/s/],
  [11,[5,1,1,2],/Final force = -6 N/],
  [16,[5,1,1,2],/Final velocity = -3 m\/s/],
  [21,[5,1,1,2],/Final velocity = -1\.083 m\/s/]
]);

test("9231 FM 5.1 touch check signed derivatives, turning events and a change of variable",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmMotionModelDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmMotionModelDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Shift start to −3 m","Use mass 3 kg","Final force = 36 N"],
    [6,"Start at −9 m/s","Use mass 3 kg","Final velocity = 7 m/s"],
    [11,"Start at 18 N","Use mass 3 kg","Final force = -6 N"],
    [16,"Travel left instead","Use mass 3 kg","Final velocity = -3 m/s"],
    [21,"Launch to the left","Use mass 3 kg","Final velocity = -1.083 m/s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Plot force");
    await expect(svg.locator("[data-motion-axis]")).toHaveAttribute("data-motion-axis","F");
    await tap("Shade area");
    await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Plot x");await expect(button(lab,"Shade area")).toBeDisabled();
    await tap("Plot v");await expect(svg.locator("[data-area]")).toHaveCount(1);
    await tap("Hide area");await tap("Start position");

    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmElasticExamDeck,"Question 1 of 13",[
  [1,[5,1,1,2],/Final length = 2\.525 m/],
  [6,[5,1,1,2],/Final length = 2\.75 m/],
  [11,[5,1,1,2],/Can stay at rest/],
  [16,[5,1,1,2],/Travel = 0\.6 m/],
  [21,[5,1,1,2],/Travel = 2 m/]
]);

test("9231 FM 4.9 touch compare first event, capture and accessible energies",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmElasticExamDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmElasticExamDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use initial stretch 0.1 m","Use 32 N/m","Final length = 2.525 m"],
    [6,"Compress by 0.75 m","Use 32 N/m","Final length = 2.75 m"],
    [11,"Increase friction to 4 N","Use 40 N/m","Can stay at rest"],
    [16,"Use 12 m/s","Use 100 N/m","Travel = 0.6 m"],
    [21,"Allow 2.5 m of travel","Use 40 N/m","Travel = 2 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Elastic graph");
    await expect(svg.locator("[data-energy]")).toHaveAttribute("data-energy","stored");
    await tap("Kinetic graph");await expect(svg.locator("[data-energy]")).toHaveAttribute("data-energy","kinetic");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmElasticOrbitDeck,"Question 1 of 16",[
  [1,[5,1,1,2],/Length = 4 m\. Tension = 40 N/],
  [6,[5,1,1,2],/Length = 3 m\. Tension = 15 N/],
  [11,[5,1,1,2],/Squared angular speed = 13\.333/],
  [16,[5,1,1,2],/Squared angular speed = 4\./],
  [21,[5,1,1,2],/Length = 5\.5 m\. Tension = 30 N/]
]);

test("9231 FM 4.8 touch resolve three-dimensional conical geometry and both disc limits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmElasticOrbitDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmElasticOrbitDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use cosine 0.6","Double moving mass","Length = 4 m. Tension = 40 N"],
    [6,"Set squared rate to 5","Use modulus 30 N","Length = 3 m. Tension = 15 N"],
    [11,"Use radius 3 m","Double the modulus","Squared angular speed = 13.333"],
    [16,"Choose upper limit","Use coefficient 0.4","Squared angular speed = 4."],
    [21,"Hang 3 kg","Use radius 3 m","Length = 5.5 m. Tension = 30 N"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Quarter turn");
    await tap("Rotate 45°");
    await expect(svg.locator("[data-camera]")).toHaveAttribute("data-camera",/^\d+$/);
    await tap("Axial section");
    await expect(svg.locator("[data-camera]")).toHaveAttribute("data-camera","section");
    await expect(button(lab,"Rotate 45°")).toBeDisabled();
    await tap("Orbit view");await tap("Half turn");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmSlackStagesDeck,"Question 1 of 23",[
  [1,[5,1,1,2],/Boundary speed = 5\.477/],
  [6,[5,1,1,2],/First turn at y = 0\.95/],
  [11,[5,1,1,2],/Boundary speed = 6 m\/s/],
  [16,[5,1,1,2],/Boundary speed = 8\.367/],
  [21,[5,1,1,2],/Boundary speed = 6\.25/]
]);

test("9231 FM 4.7 touch match velocity and force at slack boundaries and reject later roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmSlackStagesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmSlackStagesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Release at 0.5 m","Use 40 N/m","Boundary speed = 5.477"],
    [6,"Start at 3.4 m","Use 25 N/m","First turn at y = 0.95"],
    [11,"Start at −3 m","Use 36 N/m","Boundary speed = 6 m/s"],
    [16,"Start 1.5 m above","Use 40 N/m","Boundary speed = 8.367"],
    [21,"Start at 0.75 m","Match stiffnesses","Boundary speed = 6.25"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    if(n===11||n===21){
      await tap("First boundary");await expect(svg.locator("[data-tension]")).toHaveAttribute("data-tension","0");
      await tap("Second boundary");
    }else await tap("Natural length");
    await expect(svg.locator("[data-tension]")).toHaveAttribute("data-tension","0");
    await tap("First turn");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmElasticFrictionDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/Pull = 5 N\. Limit = 8 N/],
  [6,[5,1,1,2],/Final x = 0\.3 m/],
  [11,[5,1,1,2],/Final x = -0\.48 m/],
  [16,[5,1,1,2],/Final x = 0\.4 m/],
  [21,[5,1,1,2],/Starts away from A/]
]);

test("9231 FM 4.6 touch retest static friction at each stop and change law at slackness",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmElasticFrictionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmElasticFrictionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double the mass","Use coefficient 0.4","Pull = 5 N. Limit = 8 N"],
    [6,"Start at 0.7 m","Use coefficient 0.5","Final x = 0.3 m"],
    [11,"Start at 0.8 m","Use coefficient 0.25","Final x = -0.48 m"],
    [16,"Use 40 N/m","Use coefficient 0.25","Final x = 0.4 m"],
    [21,"Start at 1.6 m","Use coefficient 0.25","Starts away from A"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap(n===1?"At the limit":"Test the stop");
    await expect(svg.locator("[data-static]")).toHaveAttribute("data-static",n===21?"false":"true");
    await fits(page);
  }
  await tap("Middle");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmElasticTurnsDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/First turn at x = 1 m/],
  [6,[5,1,1,2],/First turn at x = 0\.75 m/],
  [11,[5,1,1,2],/Peak speed = 4\.301 m\/s/],
  [16,[5,1,1,2],/First turn at x = 0\.8 m/],
  [21,[5,1,1,2],/Peak speed = 8 m\/s/]
]);

test("9231 FM 4.5 touch separate speed extrema, force balance and first turning positions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmElasticTurnsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmElasticTurnsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double the mass","Double the stiffness","First turn at x = 1 m"],
    [6,"Start below balance","Use 2 kg","First turn at x = 0.75 m"],
    [11,"Launch at 4 m/s","Use 40 N/m","Peak speed = 4.301 m/s"],
    [16,"Steepen to sine 0.8","Use 40 N/m","First turn at x = 0.8 m"],
    [21,"Compress by 0.8 m","Fit a 100 N/m spring","Peak speed = 8 m/s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-speed]")).toHaveAttribute("data-speed","0");
    await tap("Peak speed");
    await expect(svg.locator("[data-speed]")).toHaveAttribute("data-speed",expected.includes("Peak speed")?expected.split(" ")[3]:n===1?"2.236":n===6?"0.791":"1.789");
    await tap("First turn");await expect(svg.locator("[data-speed]")).toHaveAttribute("data-speed","0");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmElasticWorkDeck,"Question 1 of 24",[
  [1,[5,1,1,2],/Agent work = 7\.5 J/],
  [6,[5,1,1,2],/Agent work = -23\.8 J/],
  [11,[5,1,1,2],/Agent work = -1\.4 J/],
  [16,[5,1,1,2],/Agent work = 7\.5 J/],
  [21,[5,1,1,2],/Agent work = -3 J/]
]);

test("9231 FM 4.4 touch integrate the piecewise applied force over each interval",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmElasticWorkDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmElasticWorkDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use modulus 60 N","Use length 1 m","Agent work = 7.5 J"],
    [6,"Start at 1.2 m","Use 40 N/m","Agent work = -23.8 J"],
    [11,"Replace by a spring","Double the stiffness","Agent work = -1.4 J"],
    [16,"Start at 0.8 m per side","Stiffen right string","Agent work = 7.5 J"],
    [21,"Use weight 16 N","Fit a 40 N/m cord","Agent work = -3 J"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Show potential");
    await expect(svg.locator("[data-chart]")).toHaveAttribute("data-chart","potential");
    await expect(svg.locator("polygon")).toHaveCount(0);
    await tap("Show force");await expect(svg.locator("polygon")).toHaveCount(1);
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmElasticSystemsDeck,"Question 1 of 34",[
  [1,[5,1,1,2],/Equivalent stiffness = 60 N\/m/],
  [6,[5,1,1,2],/Resultant = \(32\.5, 0\)/],
  [11,[5,1,1,2],/Resultant = \(0, -50\)/],
  [16,[5,1,1,2],/Resultant = \(0, 0\)/],
  [21,[5,1,1,2],/Resultant = \(-3\.946, 11\.73\)/]
]);

test("9231 FM 4.3 touch check link forces and the active branch at every geometry",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmElasticSystemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmElasticSystemsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Connect in parallel","Use 40 N/m for B","Equivalent stiffness = 60 N/m"],
    [6,"Replace both by springs","Double right stiffness","Resultant = (32.5, 0)"],
    [11,"Use weight 20 N","Double lower stiffness","Resultant = (0, -50)"],
    [16,"Separate anchors to 8 m","Use 10 m of string","Resultant = (0, 0)"],
    [21,"Halve right modulus","Set right length to 4.5 m","Resultant = (-3.946, 11.73)"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    if(n===1){
      await expect(svg.locator("[data-setup]")).toHaveAttribute("data-setup","parallel");
      await tap("Try 6 N");await expect(report).toContainText("Extension = 0.1 m");
    }else{
      await expect(svg.locator("[data-pull]")).toHaveCount(2);
      if(n===6||n===11){
        await tap("A just straight");await expect(svg.locator("[data-pull]").first()).toHaveAttribute("data-pull","0");
      }
      if(n===16){await tap("Try 3 m sag");await expect(report).toContainText("Resultant = (0, 0)");}
    }
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmLoadBalanceDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/Resultant = 10 N\./],
  [6,[5,1,1,2],/Resultant = 2 N\./],
  [11,[5,1,1,2],/Resultant = 14 N\./],
  [16,[5,1,1,2],/Resultant = 0 N\./],
  [21,[5,1,1,2],/Resultant = 20 N\./]
]);

test("9231 FM 4.2 touch distinguish the initial force and the equilibrium on each support",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmLoadBalanceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmLoadBalanceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use a 2 kg mass","Fit a 1 m cord","Resultant = 10 N."],
    [6,"Add 0.8 kg","Double stiffness","Resultant = 2 N."],
    [11,"Increase to 2.4 kg","Set free length to 1.6 m","Resultant = 14 N."],
    [16,"Use sine 0.8","Pull right with 10 N","Resultant = 0 N."],
    [21,"Fit 3 kg instead of 1 kg","Start from 2.4 kg","Resultant = 20 N."]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Find balance");
    await expect(svg.locator("[data-resultant]")).toHaveAttribute("data-resultant","0");
    if(n===6||n===21){
      await tap("Old position");
      await expect(svg.locator("[data-resultant]")).toHaveAttribute("data-resultant",n===6?"8":"6");
    }
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmHookeModelsDeck,"Question 1 of 30",[
  [1,[5,1,1,2],/Signed pull = 2 N\. Stiffness = 10\.667/],
  [6,[5,1,1,2],/Signed pull = 4 N\. Stiffness = 64/],
  [11,[5,1,1,2],/Signed pull = 4 N\. Stiffness = 64/],
  [16,[5,1,1,2],/Signed pull = 5 N\. Stiffness = 80/],
  [21,[5,1,1,2],/Signed pull = 3 N\. Stiffness = 24/]
]);

test("9231 FM 4.1 touch compare slack and compressed branches and recover the slope",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmHookeModelsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmHookeModelsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use a 3 m element","Try a spring","Signed pull = 2 N. Stiffness = 10.667"],
    [6,"Double the modulus","Halve the length","Signed pull = 4 N. Stiffness = 64"],
    [11,"Set modulus to 64 N","Use a 1 m spring","Signed pull = 4 N. Stiffness = 64"],
    [16,"Test half the string","Use an 80 N material","Signed pull = 5 N. Stiffness = 80"],
    [21,"Change specimen","Fit a spring","Signed pull = 3 N. Stiffness = 24"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Natural length");
    await expect(svg.locator("[data-load]")).toHaveAttribute("data-load","0");
    await tap("−1 step");
    await expect(svg.locator("[data-link]")).toHaveAttribute("data-link",n===6||n===16?"slack":"spring");
    await expect(report).toContainText(n===6||n===16?"Slack":"Thrust");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmReleaseStagesDeck,"Question 1 of 22",[
  [1,[5,1,1,2],/Release velocity = \(6, -8\)/],
  [6,[5,1,1,2],/End x = 20 m/],
  [11,[5,1,1,2],/End x = -9\.36 m/],
  [16,[5,1,1,2],/Release velocity = \(16, 0\)/],
  [21,[5,1,1,2],/End x = 30 m/]
]);

test("9231 FM 1.8 touch hand over velocity and position only at admissible events",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmReleaseStagesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmReleaseStagesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Steepen to cosine 0.6","Raise the edge to 10 m","Release velocity = (6, -8)"],
    [6,"Use rim cosine 0.6","Double radius to 10 m","End x = 20 m"],
    [11,"Use cosine −0.8","Double the length","End x = -9.36 m"],
    [16,"Double slider mass","Use restitution 1","Release velocity = (16, 0)"],
    [21,"Increase drop to 5 m","Use restitution 1","End x = 30 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Hide approach");await expect(svg.locator("[data-prior]")).toHaveCount(0);
    await tap("Half time");await tap("Show approach");
    await expect(svg.locator("[data-prior]")).toHaveCount(1);
    await tap("End of model");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmFlightStagesDeck,"Question 1 of 29",[
  [1,[5,1,1,2],/Height gap = 6 m/],
  [6,[5,1,1,2],/Equal x at 2\.5 s/],
  [11,[5,1,1,2],/After impact = \(12, 10\)/],
  [16,[5,1,1,2],/After impact = \(-10, -5\)/],
  [21,[5,1,1,2],/After impact = \(-2, 14\)/]
]);

test("9231 FM 1.7 touch align the two clocks and conserve only the required velocity components",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmFlightStagesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmFlightStagesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Separate by 40 m","Reduce B’s upward speed by 3 m/s","Height gap = 6 m"],
    [6,"Separate by 40 m","Reduce B’s upward speed by 4 m/s","Equal x at 2.5 s"],
    [11,"Increase horizontal speed to 12 m/s","Use restitution 1","After impact = (12, 10)"],
    [16,"Set wall at 20 m","Use restitution 1","After impact = (-10, -5)"],
    [21,"Raise upward speed to 20 m/s","Use restitution 1","After impact = (-2, 14)"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Hide paths");await expect(svg.locator("[data-paths]")).toHaveCount(0);
    await tap("Midpoint");await tap("Show paths");
    await expect(svg.locator("[data-paths] polyline")).toHaveCount(2);
    await tap("Last instant");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmFlightTargetsDeck,"Question 1 of 27",[
  [1,[5,1,1,2],/minimum gap = 1\.2 m/],
  [6,[5,1,1,2],/minimum gap = 1\.8 m/],
  [11,[5,1,1,2],/minimum gap = 2\.6 m/],
  [16,[5,1,1,2],/Distance along plane = 33\.541 m/],
  [21,[5,1,1,2],/minimum gap = 3 m/]
]);

test("9231 FM 1.6 touch stop at a first physical contact and distinguish zero from positive gaps",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmFlightTargetsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmFlightTargetsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Move wall to 16 m","Raise wall to 12 m","minimum gap = 1.2 m"],
    [6,"End roof at 20 m","Lower roof to 9 m","minimum gap = 1.8 m"],
    [11,"Set speed to 20 m/s","Raise wall to 9 m","minimum gap = 2.6 m"],
    [16,"Set plane slope to 0.5","Use 20 m/s upwards","Distance along plane = 33.541 m"],
    [21,"Set launch slope to 2","Raise wall to 12 m","minimum gap = 3 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Hide prediction");await expect(svg.locator("[data-prediction]")).toHaveCount(0);
    await tap("Half time");await tap("Show prediction");
    await expect(svg.locator("[data-prediction]")).toHaveCount(1);
    await tap("First contact");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmTangentFlightDeck,"Question 1 of 27",[
  [1,[5,1,1,2],/slope = -0\.667/],
  [6,[5,1,1,2],/angle = -33\.69°/],
  [11,[5,1,1,2],/time = 1 s, slope = 1/],
  [16,[5,1,1,2],/time = 2\.5 s, slope = -0\.5/],
  [21,[5,1,1,2],/Launch speed = 25 m\/s/]
]);

test("9231 FM 1.5 touch distinguish tangents and chords and reconstruct the marked direction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmTangentFlightDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmTangentFlightDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Set horizontal speed to 15 m/s","Set upward speed to 20 m/s","slope = -0.667"],
    [6,"Use 15 m/s horizontally","Use 20 m/s upwards","angle = -33.69°"],
    [11,"Change line slope to 1","Increase upward speed to 20 m/s","time = 1 s, slope = 1"],
    [16,"Change line slope to 2","Increase upward speed to 20 m/s","time = 2.5 s, slope = -0.5"],
    [21,"Choose a wider path","Choose a higher path","Launch speed = 25 m/s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Show ring tangent");await expect(svg.locator("[data-ring]")).toHaveCount(1);
    await tap("Apex");await tap("Hide ring tangent");
    await expect(svg.locator("[data-ring]")).toHaveCount(0);
    await tap("Landing");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmLaunchInverseDeck,"Question 1 of 27",[
  [1,[5,1,1,2],/Tangent = 3\. Speed = 20 m\/s/],
  [6,[5,1,1,2],/Tangent = 3\.414/],
  [11,[5,1,1,2],/Tangent = 5\. Speed = 20 m\/s/],
  [16,[5,1,1,2],/Speed = 18\.028 m\/s/],
  [21,[5,1,1,2],/Time to marker = 2 s/]
]);

test("9231 FM 1.4 touch verify candidate angles against both coordinates at a positive time",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmLaunchInverseDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmLaunchInverseDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Move marker to 24 m","Choose high path","Tangent = 3. Speed = 20 m/s"],
    [6,"Lower marker to 5 m","Choose high path","Tangent = 3.414"],
    [11,"Drop target 30 m below launch","Choose upward launch","Tangent = 5. Speed = 20 m/s"],
    [16,"Raise target to 10 m","Use slope 1.5","Speed = 18.028 m/s"],
    [21,"Move sensor to 32 m","Allow 2 seconds","Time to marker = 2 s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Join launch and target");await expect(svg.locator("[data-sight]")).toHaveCount(1);
    await expect(svg.locator("[data-selected]")).toHaveCount(n<=11?2:1);
    await tap("Halfway");await tap("Hide sight line");
    await expect(svg.locator("[data-sight]")).toHaveCount(0);
    await tap("At target");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmTrajectoryDeck,"Question 1 of 32",[
  [1,[5,1,1,2],/A = 0\.75\. C = 1\/80/],
  [6,[5,1,1,2],/A = 4\/3\. C = 1\/180/],
  [11,[5,1,1,2],/A = -0\.5\. C = 1\/20/],
  [16,[5,1,1,2],/A = 1\.5\. C = 1\/80/],
  [21,[5,1,1,2],/Range = 60 m/]
]);

test("9231 FM 1.3 touch compare the eliminated trajectory with flight data and reflect level-ground positions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmTrajectoryDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmTrajectoryDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Horizontal speed 20 m/s","Vertical speed 15 m/s","A = 0.75. C = 1/80"],
    [6,"Steeper launch","Double launch speed","A = 4/3. C = 1/180"],
    [11,"Height 15 m","Launch downwards","A = -0.5. C = 1/20"],
    [16,"Choose slope 1.5","Reduce C to 1/80 per metre","A = 1.5. C = 1/80"],
    [21,"Widen the range","Raise the peak","Range = 60 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Hide straight line");await expect(svg.locator("[data-straight]")).toHaveCount(0);
    await tap("Half range");await tap("Show straight line");
    await expect(svg.locator("[data-straight]")).toHaveCount(1);
    if(n===21)await expect(svg.locator("[data-mirror]")).toHaveCount(1);
    await tap("Launch");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmFlightEventsDeck,"Question 1 of 24",[
  [1,[5,1,1,2],/Flight time = 3 s\. Range = 54 m/],
  [6,[5,1,1,2],/Range = 44\.495 m\. Rise = 20 m/],
  [11,[5,1,1,2],/Flight time = 6\.4 s\. Range = 153\.6 m/],
  [16,[5,1,1,2],/Range = 27 m/],
  [21,[5,1,1,2],/Sensor times = 2 s/]
]);

test("9231 FM 1.2 touch find the peak, count valid crossings and compare complementary launches",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmFlightEventsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmFlightEventsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use 18 m/s horizontally","Launch at 15 m/s upwards","Flight time = 3 s. Range = 54 m"],
    [6,"Start at 10 m","Double the upward speed","Range = 44.495 m. Rise = 20 m"],
    [11,"Swap components","Double both speeds","Flight time = 6.4 s. Range = 153.6 m"],
    [16,"Start at 15 m","Raise vertical speed to 10 m/s","Range = 27 m"],
    [21,"Raise sensor to 20 m","Double horizontal speed","Sensor times = 2 s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Hide guides");await expect(svg.locator("[data-guides]")).toHaveCount(0);
    await tap("Half time");await tap("Show guides");
    await expect(svg.locator("[data-guides]")).toHaveCount(1);
    if(n===21)await expect(svg.locator("[data-guides]")).toHaveAttribute("data-guides","1");
    await tap("Landing");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmLaunchDataDeck,"Question 1 of 32",[
  [1,[5,1,1,2],/Peak height = 11\.25 m/],
  [6,[5,1,1,2],/Peak height = 12\.8 m/],
  [11,[5,1,1,2],/Final vertical velocity = -17\.321 m\/s/],
  [16,[5,1,1,2],/Initial speed = 14\.422 m\/s/],
  [21,[5,1,1,2],/Initial speed = 25 m\/s/]
]);

test("9231 FM 1.1 touch resolve launch velocity, change vertical origin and respect the flight interval",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmLaunchDataDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmLaunchDataDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double horizontal speed","Raise upward speed to 15 m/s","Peak height = 11.25 m"],
    [6,"Select the steeper direction","Double the launch speed","Peak height = 12.8 m"],
    [11,"Launch from 15 m","Project horizontally","Final vertical velocity = -17.321 m/s"],
    [16,"Set horizontal component to 12 m/s","Increase downward component to 8 m/s","Initial speed = 14.422 m/s"],
    [21,"Increase horizontal speed to 15 m/s","Use 20 m/s upwards","Initial speed = 25 m/s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Resolve arrow");await expect(svg.locator("[data-flight]")).toHaveAttribute("data-flight","components");
    await tap("Midflight");await tap("Show velocity");
    await expect(svg.locator("[data-flight]")).toHaveAttribute("data-flight","velocity");
    await tap("Launch");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmOrbitReviewDeck,"Question 1 of 16",[
  [1,[5,1,1,2],/Pull = 54 N/],
  [6,[5,1,1,2],/Maximum radius = 2 m/],
  [11,[5,1,1,2],/Mass = 2 kg\. Bottom speed = 12 m\/s/],
  [16,[5,1,1,2],/Bottom speed = 13\.5 m\/s/],
  [21,[5,1,1,2],/Maximum radius = 3\.38 m/]
]);

test("9231 FM 3.10 touch identify the radial force, match gauges and test a loop after impact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmOrbitReviewDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmOrbitReviewDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Radius 3 m","Use a 2 kg slider","Pull = 54 N"],
    [6,"Peg 5 m below pivot","Drop through 5 m","Maximum radius = 2 m"],
    [11,"Raise bottom speed","Double the unknown mass","Mass = 2 kg. Bottom speed = 12 m/s"],
    [16,"Use a 3 kg striker","Raise approach speed to 12 m/s","Bottom speed = 13.5 m/s"],
    [21,"Launch striker at 13 m/s","Shorten radius to 2 m","Maximum radius = 3.38 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Plot tension");await expect(svg.locator("[data-plot]")).toHaveAttribute("data-plot","tension");
    await tap("Half time");await tap("Show path");
    await expect(svg.locator("[data-radial]")).toHaveAttribute("data-radial","inward");
    await tap("Last reading");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmFlightDeck,"Question 1 of 24",[
  [1,[5,1,1,2],/Launch velocity = \(8, 6\)/],
  [6,[5,1,1,2],/End x = -9\.36 m/],
  [11,[5,1,1,2],/End x = 12\.815 m/],
  [16,[5,1,1,2],/End x = 11\.749 m/],
  [21,[5,1,1,2],/Launch velocity = \(-14\.142, 0\)/]
]);

test("9231 FM 3.9 touch transfer tangent data and stop at the first subsequent boundary",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmFlightDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmFlightDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Move rim to cosine 0.8","Increase rim speed to 10 m/s","Launch velocity = (8, 6)"],
    [6,"Release at cosine −0.8","Double radius to 10 m","End x = -9.36 m"],
    [11,"Raise launch ratio to 0.7","Double radius to 10 m","End x = 12.815 m"],
    [16,"Raise launch ratio to 0.3","Double radius to 10 m","End x = 11.749 m"],
    [21,"Increase bottom k to 6","Double radius to 10 m","Launch velocity = (-14.142, 0)"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Show components");await expect(svg.locator("[data-components]")).toHaveAttribute("data-components","yes");
    await tap("Release");await tap("Show velocity");
    await expect(svg.locator("[data-components]")).toHaveAttribute("data-components","no");
    await tap("Half time");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmTrackContactDeck,"Question 1 of 26",[
  [1,[5,1,1,2],/Required R = 10 N/],
  [6,[5,1,1,2],/Required R = 2\.703 N/],
  [11,[5,1,1,2],/Angle = 8\.076°/],
  [16,[5,1,1,2],/Rise = 3 m\. 60 < u² ≤ 100/],
  [21,[5,1,1,2],/No speed works\. Rise = 5\.2 m\./]
]);

test("9231 FM 3.8 touch check rim order, continuity and the one-sided normals at a curvature change",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmTrackContactDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmTrackContactDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double radius to 4 m","Double mass to 2 kg","Required R = 10 N"],
    [6,"Raise the launch ratio to 0.7","Increase radius to 5 m","Required R = 2.703 N"],
    [11,"Raise the launch ratio to 0.7","Shorten the arc to cosine 0.9","Angle = 8.076°"],
    [16,"Double crest radius to 10 m","Make the join limiting","Rise = 3 m. 60 < u² ≤ 100"],
    [21,"Use crest radius 8 m","Steepen to cosine 0.6","No speed works. Rise = 5.2 m."]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    const status=n===1?"Contact impossible":n===6?"Natural release":n===11?"Release at edge":n===16?"Crest arc":"No speed works";
    await expect(svg.locator("[data-status]")).toHaveAttribute("data-status",status);
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmSlackDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/Turns at the side/],
  [6,[5,1,1,2],/Leaves track\. Shown to 143\.13°/],
  [11,[5,1,1,2],/Completes circle\. Shown to 180°\. Final shown v² = 40/],
  [16,[5,1,1,2],/Q = -5 N/],
  [21,[5,1,1,2],/Limiting circle/]
]);

test("9231 FM 3.7 touch stop at the first physical event and distinguish isolated force zeros",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmSlackDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmSlackDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Set k to 2","Use an inside track","Turns at the side"],
    [6,"Set k to 4.4","Use an inside track","Leaves track. Shown to 143.13°"],
    [11,"Add one to k","Use an inside track","Completes circle. Shown to 180°. Final shown v² = 40"],
    [16,"Set k to 4.5","Thread the bead on a wire","Q = -5 N"],
    [21,"Set k to 5","Replace rod by string","Limiting circle"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-radial]")).toHaveAttribute("data-radial",n===16?"outward":n===11?"inward":"zero");
    await tap("Plot tests");await expect(svg).toContainText("Force test C");
    const angle=Number(await svg.locator("[data-cutoff]").getAttribute("data-cutoff"));
    expect(angle).toBeCloseTo(n===1?90:n===6?143.130102:180,4);
    await tap("Half time");await tap("Show orbit");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmVerticalDeck,"Question 1 of 28",[
  [1,[5,1,1,2],/Top speed² = 76/],
  [6,[5,1,1,2],/Top Q = 44 N/],
  [11,[5,1,1,2],/Top Q = 5 N/],
  [16,[5,1,1,2],/Top speed² = 70/],
  [21,[5,1,1,2],/Top Q = 20 N/]
]);

test("9231 FM 3.6 touch check energy, inward sign and non-uniform traversal of a vertical semicircle",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmVerticalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmVerticalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Increase radius to 3 m","Set initial speed to 14 m/s","Top speed² = 76"],
    [6,"Double particle mass","Increase initial speed to 12 m/s","Top Q = 44 N"],
    [11,"Switch to a threaded bead","Increase bottom speed squared to 110","Top Q = 5 N"],
    [16,"Start at the side","Add 20 to initial speed squared","Top speed² = 70"],
    [21,"Raise top pull to 20 N","Use a 2 kg particle","Top Q = 20 N"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-radial]")).toHaveAttribute("data-radial","inward");
    await tap("Show weight");await expect(svg).toContainText("Weight inward");
    await tap("Show constraint");await tap("Half time");
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmConstraintsDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/Upper = 41\.667 N/],
  [6,[5,1,1,2],/Lower = 8\.333 N/],
  [11,[5,1,1,2],/Lower = 10 N/],
  [16,[5,1,1,2],/Orbit radius = 2\.625 m/],
  [21,[5,1,1,2],/Orbit radius = 2\.857 m/]
]);

test("9231 FM 3.5 touch check for lost tension and recover the actual elastic orbit radius",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmConstraintsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmConstraintsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double lower drop to 8 m","Double mass to 2 kg","Upper = 41.667 N"],
    [6,"Raise upper pin to 5 m","Lower bottom pin to 4 m","Lower = 8.333 N"],
    [11,"Move to radius 4 m","Double mass to 2 kg","Lower = 10 N"],
    [16,"Double modulus to 40 N","Double mass to 2 kg","Orbit radius = 2.625 m"],
    [21,"Double modulus to 40 N","Double mass to 2 kg","Orbit radius = 2.857 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Rotate rig");await expect(svg.locator("[data-yaw]")).toHaveAttribute("data-yaw","45");
    await tap("Axial section");await expect(svg.locator("[data-section]")).toHaveAttribute("data-section","yes");
    await tap("3D view");await expect(svg.locator("[data-section]")).toHaveAttribute("data-section","no");
    await expect(svg).toContainText(n<16?"Both taut":"Steady orbit");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmBankedDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/q from 0\.75 to 0\.75/],
  [6,[5,1,1,2],/F = -17 N\. Up bank/],
  [11,[5,1,1,2],/q from 0 to 3\.875/],
  [16,[5,1,1,2],/q from 0 with no upper bound/],
  [21,[5,1,1,2],/q from 0\.182 to 2/]
]);

test("9231 FM 3.4 touch resolve road contact at both slip boundaries including a missing upper limit",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmBankedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmBankedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Increase gradient to 0.75","Double radius to 80 m","q from 0.75 to 0.75"],
    [6,"Use gradient 4/3","Double mass to 4 kg","F = -17 N. Up bank"],
    [11,"Increase gradient to 0.75","Increase coefficient to 0.8","q from 0 to 3.875"],
    [16,"Increase gradient to 1","Use coefficient 1","q from 0 with no upper bound"],
    [21,"Use coefficient 0.5","Double radius to 40 m","q from 0.182 to 2"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("3D road");await tap("Turn road");
    await expect(svg.locator("[data-yaw]")).toHaveAttribute("data-yaw","45");
    await tap("Force section");await expect(svg.locator("[data-direction]")).toHaveAttribute("data-direction","Down bank");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmConicalDeck,"Question 1 of 28",[
  [1,[5,1,1,2],/Orbit radius = 8 m\. Drop = 6 m/],
  [6,[5,1,1,2],/Tension = 72\.111 N/],
  [11,[5,1,1,2],/Period = 3\.142 s/],
  [16,[5,1,1,2],/Depth = 3 m\. Normal = 50 N/],
  [21,[5,1,1,2],/Height = 4\.5 m\. Normal = 25 N/]
]);

test("9231 FM 3.3 touch verify axial sections and resolve forces along an animated horizontal orbit",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmConicalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmConicalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Move to the wider orbit","Double all lengths","Orbit radius = 8 m. Drop = 6 m"],
    [6,"Double the mass","Double the orbit radius","Tension = 72.111 N"],
    [11,"Double squared angular speed","Halve the radius","Period = 3.142 s"],
    [16,"Use depth 3 m","Triple particle mass","Depth = 3 m. Normal = 50 N"],
    [21,"Reduce slope to 0.75","Double orbit radius","Height = 4.5 m. Normal = 25 N"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Quarter turn");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","4");
    await tap("Axial section");await expect(svg.locator("[data-section]")).toHaveAttribute("data-section","yes");
    await tap("Show components");await expect(svg.locator("[data-split]")).toHaveAttribute("data-split","yes");
    await expect(svg).toContainText("inward");
    await tap("Half turn");await tap("Single force");await tap("Orbit view");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmHorizontalDeck,"Question 1 of 28",[
  [1,[5,1,1,2],/0 ≤ u ≤ 6/],
  [6,[5,1,1,2],/0 ≤ u ≤ 4\.5/],
  [11,[5,1,1,2],/6 ≤ u ≤ 10/],
  [16,[5,1,1,2],/5 ≤ u ≤ 15/],
  [21,[5,1,1,2],/u ≥ 4\.167/]
]);

test("9231 FM 3.2 touch check separate contacts, inward and outward friction, and wall grip",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmHorizontalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmHorizontalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double mass to 4 kg","Move to radius 1 m","0 ≤ u ≤ 6"],
    [6,"Roughen the outer track","Move the inner mark inwards","0 ≤ u ≤ 4.5"],
    [11,"Increase inward pull to 16 N","Reduce coefficient to 0.2","6 ≤ u ≤ 10"],
    [16,"Raise hanging mass to 2 kg","Use coefficient 0.5","5 ≤ u ≤ 15"],
    [21,"Increase radius to 3 m","Raise coefficient to 0.8","u ≥ 4.167"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Turn model");await expect(svg.locator("[data-camera]")).toHaveAttribute("data-camera","38");
    await tap(n>=16?"Side view":"Plan view");
    await expect(svg.locator("[data-flat]")).toHaveAttribute("data-flat","yes");
    await tap("3D view");await expect(svg.locator("[data-flat]")).toHaveAttribute("data-flat","no");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmAngularDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/One turn = 25\.133 m/],
  [6,[5,1,1,2],/Frequency = 1 Hz\. Period = 1 s/],
  [11,[5,1,1,2],/Inner speed = 12 m\/s\. Outer speed = 24 m\/s/],
  [16,[5,1,1,2],/Inward acceleration = 48 m\/s²/],
  [21,[5,1,1,2],/Resultant = 36 N/]
]);

test("9231 FM 3.1 touch check radial vectors, arc distance and turn rate throughout continuous motion",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmAngularDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmAngularDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double the radius","Reverse the turn","One turn = 25.133 m"],
    [6,"Increase to 60 rpm","Halve radius to 1 m","Frequency = 1 Hz. Period = 1 s"],
    [11,"Double angular speed","Double both radii","Inner speed = 12 m/s. Outer speed = 24 m/s"],
    [16,"Reverse velocity","Double angular speed","Inward acceleration = 48 m/s²"],
    [21,"Double the mass","Double radius at fixed speed","Resultant = 36 N"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Quarter time");
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","4");
    const theta=Number(await svg.locator("[data-bearing]").getAttribute("data-bearing"));
    expect(theta).toBeCloseTo(n===6?Math.PI:(n===1||n===16?-Math.PI/2:Math.PI/2),6);
    await tap("Halfway");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmEquilibriumReviewDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/Clockwise turn = 26\.565°/],
  [6,[5,1,1,2],/Centre at x = 3\.714 m/],
  [11,[5,1,1,2],/Tension = 145\.833 N/],
  [16,[5,1,1,2],/Left = 220 N\. Right = 100 N/],
  [21,[5,1,1,2],/Contact x = 5\.1 m/]
]);

test("9231 FM 2.9 touch test signed areas, inverse densities, pins and unilateral supports",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmEquilibriumReviewDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmEquilibriumReviewDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Widen cut to 4 m","Deepen cut to 4 m","Clockwise turn = 26.565°"],
    [6,"Widen right panel to 4 m","Double left density","Centre at x = 3.714 m"],
    [11,"Lower anchor to 4.5 m","Use a 100 N beam","Tension = 145.833 N"],
    [16,"Move supports out by 1 m","Double load to 240 N","Left = 220 N. Right = 100 N"],
    [21,"Remove a 4 m wide corner","Increase coefficient to 0.75","Contact x = 5.1 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    if(n===1){
      await tap("Hang freely");
      await expect(svg.locator("[data-hanging]")).toHaveAttribute("data-hanging","yes");
      await tap("Reset orientation");
    }
    if(n===16)await expect(report).toContainText("Left = 0 N");
    if(n===21)await expect(report).toContainText("Cannot balance");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmStabilityDeck,"Question 1 of 26",[
  [1,[5,1,1,2],/Required x = 1\.5 m/],
  [6,[5,1,1,2],/Required x = 4 m\. Base: At limit/],
  [11,[5,1,1,2],/Required x = 0\.75 m/],
  [16,[5,1,1,2],/First limit: Simultaneous/],
  [21,[5,1,1,2],/Required x = 6\.75 m\. Base: Failed/]
]);

test("9231 FM 2.8 touch compare slip and edge thresholds using independent moments about both ends",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmStabilityDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmStabilityDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Shift centre to 3 m","Apply at height 6 m","Required x = 1.5 m"],
    [6,"Raise push to 4 m","Use coefficient 0.8","Required x = 4 m. Base: At limit"],
    [11,"Raise centre to 4 m","Use coefficient 0.75","Required x = 0.75 m"],
    [16,"Push down and right","Use coefficient 0.8","First limit: Simultaneous"],
    [21,"Move force to 6 m","Use coefficient 0.75","Required x = 6.75 m. Base: Failed"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Compare limits");
    await expect(svg.locator("[data-thresholds]")).toHaveAttribute("data-thresholds","yes");
    await expect(svg).toContainText(n===16?"Simultaneous":n===21?"Sliding":"Toppling");
    await tap("Show balance");
    await expect(svg.locator("[data-thresholds]")).toHaveAttribute("data-thresholds","no");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmContactsDeck,"Question 1 of 32",[
  [1,[5,1,1,2],/friction = 15 N/],
  [6,[5,1,1,2],/friction = -15 N/],
  [11,[5,1,1,2],/friction = 20 N/],
  [16,[5,1,1,2],/friction = 39\.375 N/],
  [21,[5,1,1,2],/Normal = 90 N\. Required friction = 30 N\./]
]);

test("9231 FM 2.7 touch resolve signs, test both friction bounds and enforce non-negative normals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmContactsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmContactsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Pull left with 30 N","Raise floor coefficient to 0.5","friction = 15 N"],
    [6,"Push downwards","Raise coefficient to 0.5","friction = -15 N"],
    [11,"Increase weight to 75 N","Set coefficient to 0.5","friction = 20 N"],
    [16,"Use an 80 N ladder","Raise floor coefficient to 0.5","friction = 39.375 N"],
    [21,"Set floor coefficient to 0.45","Set wall coefficient to 0.5","Normal = 90 N. Required friction = 30 N."]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-balance]")).toHaveAttribute("data-balance",n===11||n===21?"Cannot balance":n===16?"Limiting":"Within limits");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmSuspensionDeck,"Question 1 of 23",[
  [1,[5,1,1,2],/Neutral\. Signed moment = 0/],
  [6,[5,1,1,2],/Original upright to vertical = 20\.556°/],
  [11,[5,1,1,2],/Original upright to vertical = 30\.763°/],
  [16,[5,1,1,2],/Base plane to vertical = 36\.87°/],
  [21,[5,1,1,2],/Original upright to vertical = 39\.806°/]
]);

test("9231 FM 2.6 touch suspend rigid forms and check axis versus plane angles",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const centre=async(el:typeof lab)=>{
    await el.evaluate(element=>element.scrollIntoView({block:"center",behavior:"instant"}));
  };
  const tap=async(name:string)=>{
    const el=button(lab,name);
    await centre(el);
    await el.tap();
  };
  const visit=async(n:number)=>{
    await page.goto(fmSuspensionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmSuspensionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    await centre(svg);
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Pin through G","Double the weight","Neutral. Signed moment = 0"],
    [6,"Increase width to 8 m","Double the height","Original upright to vertical = 20.556°"],
    [11,"Widen upright to 4 m","Raise foot to 3 m","Original upright to vertical = 30.763°"],
    [16,"Increase radius to 3 m","Use the opposite rim point","Base plane to vertical = 36.87°"],
    [21,"Move vertex to x = 7","Raise vertex to y = 9","Original upright to vertical = 39.806°"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Original position");
    await expect(svg.locator("[data-orientation]")).toHaveAttribute("data-orientation","original");
    await tap(n===1?"Trial position":"Hanging position");
    if(n===16){
      await tap("Side view");await expect(svg).toContainText("true angles");
      await tap("Turn cylinder");await expect(svg.locator("[data-yaw]")).toHaveAttribute("data-yaw","45");
    }
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmSolidCentresDeck,"Question 1 of 32",[
  [1,[5,1,1,2],/G at y = -1\.125 m/],
  [6,[5,1,1,2],/G at y = 3\.283 m/],
  [11,[5,1,1,2],/G at y = -0\.673 m/],
  [16,[5,1,1,2],/G at y = 3\.232 m/],
  [21,[5,1,1,2],/G at y = 1\.895 m/]
]);

test("9231 FM 2.5 touch rotate solid profiles and test masses, sections and inversion",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmSolidCentresDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmSolidCentresDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Use a thin shell","Flip the hemisphere","G at y = -1.125 m"],
    [6,"Use radius 3 m","Double dome density","G at y = 3.283 m"],
    [11,"Use radius 3 m","Double dome density","G at y = -0.673 m"],
    [16,"Widen the hole to 2.5 m","Drill from below","G at y = 3.232 m"],
    [21,"Use base radius 4 m","Stand on the smaller end","G at y = 1.895 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    const surface=svg.locator("[data-solid-view]");
    await expect(surface).toHaveAttribute("data-solid-view","3d");
    await tap("Tilt up");
    await expect(surface).toHaveAttribute("data-tilt","38");
    await tap("Axial section");
    await expect(surface).toHaveAttribute("data-solid-view","section");
    await expect(svg).toContainText("True axial section");
    await tap("3D view");await tap("Tilt down");
    await expect(surface).toHaveAttribute("data-tilt","23");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmLaminasDeck,"Question 1 of 32",[
  [1,[5,1,1,2],/G = \(2\.775, 0\.8\)/],
  [6,[5,1,1,2],/G = \(3\.369, 2\.159\)/],
  [11,[5,1,1,2],/G = \(5, 3\)/],
  [16,[5,1,1,2],/G = \(0, 1\.299\)/],
  [21,[5,1,1,2],/G = \(3\.323, 2\)/]
]);

test("9231 FM 2.4 touch compare cuts with disjoint pieces and test polygon first moments",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmLaminasDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmLaminasDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Raise the apex to 6 m","Add the base","G = (2.775, 0.8)"],
    [6,"Raise the foot to 3 m","Use a corner cut","G = (3.369, 2.159)"],
    [11,"Lower the first hole","Add the opposite cut","G = (5, 3)"],
    [16,"Increase radius to 4 m","Attach the rectangle","G = (0, 1.299)"],
    [21,"Double left density","Halve right density","G = (3.323, 2)"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-centre]")).toHaveCount(1);
    await expect(svg.locator("[data-component]")).toHaveCount(n===11?3:2);
    if(n===6||n===11)await expect(svg.locator("polyline[stroke-dasharray]")).toHaveCount(n===6?1:2);
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmWireCentresDeck,"Question 1 of 22",[
  [1,[5,1,1,2],/G = \(0\.375, 0\)/],
  [6,[5,1,1,2],/G = \(0\.941, -0\.596\)/],
  [11,[5,1,1,2],/G = \(1\.235, 0\.86\)/],
  [16,[5,1,1,2],/G = \(0, 1\.557\)/],
  [21,[5,1,1,2],/G = \(0\.929, 0\)/]
]);

test("9231 FM 2.3 touch weight wires by length and test the arc and chord",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmWireCentresDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmWireCentresDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double left density","Double right density","G = (0.375, 0)"],
    [6,"Reverse the leg","Double leg density","G = (0.941, -0.596)"],
    [11,"Shorten the base","Double slope density","G = (1.235, 0.86)"],
    [16,"Reduce radius to 2 m","Add a chord","G = (0, 1.557)"],
    [21,"Halve the clip mass","Double the end mass","G = (0.929, 0)"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-centre]")).toHaveCount(1);
    await expect(svg.locator("[data-component]")).toHaveCount(n===11||n===21?3:2);
    await expect(svg).toContainText("Ring at G");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmBeamsDeck,"Question 1 of 24",[
  [1,[5,1,1,2],/A = 24\.5 N/],
  [6,[5,1,1,2],/B = 14 N/],
  [11,[5,1,1,2],/Tension = 19\.688 N/],
  [16,[5,1,1,2],/Tension = 6\.938 N/],
  [21,[5,1,1,2],/A = 9\.333 N/]
]);

test("9231 FM 2.2 touch compare reactions with independent moments and cable directions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmBeamsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmBeamsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Double the beam weight","Double the point load","A = 24.5 N"],
    [6,"Halve the beam weight","Double the load","B = 14 N"],
    [11,"Steepen the cable","Double P","Tension = 19.688 N"],
    [16,"Raise the free end","Halve P","Tension = 6.938 N"],
    [21,"Move B to x = 5","Halve the point load","A = 9.333 N"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg.locator("[data-load]")).toHaveCount(4);
    if(n===21)await expect(svg).toContainText("Two supports impossible");
    if(n===11||n===16)await expect(report).toContainText("above horizontal");
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmMomentsDeck,"Question 1 of 29",[
  [1,[5,1,1,2],/Signed moment = 4 N m/],
  [6,[5,1,1,2],/Signed moment = 15 N m/],
  [11,[5,1,1,2],/Signed moment = 6 N m/],
  [16,[5,1,1,2],/Signed moment = -23 N m/],
  [21,[5,1,1,2],/Signed moment = 8 N m/]
]);

test("9231 FM 2.1 touch vary the pivot and verify signed forces and moments",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmMomentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmMomentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Point the force upwards","Shift O to x = 2","Signed moment = 4 N m"],
    [6,"Reverse the horizontal part","Raise the point by 1 m","Signed moment = 15 N m"],
    [11,"Halve the upward force","Move O to the far end","Signed moment = 6 N m"],
    [16,"Remove force B","Shift W to x = 3","Signed moment = -23 N m"],
    [21,"Move the load to x = 2","Add 2 N at A","Signed moment = 8 N m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);await touch(156.25);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg).toContainText("Pivot O");
    if(n===6)await expect(svg.locator("[data-arm]")).toHaveCount(1);
    await fits(page);
  }
  await tap("Middle");await tap("+1 step");
  await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","9");
  await tap("−1 step");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmCombinedDeck,"Question 1 of 20",[
  [1,[5,1,1,2],/Range = 14\.4 m/],
  [6,[5,1,1,2],/Maximum compression = 0\.8 m/],
  [11,[5,1,1,2],/Reaches the top at 180°/],
  [16,[5,1,1,2],/Limiting distance = 9 m/],
  [21,[5,1,1,2],/Range = 16 m/]
]);

test("9231 FM 6.8 touch transfer the launch state and detect loss of circular contact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmCombinedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmCombinedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Raise e to 0.8","Increase the tangent to 9","Range = 14.4 m"],
    [6,"Make the impact elastic","Quadruple the stiffness","Maximum compression = 0.8 m"],
    [11,"Raise approach speed to 12","Make the impact elastic","Reaches the top at 180°"],
    [16,"Raise e to 0.75","Double the drag coefficient","Limiting distance = 9 m"],
    [21,"Make the pair elastic","Raise the table to 20 m","Range = 16 m"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await expect(svg).toContainText(n===11?"Reaches the top":n===6?"elastic":n===16?"Distance":"Velocity");
    await tap("Halfway");await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmReboundsDeck,"Question 1 of 15",[
  [1,[5,1,1,2],/Final velocity = \(4, 0\.75\)/],
  [6,[5,1,1,2],/Energy lost per kg = 0 J\/kg/],
  [11,[5,1,1,2],/Final velocity = \(-1\.36, 2\.48\)/],
  [16,[5,1,1,2],/Three impacts lose 328\.809 J/],
  [21,[5,1,1,2],/Limiting time from release = 18 s/]
]);

test("9231 FM 6.7 touch change contact axes and compare energy, height and flight duration",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmReboundsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmReboundsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Make wall 1 elastic","Lower wall 2 e to 0.25","Final velocity = (4, 0.75)"],
    [6,"Make wall 1 elastic","Make wall 2 elastic","Energy lost per kg = 0 J/kg"],
    [11,"Halve wall 1 e","Make wall 2 elastic","Final velocity = (-1.36, 2.48)"],
    [16,"Raise e to 0.75","Double the mass","Three impacts lose 328.809 J"],
    [21,"Raise e to 0.8","Quadruple the height","Limiting time from release = 18 s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap(n<16?"Wall 2":"Peak 2");
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe",n<16?"12":"10");
    await expect(svg).toContainText(n<16?"Velocity":"Mechanical energy");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmSuccessiveDeck,"Question 1 of 35",[
  [1,[5,1,1,2],/A–B at 0\.857 s/],
  [6,[5,1,1,2],/Next is A–B at 1\.2 s/],
  [11,[5,1,1,2],/Wall at 3 s/],
  [16,[5,1,1,2],/A–B at 3\.7 s/],
  [21,[5,1,1,2],/A–B at 5\.375 s/]
]);

test("9231 FM 6.6 touch advance both centres through pair and wall events",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmSuccessiveDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmSuccessiveDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]");
  for(const [n,first,second,expected] of [[1,"Reverse B","Make the impact elastic","A–B at 0.857 s"],
    [6,"Bring the wall closer","Increase A to 7 m/s","Next is A–B at 1.2 s"],
    [11,"Lower pair e to 0.5","Make the wall elastic","Wall at 3 s"],
    [16,"Double the radius","Move the wall to 12 m","A–B at 3.7 s"],
    [21,"Raise wall e to 0.75","Reduce B to 1.5 kg","A–B at 5.375 s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","16");
    await expect(lab.getByRole("table")).toBeVisible();
    await tap("Event 1");
    await expect(svg).toContainText(n===6?"Wall · t":"A–B · t");
    await expect(svg).toContainText("Clear gap");
    await tap("Initial");await expect(svg).toContainText("Start · t = 0 s");
    await fits(page);
  }
  await tap("Run model");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run model")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmAdvancedObliqueDeck,"Question 1 of 28",[
  [1,[5,1,1,2],/Normal impulse on A = 12 N s/],
  [6,[5,1,1,2],/Loss = 36 J/],
  [11,[5,1,1,2],/B at \(-2, -4\)/],
  [16,[5,1,1,2],/Loss = 10 J/],
  [21,[5,1,1,2],/Normal impulse on A = 11\.2 N s/]
]);

test("9231 FM 6.5 touch test angle constraints, energy partition and threshold experiments",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmAdvancedObliqueDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmAdvancedObliqueDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-contact-report]");
  for(const [n,first,second,expected] of [[1,"Double the tangent","Set e to 1","Normal impulse on A = 12 N s"],
    [6,"Increase the tangent to 8","Set e to zero","Loss = 36 J"],
    [11,"Reverse the tangent of B","Double e","B at (-2, -4)"],
    [16,"Reverse the tangent of A","Raise e to two thirds","Loss = 10 J"],
    [21,"Double the mass of B","Raise e to 0.75","Normal impulse on A = 11.2 N s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg).toContainText("before impact");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await tap("Contact");
    await expect(svg).toContainText("Contact");
    await tap("3D view");
    await expect(svg.locator("[data-projection]")).toHaveAttribute("data-projection","3d");
    await expect(svg.locator('[data-body="A"]')).toBeVisible();
    await touch(390);
    await expect(svg).toContainText("after impact");
    await expect(lab.getByRole("table")).toBeVisible();
    await fits(page);
  }
  await tap("Run impact");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run impact")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmSphereImpactsDeck,"Question 1 of 26",[
  [1,[5,1,1,2],/Normal impulse on A = 4\.5 N s/],
  [6,[5,1,1,2],/Loss = 0 J/],
  [11,[5,1,1,2],/Normal impulse on A = 9 N s/],
  [16,[5,1,1,2],/Normal impulse on A = 12 N s/],
  [21,[5,1,1,2],/Loss = 14 J/]
]);

test("9231 FM 6.4 touch verify two smooth spheres, contact axes and separate tangent velocities",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmSphereImpactsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmSphereImpactsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-contact-report]");
  for(const [n,first,second,expected] of [[1,"Reverse A along the tangent","Raise B’s normal speed","Normal impulse on A = 4.5 N s"],
    [6,"Double A’s mass","Set e to 1","Loss = 0 J"],
    [11,"Give B a sideways velocity","Set e to 0.5","Normal impulse on A = 9 N s"],
    [16,"Reverse B’s tangent","Raise e to 1","Normal impulse on A = 12 N s"],
    [21,"Match both tangential speeds","Raise e to 0.75","Loss = 14 J"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg).toContainText("before impact");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await tap("Contact");
    await expect(svg).toContainText("Contact");
    await tap("3D view");
    await expect(svg.locator("[data-projection]")).toHaveAttribute("data-projection","3d");
    await expect(svg.locator('[data-body="A"]')).toBeVisible();
    await touch(390);
    await expect(svg).toContainText("after impact");
    await expect(lab.getByRole("table")).toBeVisible();
    await fits(page);
  }
  await tap("Run impact");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run impact")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmFixedSurfaceDeck,"Question 1 of 27",[
  [1,[5,1,1,2],/Loss = 48 J/],
  [6,[5,1,1,2],/Normal impulse on A = 16 N s/],
  [11,[5,1,1,2],/Normal impulse on A = 14 N s/],
  [16,[5,1,1,2],/Normal impulse on A = 36 N s/],
  [21,[5,1,1,2],/Loss = 64 J/]
]);

test("9231 FM 6.3 touch check tangent preservation and wall impulse in plan and 3D",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmFixedSurfaceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmFixedSurfaceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-contact-report]");
  for(const [n,first,second,expected] of [[1,"Double the incoming speed","Set e to zero","Loss = 48 J"],
    [6,"Reverse the tangent","Make the wall elastic","Normal impulse on A = 16 N s"],
    [11,"Use a steeper approach","Raise e to 0.75","Normal impulse on A = 14 N s"],
    [16,"Double the mass","Double the tangent speed","Normal impulse on A = 36 N s"],
    [21,"Add a tangential velocity","Set e to zero","Loss = 64 J"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg).toContainText("before impact");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await tap("Contact");
    await expect(svg).toContainText("Contact");
    await tap("3D view");
    await expect(svg.locator("[data-projection]")).toHaveAttribute("data-projection","3d");
    await expect(svg.locator('[data-body="A"]')).toBeVisible();
    await touch(390);
    await expect(svg).toContainText("after impact");
    await expect(lab.getByRole("table")).toBeVisible();
    await fits(page);
  }
  await tap("Run impact");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run impact")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmImpactParametersDeck,"Question 1 of 26",[
  [1,[5,1,1,2],/Energy lost = 64\.286 J/],
  [6,[5,1,1,2],/Energy lost = 9\.333 J/],
  [11,[5,1,1,2],/Energy lost = 20\.829 J/],
  [16,[5,1,1,2],/Energy lost = 56 J/],
  [21,[5,1,1,2],/Energy lost = 18 J/]
]);

test("9231 FM 6.2 touch verify the inverse data, loss identity and reversal threshold",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmImpactParametersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmImpactParametersDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-impact-report]");
  for(const [n,first,second,expected] of [[1,"Double the mass of B","Use half restitution","Energy lost = 64.286 J"],
    [6,"Let B approach from the right","Increase e to 0.75","Energy lost = 9.333 J"],
    [11,"Increase the target mass","Raise e to 0.8","Energy lost = 20.829 J"],
    [16,"Double both speeds","Set e to 0.75","Energy lost = 56 J"],
    [21,"Add 3 m/s to both carts","Set e to 0.5","Energy lost = 18 J"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg).toContainText("Before impact");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await tap("Contact");
    await expect(svg.locator('[data-cart="A"]')).toHaveAttribute("transform","translate(198 0)");
    await expect(svg.locator('[data-cart="B"]')).toHaveAttribute("transform","translate(242 0)");
    await touch(390);
    await expect(svg).toContainText("After impact");
    const table=lab.locator("table");
    await expect(table.locator("tbody tr")).toHaveCount(5);
    const momenta=table.locator("tbody tr").nth(3).locator("td");
    expect(await momenta.first().innerText()).toBe(await momenta.last().innerText());
    await fits(page);
  }
  await tap("Run impact");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run impact")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fmDirectImpactsDeck,"Question 1 of 23",[
  [1,[5,1,1,2],/A leaves at 1 m\/s and B at 5 m\/s/],
  [6,[5,1,1,2],/A leaves at 8 m\/s and B at 8 m\/s/],
  [11,[5,1,1,2],/A leaves at -3\.375 m\/s and B at -0\.875 m\/s/],
  [16,[5,1,1,2],/A leaves at -1 m\/s and B at 4 m\/s/],
  [21,[5,1,1,2],/A leaves at 4 m\/s and B at 12 m\/s/]
]);

test("9231 FM 6.1 touch verify contact, relative speed, opposite impulses and energy loss",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fmDirectImpactsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fmDirectImpactsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-impact-report]");
  for(const [n,first,second,expected] of [[1,"Reverse B","Set e to 1","A leaves at 1 m/s and B at 5 m/s"],
    [6,"Increase A to 10 m/s","Set e to 0","A leaves at 8 m/s and B at 8 m/s"],
    [11,"Increase B’s speed","Set e to 0.25","A leaves at -3.375 m/s and B at -0.875 m/s"],
    [16,"Halve the incoming speed","Make the impact elastic","A leaves at -1 m/s and B at 4 m/s"],
    [21,"Make A three times as heavy","Set e to 1","A leaves at 4 m/s and B at 12 m/s"]] as const){
    await visit(n);
    await touch(50);
    await expect(svg).toContainText("Before impact");
    await tap(first);await tap(second);
    await expect(report).toContainText(expected);
    await tap("Contact");
    await expect(svg.locator('[data-cart="A"]')).toHaveAttribute("transform","translate(198 0)");
    await expect(svg.locator('[data-cart="B"]')).toHaveAttribute("transform","translate(242 0)");
    await touch(390);
    await expect(svg).toContainText("After impact");
    const table=lab.locator("table");
    await expect(table.locator("tbody tr")).toHaveCount(5);
    const momenta=table.locator("tbody tr").nth(3).locator("td");
    expect(await momenta.first().innerText()).toBe(await momenta.last().innerText());
    await fits(page);
  }
  await tap("Run impact");await expect(button(lab,"Pause")).toBeVisible();
  await tap("Pause");await expect(button(lab,"Run impact")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2MixedEquationsDeck,"Question 1 of 6",[
  [1,[6,1,2],/initial height 2\./],
  [6,[6,1,2],/initial slope 4\./],
  [11,[6,1,2],/negative solution\./],
  [16,[6,1,2],/slope 2\./],
  [21,[6,1,2],/initial value 5\./]
]);

test("9231 FP2 6.12 touch test method choices, inverse branches and stationary readings",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2MixedEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2MixedEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Set the initial value to 2","initial height 2."],
    [6,"Reduce the initial rate","initial slope 4."],
    [11,"Switch initial sign","negative solution."],
    [16,"Reduce the slope at one","slope 2."],
    [21,"Increase the initial reading","initial value 5."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2IndependentChangeDeck,"Question 1 of 6",[
  [1,[6,1,2],/slope 2\./],
  [6,[6,1,2],/B = 1\./],
  [11,[6,1,2],/A = −2\./],
  [16,[6,1,2],/initial slope 1\./],
  [21,[6,1,2],/D = 1\./]
]);

test("9231 FP2 6.11 touch compare derivative scales before and after a change of variable",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2IndependentChangeDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2IndependentChangeDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Change the initial slope","slope 2."],
    [6,"Raise the logarithmic coefficient","B = 1."],
    [11,"Add the linear term in t","A = −2."],
    [16,"Add a sine term","initial slope 1."],
    [21,"Change the sine coefficient","D = 1."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2DependentChangeDeck,"Question 1 of 6",[
  [1,[6,1,2],/slope 3\./],
  [6,[6,1,2],/slope 1\./],
  [11,[6,1,2],/negative branch\./],
  [16,[6,1,2],/minimum 4\./],
  [21,[6,1,2],/B = 1\./]
]);

test("9231 FP2 6.10 touch check transformed initial slopes and branches",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2DependentChangeDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2DependentChangeDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Raise the initial slope","slope 3."],
    [6,"Start with positive slope","slope 1."],
    [11,"Take the negative branch","negative branch."],
    [16,"Raise the minimum","minimum 4."],
    [21,"Include a sine term","B = 1."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2FirstSubstitutionDeck,"Question 1 of 6",[
  [1,[6,1,2],/C = 1\./],
  [6,[6,1,2],/u = 1\./],
  [11,[6,1,2],/u = 0\./],
  [16,[6,1,2],/zero solution\./],
  [21,[6,1,2],/C = 2\./]
]);

test("9231 FP2 6.9 touch compare a transformed solution with excluded cases",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2FirstSubstitutionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2FirstSubstitutionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Raise the initial ratio","C = 1."],
    [6,"Show the lost line","u = 1."],
    [11,"Show the zero sum","u = 0."],
    [16,"Select the equilibrium","zero solution."],
    [21,"Change the integration constant","C = 2."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2EquationModelsDeck,"Question 1 of 6",[
  [1,[6,1,2],/60 g initially\./],
  [6,[6,1,2],/3 mg initially\./],
  [11,[6,1,2],/initial slope −0\.5\./],
  [16,[6,1,2],/damped\./],
  [21,[6,1,2],/initial value 5\./]
]);

test("9231 FP2 6.8 touch compare transient and sustained responses in time",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2EquationModelsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2EquationModelsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Begin with 60 g","60 g initially."],
    [6,"Add 3 mg at the start","3 mg initially."],
    [11,"Change the launch rate","initial slope −0.5."],
    [16,"Include resistance","damped."],
    [21,"Reduce the initial reading","initial value 5."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2BoundaryDataDeck,"Question 1 of 6",[
  [1,[6,1,2],/C = −4\./],
  [6,[6,1,2],/slope −3\./],
  [11,[6,1,2],/slope 4\./],
  [16,[6,1,2],/B = −1\./],
  [21,[6,1,2],/F = 8\./]
]);

test("9231 FP2 6.7 touch compare solutions selected by initial and endpoint data",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2BoundaryDataDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2BoundaryDataDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Lower the value at log 2","C = −4."],
    [6,"Set the slope to −3","slope −3."],
    [11,"Launch with slope 4","slope 4."],
    [16,"Reflect the middle height","B = −1."],
    [21,"Double the forcing","F = 8."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ModifiedTrialDeck,"Question 1 of 6",[
  [1,[6,1,2],/3x exp\(−x\)\./],
  [6,[6,1,2],/C = 1\./],
  [11,[6,1,2],/power 2\./],
  [16,[6,1,2],/sine forcing\./],
  [21,[6,1,2],/C = 2\./]
]);

test("9231 FP2 6.6 touch compare an overlapping trial with its modification",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ModifiedTrialDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ModifiedTrialDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Multiply by x","3x exp(−x)."],
    [6,"Add a homogeneous term","C = 1."],
    [11,"Use the second power","power 2."],
    [16,"Change to sine forcing","sine forcing."],
    [21,"Increase the initial slope","C = 2."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2TrigonometricPIDeck,"Question 1 of 6",[
  [1,[6,1,2],/sine input\./],
  [6,[6,1,2],/p = −2\./],
  [11,[6,1,2],/k = 3\./],
  [16,[6,1,2],/with exponential\./],
  [21,[6,1,2],/C = −2\./]
]);

test("9231 FP2 6.5 touch compare wave inputs and responses",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2TrigonometricPIDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2TrigonometricPIDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Switch to a sine input","sine input."],
    [6,"Reverse the derivative term","p = −2."],
    [11,"Triple the frequency","k = 3."],
    [16,"Include the exponential","with exponential."],
    [21,"Start at the origin","C = −2."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2PolynomialExponentialPIDeck,"Question 1 of 6",[
  [1,[6,1,2],/C = 2\./],
  [6,[6,1,2],/C = 3\./],
  [11,[6,1,2],/C = −3\./],
  [16,[6,1,2],/C = −2\./],
  [21,[6,1,2],/C = 2\./]
]);

test("9231 FP2 6.4 touch compare particular integrals with homogeneous additions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2PolynomialExponentialPIDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2PolynomialExponentialPIDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Add a decaying term","C = 2."],
    [6,"Change the initial height","C = 3."],
    [11,"Include the repeated-root term","C = −3."],
    [16,"Cancel the starting value","C = −2."],
    [21,"Add an oscillation","C = 2."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ComplementaryFunctionsDeck,"Question 1 of 6",[
  [1,[6,1,2],/A = −2\./],
  [6,[6,1,2],/A = 0\./],
  [11,[6,1,2],/B = 2\./],
  [16,[6,1,2],/Sine term\./],
  [21,[6,1,2],/A = 2\./]
]);

test("9231 FP2 6.3 touch change amplitudes and trace repeated and complex roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ComplementaryFunctionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ComplementaryFunctionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Reverse the starting sign","A = −2."],
    [6,"Remove the growing term","A = 0."],
    [11,"Add the x term","B = 2."],
    [16,"Select the sine term","Sine term."],
    [21,"Include the constant","A = 2."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2FurtherFirstOrderDeck,"Question 1 of 6",[
  [1,[6,1,2],/C = 2\./],
  [6,[6,1,2],/C = 0\./],
  [11,[6,1,2],/y\(0\) = 2\./],
  [16,[6,1,2],/C = 0\./],
  [21,[6,1,2],/C = 1\./]
]);

test("9231 FP2 6.2 touch compare finite and singular branches of first-order solutions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2FurtherFirstOrderDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2FurtherFirstOrderDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Set C to 2","C = 2."],
    [6,"Select the bounded curve","C = 0."],
    [11,"Use the second initial value","y(0) = 2."],
    [16,"Set C to zero","C = 0."],
    [21,"Add a singular term","C = 1."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2IntegratingFactorsDeck,"Question 1 of 6",[
  [1,[6,1,2],/C = 0\./],
  [6,[6,1,2],/C = −1\./],
  [11,[6,1,2],/C = −2\./],
  [16,[6,1,2],/y\(0\) = 4\./],
  [21,[6,1,2],/y\(0\) = 1\./]
]);

test("9231 FP2 6.1 touch trace the two solution curves and keep the constant solution",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2IntegratingFactorsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2IntegratingFactorsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Select the constant solution","C = 0."],
    [6,"Switch to C = −1","C = −1."],
    [11,"Use the negative constant","C = −2."],
    [16,"Start above equilibrium","y(0) = 4."],
    [21,"Set y at zero to 1","y(0) = 1."]] as const){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","0");
    const before=await svg.locator("[data-other-solution]").getAttribute("points");
    await tap(flag);await touch(390);
    await expect(svg.locator("[data-probe]")).toHaveAttribute("data-probe","8");
    await expect(svg.locator("[data-solution]")).toHaveAttribute("points",before!);
    // A horizontal tangent has a zero-height bounding box even with a visible stroke.
    const span=await svg.locator("[data-slope]").evaluate(el=>{
      const path=el as SVGPathElement;
      return getComputedStyle(path).stroke==="none"?0:path.getTotalLength();
    });
    expect(span).toBeGreaterThan(75);
    await expect(svg.locator("[data-solution-point]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2MatrixProblemsDeck,"Question 1 of 6",[
  [1,[5,1,2],/No solution/],[6,[3,1,2],/Wrong pairing/],[11,[4,1,2],/Sum 162, difference -2/],
  [16,[6,1,2],/Candidate fails/],[21,[4,1,2],/Unique solution/]
]);

test("9231 FP2 2.10 touch change totals, break a pairing and test exceptional shifts",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2MatrixProblemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2MatrixProblemsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Raise the final total","No solution."],
    [6,"Cycle the vector only","Wrong pairing."],[11,"Use the opposite sign","Sum 162, difference -2."],
    [16,"Omit the identity term","Candidate fails."],[21,"Use opposite totals","Unique solution."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-matrix-block]")).toHaveCount(3);
    await expect(svg.locator("[data-matrix-focus]").first()).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2CayleyHamiltonDeck,"Question 1 of 6",[
  [1,[4,1,2],/Mismatch in the matrix/],[6,[6,1,2],/Entry 2 gives 8/],[11,[4,1,2],/Entry 4 gives 2/],
  [16,[6,1,2],/Entry 3 gives 11/],[21,[6,1,2],/Entry 6 gives 0/]
]);

test("9231 FP2 2.9 touch compare constants, recurrence terms and inverse products",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2CayleyHamiltonDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2CayleyHamiltonDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Add 2 to every entry","Mismatch in the matrix."],
    [6,"Use the Fibonacci matrix","Entry 2 gives 13."],[11,"Omit the divisor","Entry 4 gives 2."],
    [16,"Subtract the previous power","Entry 3 gives 11."],[21,"Multiply in reverse order","Entry 9 gives 1."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-matrix-block]")).toHaveCount(3);
    await expect(svg.locator("[data-matrix-focus]").first()).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2DiagonalPowersDeck,"Question 1 of 6",[
  [1,[5,1,2],/Top entry -33/],[6,[6,1,2],/Top entry -63/],[11,[5,1,2],/Top entry 1/],
  [16,[3,1,2],/Top entry -9\/8/],[21,[6,1,2],/Top entry 1/]
]);

test("9231 FP2 2.8 touch compare diagonal powers, inverse steps and a bounded start",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2DiagonalPowersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2DiagonalPowersDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Multiply by A instead","Top entry -33."],
    [6,"Change the sign of 2","Top entry -63."],[11,"Replace 2 by zero","Top entry 1."],
    [16,"Take inverse powers","Top entry -9/8."],[21,"Start on the second eigenvector","Top entry 1."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-matrix-block]")).toHaveCount(3);
    await expect(svg.locator("[data-matrix-focus]").first()).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2DiagonalisationDeck,"Question 1 of 6",[
  [1,[2,1,2],/Column 2 matches/],[6,[2,1,2],/det Q = 1/],[11,[4,1,2],/No inverse/],
  [16,[4,1,2],/Entry 4 is 4/],[21,[3,1,2],/Column 3 differs/]
]);

test("9231 FP2 2.7 touch exchange eigenpairs and test dependent columns",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2DiagonalisationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2DiagonalisationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Show QD","Column 2 matches."],
    [6,"Swap the diagonal too","det Q = 1."],[11,"Use a parallel column","No inverse."],
    [16,"Reverse the diagonal","Entry 4 is 4."],[21,"Cycle the scales only","Column 3 differs."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-matrix-block]")).toHaveCount(3);
    await expect(svg.locator("[data-matrix-focus]").first()).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2EigenPropertiesDeck,"Question 1 of 6",[
  [1,[5,1,2],/Scale 1 verified/],[6,[6,1,2],/Scale 1 verified/],[11,[4,1,2],/Scale 16 verified/],
  [16,[5,1,2],/Scale -8 verified/],[21,[4,1,2],/Scale -6 fails in row 2/]
]);

test("9231 FP2 2.6 touch predict new scales and break the shared direction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2EigenPropertiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2EigenPropertiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Double A","Scale 1 verified."],
    [6,"Use the other vector","Scale 1 verified."],[11,"Use forward powers","Scale 16 verified."],
    [16,"Subtract two identities","Scale -8 verified."],[21,"Break the common direction","Scale -6 fails in row 2."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-matrix-block]")).toHaveCount(3);
    await expect(svg.locator("[data-matrix-focus]").first()).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2SpatialEigenvectorsDeck,"Question 1 of 6",[
  [1,[6,2,1,2],/Pair fails/],[6,[6,1,1,2],/Pair fails/],[11,[6,1,1,2],/Pair fails/],
  [16,[6,3,1,2],/Av = .10, 10, 10/],[21,[6,2,1,2],/Pair fails/]
]);

test("9231 FP2 2.5 touch rotate the eigenvectors and inspect a perturbed coordinate in each system",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2SpatialEigenvectorsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2SpatialEigenvectorsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  for(const [n,step,flag,value] of [[1,"Decrease pair number","Add one to z","Pair fails."],
    [6,"Increase pair number","Mix in a new direction","Pair fails."],[11,"Increase pair number","Change the final sign","Pair fails."],
    [16,"Decrease pair number","Double the vector","Eigenpair."],[21,"Increase pair number","Use the next vector","Pair fails."]] as const){
    await visit(n);await touch(220);
    await expect(lab.getByRole("slider").first()).toHaveValue("6");
    const before=await report.innerText();
    await tap("Turn right");
    await expect(report).toHaveText(before);
    await tap(step);await tap(flag);
    await expect(report).toContainText(value);
    await tap("Turn left");
    await expect(report).toContainText(value);
    await expect(svg.locator("circle").first()).toBeVisible();
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2EigenPairsDeck,"Question 1 of 6",[
  [1,[2,1,2],/Direction changes/],[6,[3,1,2],/Pair fails/],[11,[2,1,2],/Trial λ = -1/],
  [16,[2,1,2],/Direction changes/],[21,[2,1,2],/Eigenpair/ ]
]);

test("9231 FP2 2.4 touch test two directions, a mismatched pair, zero input and a collapsed image",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2EigenPairsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2EigenPairsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,x,value] of [[1,"Subtract twice the identity",135,"Eigenpair. Trial λ = -1."],
    [6,"Switch vector",118,"Eigenpair. Trial λ = -1."],[11,"Use the other diagonal",220,"Zero input excluded."],
    [16,"Change the off-diagonal signs",305,"Eigenpair. Trial λ = 0."],[21,"Reverse the second coordinate",390,"Eigenpair."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(x);
    await expect(svg.locator("[data-map-to]")).toHaveCount(1);
    await expect(svg.locator("[data-map-focus]")).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ParameterSystemsDeck,"Question 1 of 6",[
  [1,[6,0,1,2],/No solution/],[6,[6,-1,1,2],/One point. P = .2, -1, 2/],
  [11,[6,-1,1,2],/Common line/],[16,[6,1,1,2],/No solution/],[21,[6,0,1,2],/One point. P = .2, -1, 0/]
]);

test("9231 FP2 2.3 touch change the pivot, recover singular cases and compare displaced totals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ParameterSystemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ParameterSystemsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  for(const [n,step,flag,value] of [[1,"Decrease k","Change the total","No solution."],
    [6,"Decrease k","Set b to three","No solution."],[11,"Decrease k","Reverse the second total","Common line."],
    [16,"Increase k","Increase the last total","One point."],[21,"Decrease k","Add one to the target","No solution."]] as const){
    await visit(n);await touch(220);
    await expect(lab.getByRole("slider").first()).toHaveValue("6");
    const before=await report.innerText();
    await tap("Turn right");
    await expect(report).toHaveText(before);
    await tap(step);await tap(flag);
    await expect(report).toContainText(value);
    // A vertical plane can appear edge-on at 225 degrees. Return to the oblique view.
    await tap("Turn left");
    await expect(report).toContainText(value);
    for(const face of await svg.locator("polygon").all())await expect(face).toBeVisible();
    await expect(svg.locator("polygon").first()).toBeVisible();
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2SystemGeometryDeck,"Question 1 of 6",[
  [1,[6,1,1,2],/One point. P = .1, -1, -1/],[6,[6,1,1,2],/No solution/],
  [11,[6,1,1,2],/Common plane. P = .1, 1, -1/],[16,[6,1,1,2],/One point. P = .0, 1, 1/],[21,[6,1,1,2],/No solution/]
]);

test("9231 FP2 2.2 touch turn planes, separate parallel lines and test the common set",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2SystemGeometryDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2SystemGeometryDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  for(const [n,step,flag,value] of [[1,"Increase level","Tilt plane three","One point. P = (1, -1, 0)"],
    [6,"Decrease parameter","Shift plane three","No solution."],[11,"Increase x","Raise y by one","Common plane. P = (1, 1, -1)"],
    [16,"Decrease offset","Turn plane two","One point. P = (0, 0, 1)"],[21,"Decrease gap","Reverse the y sign","No solution."]] as const){
    await visit(n);await touch(220);
    await expect(lab.getByRole("slider").first()).toHaveValue("6");
    const before=await report.innerText();
    await tap("Turn right");
    await expect(report).toHaveText(before);
    await tap(step);await tap(flag);
    await expect(report).toContainText(value);
    await expect(svg.locator("polygon").first()).toBeVisible();
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2MatrixSystemsDeck,"Question 1 of 6",[
  [1,[3,1,2],/Row 3 gives 11/],[6,[3,1,2],/All three match/],[11,[3,1,2],/First mismatch in row 2/],
  [16,[3,1,2],/Row 3 gives 11/],[21,[6,1,2],/Row 3 gives 13/]
]);

test("9231 FP2 2.1 touch reorder columns, expose a frozen constant and verify inverse solutions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2MatrixSystemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2MatrixSystemsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,value] of [[1,"Order by z, x, y","Row 3 gives 11."],
    [6,"Correct the sign","All three match."],[11,"Freeze the constants","First mismatch in row 2."],
    [16,"Multiply back","Row 3 gives 11."],[21,"Check the prices","Row 3 gives 13."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-matrix-block]")).toHaveCount(3);
    await expect(svg.locator("[data-matrix-focus]").first()).toBeVisible();
    await expect(report).toContainText(value);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2LinkedComplexDeck,"Question 1 of 6",[
  [1,[2,1,2],/Modulus 0.5/],[6,[3,1,2],/Result -0.866 - 0.5i/],[11,[3,1,2],/Result -1.8794/],
  [16,[6,1,2],/Tail 0.125 . 0.125i/],[21,[6,1,2],/Result 3 - 5.1962i/]
]);

test("9231 FP2 5.10 touch follow five linked problems and change the operation on each diagram",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2LinkedComplexDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2LinkedComplexDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,count,answer] of [[1,"Use negative powers",4,"Result -0.433 - 0.25i."],
    [6,"Negate the sine target",3,"Result -0.866 - 0.5i."],[11,"Add the conjugate",7,"Result -1.8794."],
    [16,"Show the remainder",9,"Tail 0.0625 - 0.0625i."],[21,"Weight by the index",8,"Result -8."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-step]")).toHaveCount(count);
    await expect(report).toContainText(answer);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2BinomialSumsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Sum -1 - 8i/],[6,[6,1,2],/No argument/],[11,[6,1,2],/Sum 1. Modulus 1/],
  [16,[6,1,2],/Sum -8i/],[21,[6,1,2],/Sum 24 - 24i/]
]);

test("9231 FP2 5.9 touch change signs, filter the binomial row and stretch index weights",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2BinomialSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2BinomialSumsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,count,answer] of [[1,"Drop the constant",7,"Sum -1 - 8i."],
    [6,"Use fourth power",6,"Sum 16."],[11,"Alternate signs",8,"Sum 1."],
    [16,"Keep odd terms",5,"Sum -8i."],[21,"Apply index weights",7,"Sum 24 - 24i."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-step]")).toHaveCount(count);
    await expect(report).toContainText(answer);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2InfiniteComplexSumsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Partial 1 . i/],[6,[6,1,2],/Partial 0.8125 - 0.4063i/],[11,[6,1,2],/Partial -0.5625 . 0.4375i/],
  [16,[6,1,2],/Limit 0.7353 - 0.4412i/],[21,[6,1,2],/Gap ≈ 0.178/ ]
]);

test("9231 FP2 5.8 touch switch convergence, reflect the limit and compare remainder lengths",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2InfiniteComplexSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2InfiniteComplexSumsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,count,answer] of [[1,"Keep unit length",13,"Partial 0. Modulus 0."],
    [6,"Turn clockwise",11,"Partial 0.8008 - 0.4004i."],[11,"Omit another term",11,"Partial -0.4844 + 0.5156i."],
    [16,"Take negative values",19,"Limit 0.5525 - 0.4972i."],[21,"Shrink more slowly",11,"Gap ≈ 0.0563."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-step]")).toHaveCount(count);
    await expect(report).toContainText(answer);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2FiniteComplexSumsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Sum 0. Modulus 0/],[6,[6,1,2],/No argument/],[11,[6,1,2],/Sum 1 . i/],
  [16,[6,1,2],/Sum 6i/],[21,[6,1,2],/Sum 0.8125 - 0.4063i/]
]);

test("9231 FP2 5.7 touch rotate the first term and test every limiting case of the finite walks",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2FiniteComplexSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2FiniteComplexSumsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,count,answer] of [[1,"Begin at index one",9,"Sum 1.7321i."],
    [6,"Double the angle step",13,"No argument."],[11,"Begin at zero",9,"Sum 0."],
    [16,"Set the ratio to one",10,"Sum 9i."],[21,"Reverse rotation",9,"Sum 0.7969 - 0.3984i."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-step]")).toHaveCount(count);
    await expect(report).toContainText(answer);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2UnityRootsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Result -i. Modulus 1/],[6,[6,1,2],/Result -1. Modulus 1/],[11,[6,1,2],/Sum 6. Modulus 6/],
  [16,[3,1,2],/Arg . π = -0.75/],[21,[4,1,2],/Sum -1.618./]
]);

test("9231 FP2 5.6 touch complete the orbit, close the vector sum and reflect a vertex",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2UnityRootsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2UnityRootsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,count,answer] of [[1,"Use eight roots",9,"Result 1."],
    [6,"Jump three vertices",13,"Result 1."],[11,"Use six vectors",7,"Sum 0. Modulus 0. No argument."],
    [16,"Use an octagon",2,"Arg / π = -0.75."],[21,"Use tenth roots",3,"Sum -1.618."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-step]")).toHaveCount(count);
    await expect(report).toContainText(answer);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HarmonicPowersDeck,"Question 1 of 6",[
  [1,[6,1,2],/Power 1. Sum 1/],[6,[6,1,2],/Power 0. Sum 0/],[11,[6,1,2],/Power 1. Sum 1/],
  [16,[6,1,2],/Power 0. Sum 0/],[21,[6,1,2],/Power 1. Sum 1/]
]);

test("9231 FP2 5.5 touch close each harmonic gap and check both ends of the graph",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HarmonicPowersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HarmonicPowersDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,power] of [[1,-1],[6,0],[11,1],[16,0],[21,-1]]){
    await visit(n);await touch(50);
    await expect(svg.locator("[data-slice]")).toHaveAttribute("data-slice","-6");
    await tap("Add highest frequency");await touch(390);
    await expect(svg.locator("[data-slice]")).toHaveAttribute("data-slice","6");
    await expect(report).toContainText("Power "+power+". Sum "+power+". Gap 0.");
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2PolynomialAnglesDeck,"Question 1 of 6",[
  [1,[3,1,2],/Root -0.9397/],[6,[4,1,2],/Root 0.9511/],[11,[3,1,2],/Root 1. Polynomial/],
  [16,[4,1,2],/Root 1.0824/],[21,[2,1,2],/Root 0.1056/]
]);

test("9231 FP2 5.4 touch follow a root across substitutions and count the crossings",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2PolynomialAnglesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2PolynomialAnglesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,count,value] of [[1,"Change the sign",3,"-0.9397"],[6,"Use sine",4,"0.9511"],
    [11,"Target minus one",3,"1"],[16,"Use cosecant",4,"1.0824"],[21,"Use cotangent squared",2,"0.1056"]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-feature]")).toHaveCount(count);
    await expect(report).toContainText("Root "+value+". Polynomial value 0.");
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2MultipleAnglesDeck,"Question 1 of 6",[
  [1,[6,1,2],/Real part 0. Imaginary part -1/],[6,[6,1,2],/Real part 0. Imaginary part 1/],
  [11,[6,1,2],/Imaginary part 1/],[16,[6,1,2],/Real part 1. Imaginary part 0/],[21,[6,1,2],/Cotangent at input 0. At output 0/]
]);

test("9231 FP2 5.3 touch switch the angle and the projected component, then check a missing tangent",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2MultipleAnglesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2MultipleAnglesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use angle π/4");await touch(390);await expect(report).toContainText("Real part 0.7071");
  for(const n of [6,11]){
    await visit(n);await tap("Use the fifth power");await expect(svg.locator("[data-step]")).toHaveCount(2);
  }
  await visit(16);await expect(report).toContainText("Imaginary part 0.866");
  await tap("Reflect in the imaginary axis");await expect(report).toContainText("Imaginary part -0.866");
  await visit(21);await touch(50);await tap("Use cotangent");await expect(report).toContainText("No ratio");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ComplexRootsDeck,"Question 1 of 3",[
  [1,[5,1,2],/Arg . π = -0.3333/],[6,[6,1,2],/Result i. Modulus 1/],
  [11,[4,1,2],/Arg . π = -0.6/],[16,[2,1,2],/Modulus 0.5/],[21,[4,1,2],/Result i. Modulus 1/]
]);

test("9231 FP2 5.2 touch visit every root, invert a triangle and switch principal branches",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ComplexRootsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ComplexRootsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,count,answer] of [[1,"Start at minus one",4,"Arg / π = -0.3333."],
    [6,"Select the next root",10,"Arg / π = 0.3333."],[11,"Square each root",6,"Arg / π = -0.6."],
    [16,"Take reciprocals",4,"Modulus 0.5."],[21,"Cube before taking the root",2,"Result i."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-step]")).toHaveCount(count);
    await expect(report).toContainText(answer);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2DeMoivreDeck,"Question 1 of 6",[
  [1,[4,1,2],/Result -3. Modulus 3. Arg . π = 1/],[6,[6,1,2],/Modulus 1.3333/],
  [11,[6,1,2],/Arg . π = -0.25/],[16,[3,1,2],/Result -1. Modulus 1/],[21,[6,1,2],/Result -1. Modulus 1/]
]);

test("9231 FP2 5.1 touch turn points and compare integer powers",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2DeMoivreDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2DeMoivreDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,answer] of [[1,"Take the conjugate","Result -3."],[6,"Divide instead","Modulus 1.3333."],
    [11,"Change to quarter pi","Arg / π = 0.25."],[16,"Use unit modulus","Modulus 1."],[21,"Invert the ratio","Result 1."]] as const){
    await visit(n);await touch(50);await tap(flag);await touch(390);
    await expect(svg.locator("[data-input]")).toHaveCount(1);
    await expect(svg.locator("[data-output]")).toHaveCount(1);
    await expect(report).toContainText(answer);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2MixedIntegrationDeck,"Question 1 of 6",[
  [1,[6,1,2],/Integral 1.4436/],[6,[6,1,2],/Target I[(]6[)] = 0.0765/],
  [11,[6,1,2],/Length 5.3333/],[16,[6,5,1,2],/Curved area.*83.4617/],[21,[6,1,2],/Lower sum 0.2208/]
]);

test("9231 FP2 4.12 touch connect a substitution, a recurrence, an arc, its shell and bounds",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2MixedIntegrationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2MixedIntegrationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use the new variable");await expect(report).toContainText("Change per unit b 1.");
  await visit(6);await tap("Show the preceding power");await expect(report).toContainText("Plotted index 2.");
  await visit(11);await tap("Include the left arc");await touch(390);await expect(svg.locator("[data-node]")).toHaveCount(11);
  await expect(report).toContainText("Length 5.3333");
  await visit(16);await tap("Include the left wall");await tap("Turn right");await tap("Next band");
  await expect(report).toContainText("83.4617");
  await visit(21);await tap("Sample right endpoints");await touch(390);
  await expect(svg.locator("[data-strip]")).toHaveCount(12);
  await expect(report).toContainText("Lower sum");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2LimitsOfSumsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Upper sum 0.4213/],[6,[6,1,2],/Lower sum 0.6532/],
  [11,[6,1,2],/Upper sum 10.037/],[16,[6,1,2],/Lower sum 0.9551/],[21,[6,1,2],/Lower sum 0.0736/]
]);

test("9231 FP2 4.11 touch compare shrinking widths and growing intervals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2LimitsOfSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2LimitsOfSumsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,result] of [[1,"Upper"],[6,"Lower"],[11,"Upper"],[16,"Lower"],[21,"Lower"]] as const){
    await visit(n);await touch(50);await expect(svg.locator("[data-strip]")).toHaveCount(1);
    await tap("Sample right endpoints");await touch(390);
    await expect(svg.locator("[data-strip]")).toHaveCount(12);
    await expect(svg.locator("[data-sample]")).toHaveCount(12);
    await expect(report).toContainText(result+" sum");
    await tap("Decrease strips");await expect(svg.locator("[data-strip]")).toHaveCount(11);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2RectangleBoundsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Upper sum 8.6667/],[6,[6,1,2],/Lower sum 0.6532/],
  [11,[6,1,2],/Upper sum 91/],[16,[6,1,2],/Lower sum 1.5929/],[21,[6,1,2],/Lower sum 0.7285/]
]);

test("9231 FP2 4.10 touch refine rectangles and reverse the sampled endpoint",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2RectangleBoundsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2RectangleBoundsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,result] of [[1,"Upper"],[6,"Lower"],[11,"Upper"],[16,"Lower"],[21,"Lower"]] as const){
    await visit(n);await touch(50);await expect(svg.locator("[data-strip]")).toHaveCount(1);
    await tap("Sample right endpoints");await touch(390);
    await expect(svg.locator("[data-strip]")).toHaveCount(12);
    await expect(svg.locator("[data-sample]")).toHaveCount(12);
    await expect(report).toContainText(result+" sum");
    await tap("Decrease strips");await expect(svg.locator("[data-strip]")).toHaveCount(11);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2SurfacesOfRevolutionDeck,"Question 1 of 6",[
  [1,[6,2,1,2],/Curved area 45π\/4/],[6,[6,3,1,2],/Curved area 52π\/3/],
  [11,[6,5,1,2],/Curved area 32π/],[16,[6,6,1,2],/Curved area 64π\/3/],[21,[6,4,1,2],/Curved area 12π²/]
]);

test("9231 FP2 4.9 touch rotate surfaces and move a generating band",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2SurfacesOfRevolutionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2SurfacesOfRevolutionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,area] of [[1,"Remove the tip","45π/4"],[6,"Widen the rim","52π/3"],
    [11,"Add the left half","32π"],[16,"Use the whole arch","64π/3"],[21,"Include the inner wall","12π²"]] as const){
    await visit(n);await touch(50);
    const profile=svg.locator("[data-profile]"),band=svg.locator("[data-band]");
    const initial=await profile.getAttribute("points"),before=await report.textContent();
    await tap("Turn right");await expect(profile).not.toHaveAttribute("points",initial!);
    const at=await band.getAttribute("points");
    await tap("Next band");await expect(band).not.toHaveAttribute("points",at!);
    await expect(report).toHaveText(before!);
    await tap(flag);await touch(390);await expect(report).toContainText("Curved area "+area);
    await expect(svg.locator("[data-radius]")).toHaveCount(1);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ParametricPolarArcLengthDeck,"Question 1 of 6",[
  [1,[6,1,2],/Length 6.2832. Shortfall 0.0353/],[6,[6,1,2],/Length 8. Shortfall 0.0855/],
  [11,[6,1,2],/Length 24. Shortfall 4.5644/],[16,[6,1,2],/Length 5.3365/],[21,[6,1,2],/Length 16. Shortfall 1.4974/]
]);

test("9231 FP2 4.8 touch compare arc lengths with changed clocks, tracing intervals and radii",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ParametricPolarArcLengthDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ParametricPolarArcLengthDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,length] of [[1,"Start slowly","6.2832"],[6,"Complete the arch","8"],
    [11,"Trace four quadrants","24"],[16,"Spiral outwards","5.3365"],[21,"Include the lower half","16"]] as const){
    await visit(n);await touch(50);await expect(svg.locator("[data-node]")).toHaveCount(2);
    await tap(flag);await touch(390);await expect(svg.locator("[data-node]")).toHaveCount(9);
    await expect(report).toContainText("Length "+length+".");
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2CartesianArcLengthDeck,"Question 1 of 6",[
  [1,[6,1,2],/Length 10. Shortfall 0/],[6,[6,1,2],/Length 4.6667. Shortfall 0.0067/],
  [11,[6,1,2],/Length 4.7008/],[16,[6,1,2],/Length 4.5912/],[21,[6,1,2],/Length 6.7845/]
]);

test("9231 FP2 4.7 touch refine the chord path and reflect or rescale each Cartesian graph",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2CartesianArcLengthDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2CartesianArcLengthDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,flag,length] of [[1,"Reverse the slope","10"],[6,"Interchange the axes","4.6667"],
    [11,"Stretch the curve","4.7008"],[16,"Halve the height","4.5912"],[21,"Reflect the arc","6.7845"]] as const){
    await visit(n);await touch(50);await expect(svg.locator("[data-node]")).toHaveCount(2);
    await tap(flag);await touch(390);await expect(svg.locator("[data-node]")).toHaveCount(9);
    await expect(report).toContainText("Length "+length+".");
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2FurtherReductionsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Target I[(]6[)] = 1.8667. Plotted index 4/],
  [6,[6,1,2],/Target I[(]6[)] = 11.1462. Plotted index 5/],
  [11,[6,1,2],/Target I[(]6[)] = 0.6441. Plotted index 4/],
  [16,[6,1,2],/Target I[(]6[)] = 0.3532. Plotted index 5/],
  [21,[6,1,2],/Target I[(]6[)] = 0.341. Plotted index 5/]
]);

test("9231 FP2 4.6 touch switch between first and second predecessors under five reduction rules",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2FurtherReductionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2FurtherReductionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,base,prior] of [[1,0,6],[6,0,5],[11,0,4],[16,0,5],[21,0,6]]){
    await visit(n);await touch(390);
    const value=(await report.innerText()).split(". Plotted")[0];
    await tap("Plot the earlier index");
    await expect(report).toContainText(value+". Plotted index "+prior+".");
    await expect(lab.locator("tbody tr").first().locator("th")).toHaveText(String(base));
    await expect(svg.locator("[data-integrand]")).toHaveCount(1);
    await touch(50);await expect(report).toContainText("Plotted index 0.");
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2TrigReductionsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Target I[(]6[)] = 0.4909. Plotted index 4/],
  [6,[6,1,2],/Target I[(]6[)] = 0.4896. Plotted index 4/],
  [11,[6,1,2],/Target I[(]6[)] = 0.0813. Plotted index 4/],
  [16,[6,1,2],/Target I[(]6[)] = 0.0159. Plotted index 4/],
  [21,[6,1,2],/Target I[(]6[)] = 1.1962. Plotted index 4/]
]);

test("9231 FP2 4.5 touch trace odd and even starts under five power reductions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2TrigReductionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2TrigReductionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,base,prior] of [[1,1,7],[6,0,6],[11,1,7],[16,1,5],[21,1,5]]){
    await visit(n);await touch(390);
    const value=(await report.innerText()).split(". Plotted")[0];
    await tap("Plot the earlier index");
    await expect(report).toContainText(value+". Plotted index "+prior+".");
    await expect(lab.locator("tbody tr").first().locator("th")).toHaveText(String(base));
    await expect(svg.locator("[data-integrand]")).toHaveCount(1);
    await touch(50);await expect(report).toContainText("Plotted index 0.");
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ReductionFormulaeDeck,"Question 1 of 6",[
  [1,[6,1,2],/Target I[(]6[)] = 0.3447. Plotted index 5/],
  [6,[4,1,2],/Target I[(]4[)] = 34.6479. Plotted index 3/],
  [11,[6,1,2],/Target I[(]6[)] = 0.1268. Plotted index 5/],
  [16,[6,1,2],/Target I[(]6[)] = 0.3447. Plotted index 5/],
  [21,[6,1,2],/Target I[(]6[)] = 0.0813. Plotted index 4/]
]);

test("9231 FP2 4.4 touch follow base cases and compare the predecessor without losing the target",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ReductionFormulaeDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ReductionFormulaeDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const [n,base,prior] of [[1,0,5],[6,0,3],[11,0,5],[16,0,5],[21,0,6]]){
    await visit(n);await touch(390);
    const value=(await report.innerText()).split(". Plotted")[0];
    await tap("Plot the earlier index");
    await expect(report).toContainText(value+". Plotted index "+prior+".");
    await expect(lab.locator("tbody tr").first().locator("th")).toHaveText(String(base));
    await expect(svg.locator("[data-integrand]")).toHaveCount(1);
    await touch(50);await expect(report).toContainText("Plotted index 0.");
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2IntegratingInversesDeck,"Question 1 of 6",[
  [1,[4,1,2],/Integral 0.9148/],[6,[5,1,2],/Integral 1.5093/],[11,[4,1,2],/Integral 0.3681/],
  [16,[6,1,2],/Integral 1.8937/],[21,[6,1,2],/Integral 0.6046/]
]);

test("9231 FP2 4.3 touch compare inverse areas and convert the half-angle bounds",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2IntegratingInversesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2IntegratingInversesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use inverse cosine");await touch(390);await expect(report).toContainText("Integral 0.9148.");
  await visit(6);await tap("Use inverse hyperbolic cosine");await touch(390);await expect(report).toContainText("Integral 1.5093.");
  await visit(11);await tap("Use inverse hyperbolic tangent");await touch(390);await expect(report).toContainText("Integral 0.3681.");
  await visit(16);await tap("Replace sine by cosine");await touch(390);await expect(report).toContainText("Integral 1.8937.");
  await visit(21);await touch(390);await expect(report).toContainText("Integral 0.6046.");
  await tap("Show the transformed integral");await expect(report).toContainText("Integral 0.6046. Change per unit b 0.5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2RadicalSubstitutionsDeck,"Question 1 of 6",[
  [1,[5,1,2],/Integral 1.25/],[6,[5,1,2],/Integral 1.25/],[11,[6,1,2],/Integral 1.25/],
  [16,[5,1,2],/Integral 0.625/],[21,[5,1,2],/Integral 3.0985/]
]);

test("9231 FP2 4.2 touch transform the axis and both endpoints while preserving each integral",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2RadicalSubstitutionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2RadicalSubstitutionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  for(const n of [1,6,11,16,21]){
    await visit(n);await touch(390);
    const area=(await report.innerText()).split(". Change")[0];
    await tap("Show the transformed integral");
    await expect(report).toContainText(area+". Change");
    await expect(svg.getByText("u",{exact:true})).toHaveCount(1);
    await expect(lab.locator("table")).toContainText("Transformed g");
    await expect(svg.locator("[data-limit]")).toHaveCount(2);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicIntegrationDeck,"Question 1 of 6",[
  [1,[6,1,2],/Integral 5.0089/],[6,[4,1,2],/Integral 2.3504/],[11,[6,1,2],/Integral 2.9782/],
  [16,[6,1,2],/Integral 2.1317/],[21,[6,1,2],/Integral 3.2545/]
]);

test("9231 FP2 4.1 touch drag limits and compare signed and reciprocal integrals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicIntegrationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicIntegrationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Double the inner rate");await touch(390);await expect(report).toContainText("Integral 5.0089.");
  await visit(6);await expect(svg.locator("[data-integral=negative]")).toHaveCount(1);
  await expect(report).toContainText("Integral 0.");await touch(50);await expect(report).toContainText("Integral -");
  await visit(11);await tap("Use cosech squared");await touch(390);await expect(report).toContainText("Integral 2.9782.");
  await visit(16);await tap("Use hyperbolic cotangent");await touch(390);await expect(report).toContainText("Integral 2.1317.");
  await visit(21);await touch(390);await expect(report).toContainText("Integral 1.7545.");
  await tap("Use cosh squared");await expect(report).toContainText("Integral 3.2545.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2DifferentiationMixedDeck,"Question 1 of 6",[
  [1,[5,1,2],/Second 1.4929/],[6,[2,1,2],/Vertical/],[11,[2,1,2],/First 3. Second 4/],
  [16,[4,1,2],/Second 12.3457/],[21,[4,1,2],/Second 14.7781/]
]);

test("9231 FP2 3.9 touch follow linked local terms in five differentiation problems",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2DifferentiationMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2DifferentiationMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Choose the lower root");await expect(report).toContainText("Second 0.336.");
  await visit(6);await expect(report).toContainText("Vertical.");
  await tap("Exchange x and y");await expect(report).toContainText("Stationary.");
  await visit(11);await tap("Double the argument of cosh");await expect(report).toContainText("First 3. Second 4.");
  await visit(16);await touch(220);await expect(report).toContainText("First 1. Second 0.");
  await visit(21);await tap("Use hyperbolic cosine");await expect(report).toContainText("First 1. Second 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ImplicitSeriesDeck,"Question 1 of 6",[
  [1,[4,1,2],/Estimate 0.8/],[6,[4,1,2],/Estimate 0.7083/],[11,[4,1,2],/Estimate 0.7392/],
  [16,[4,1,2],/Estimate -2.336/],[21,[5,1,2],/Estimate 0.667/]
]);

test("9231 FP2 3.8 touch inspect branch choices and a less accurate fifth-degree estimate",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ImplicitSeriesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ImplicitSeriesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use hyperbolic tangent");await touch(390);await expect(report).toContainText("Estimate 0.8.");
  await visit(6);await tap("Use hyperbolic secant");await touch(390);await expect(report).toContainText("Estimate 0.7083.");
  await visit(11);await tap("Use inverse hyperbolic sine");await touch(50);await expect(report).toContainText("Estimate -0.7392.");
  await visit(16);await touch(220);await tap("Use the lower branch");await expect(report).toContainText("Estimate -2.");
  await visit(21);await touch(390);await expect(report).toContainText("Absolute error 0.1191.");
  await tap("Include power five");await expect(report).toContainText("Absolute error 0.167.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2StandardExpansionsDeck,"Question 1 of 6",[
  [1,[4,1,2],/Estimate 0.5483/],[6,[5,1,2],/Estimate 3.3618/],[11,[4,1,2],/Estimate 1.4667/],
  [16,[4,1,2],/Estimate 0.5625/],[21,[4,1,2],/Estimate 0.2946/]
]);

test("9231 FP2 3.7 touch check substituted arguments, missing powers and accumulation",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2StandardExpansionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2StandardExpansionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Keep power four");await touch(390);await expect(report).toContainText("Estimate 0.5483.");
  await visit(6);await expect(report).toContainText("Through power 4. Terms 3.");
  await tap("Keep power five");await expect(report).toContainText("Through power 5. Terms 4.");
  await visit(11);await tap("Keep power five");await touch(50);await expect(report).toContainText("Estimate -1.4667.");
  await visit(16);await touch(220);await expect(report).toContainText("Estimate 1.");
  await visit(21);await tap("Keep power six");await touch(50);await expect(report).toContainText("Estimate 0.2946.");
  await touch(390);await expect(report).toContainText("Estimate 0.2946.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2MaclaurinDerivationDeck,"Question 1 of 6",[
  [1,[3,1,2],/Estimate 4.1875/],[6,[6,1,2],/Estimate 2.3359/],[11,[6,1,2],/Estimate 1.0008/],
  [16,[4,1,2],/Estimate 5.375/],[21,[4,1,2],/Estimate 0.6507/]
]);

test("9231 FP2 3.6 touch compare order, nonzero term count and errors on both sides of zero",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2MaclaurinDerivationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2MaclaurinDerivationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Include the cubic");await touch(390);await expect(report).toContainText("Estimate 4.1875.");
  await expect(svg.locator("[data-curve=comparison]").first()).toBeVisible();
  await visit(6);await expect(report).toContainText("Through power 3. Terms 2.");
  await tap("Include the fourth power");await expect(report).toContainText("Through power 4. Terms 3.");
  await visit(11);await tap("Include the fifth power");await touch(50);await expect(report).toContainText("Estimate -1.0008.");
  await visit(16);await touch(220);await expect(report).toContainText("Absolute error 0.");
  await visit(21);await tap("Include the cubic");await touch(390);await expect(report).toContainText("Absolute error 0.0629.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2InverseDerivativesDeck,"Question 1 of 6",[
  [1,[4,1,2],/Slope Vertical. Input 1/],[6,[4,1,2],/Slope 0.2/],[11,[3,1,2],/Slope 1.6162/],
  [16,[4,1,2],/Slope 5.5556/],[21,[4,1,2],/Slope 1.4436/]
]);

test("9231 FP2 3.5 touch identify endpoints and reciprocal slopes on principal branches",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2InverseDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2InverseDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use inverse cosine");await expect(report).toContainText("Slope -1.");
  await touch(390);await expect(report).toContainText("Slope Vertical.");
  await visit(6);await touch(390);await expect(report).toContainText("Slope 0.4472.");
  await visit(11);await tap("Halve the horizontal scale");await expect(report).toContainText("Slope Vertical. Input 0.5.");
  await visit(16);await tap("Double the inner rate");await expect(report).toContainText("Slope 2.");
  await visit(21);await tap("Subtract the radical");await touch(50);await expect(report).toContainText("Slope -1.4436.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicDerivativesDeck,"Question 1 of 6",[
  [1,[4,1,2],/Slope 2.4/],[6,[4,1,2],/Slope -0.355/],[11,[3,1,2],/Slope -0.3807/],
  [16,[4,1,2],/Slope 0.1413/],[21,[2,1,2],/Slope 2.3094/]
]);

test("9231 FP2 3.4 touch compare six derivative signs and move a minimum across zero",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use hyperbolic cosine");await expect(report).toContainText("Stationary.");
  await visit(6);await tap("Switch to sech");await touch(390);await expect(report).toContainText("Falling.");
  await visit(11);await tap("Switch to cosech");await touch(50);await expect(report).toContainText("Falling. Value -");
  await visit(16);await expect(report).toContainText("Slope 2.");
  await tap("Double the argument");await expect(report).toContainText("Slope 1.");
  await visit(21);await expect(report).toContainText("Stationary. Value 1.7321.");
  await tap("Add instead of subtract");await touch(50);await expect(report).toContainText("Stationary.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ParametricDerivativesDeck,"Question 1 of 6",[
  [1,[2,1,2],/Second 0.5/],[6,[3,1,2],/First 2.5833/],[11,[6,1,2],/Vertical/],
  [16,[6,1,2],/Second 2.6667/],[21,[2,1,2],/First 1. Second 0/]
]);

test("9231 FP2 3.3 touch distinguish a vertical tangent from a stopped parameter",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ParametricDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ParametricDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Double the horizontal rate");await expect(report).toContainText("First 1. Second 0.5");
  await visit(6);await expect(report).toContainText("Vertical.");
  await touch(333);await expect(report).toContainText("Minimum.");
  await visit(11);await touch(135);await expect(report).toContainText("Maximum.");
  await visit(16);await tap("Replace the sum by a difference");await expect(report).toContainText("First 2. Second 0.");
  await visit(21);await expect(report).toContainText("Use elimination. First 0. Second 2.");
  await tap("Use the straight path");await expect(report).toContainText("First 1. Second 0.");
  await expect(svg.locator("[data-tangent]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ImplicitSecondDeck,"Question 1 of 6",[
  [1,[4,1,2],/First -0.5. Second 0.0625/],[6,[2,1,2],/Second 0.805/],[11,[3,1,2],/Second -0.064/],
  [16,[3,1,2],/Second -0.0853/],[21,[3,1,2],/Second 0.0934/]
]);

test("9231 FP2 3.2 touch compare local quadratics and test both sides of a flat stationary point",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ImplicitSecondDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ImplicitSecondDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(svg.locator("[data-local-parabola]")).toHaveCount(1);
  await tap("Use the negative branch");await expect(report).toContainText("Second 0.5.");
  await visit(6);await tap("Take the lower semicircle");await expect(report).toContainText("Minimum.");
  await visit(11);await tap("Switch the quadratic root");await expect(report).toContainText("Second -0.125.");
  await visit(16);await tap("Move to the lower branch");await expect(report).toContainText("Maximum.");
  await visit(21);await touch(220);await expect(report).toContainText("Test inconclusive.");
  await tap("Use a fourth power");await expect(report).toContainText("Test inconclusive.");
  await touch(50);await expect(report).toContainText("Sloping. First -");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2ImplicitProductsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Tangent: 0\./],[6,[4,1,2],/Tangent: -0.25/],[11,[6,1,2],/Tangent: Vertical/],
  [16,[2,1,2],/Tangent: 0.582/],[21,[2,1,2],/Tangent: 0.5. Normal: -2/]
]);

test("9231 FP2 3.1 touch test both tilted arcs, product slopes and a vertical tangent",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2ImplicitProductsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2ImplicitProductsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(220);await expect(report).toContainText("Tangent: Vertical.");
  await visit(6);await expect(svg.locator("[data-locus]")).toHaveCount(2);await touch(390);await expect(report).toContainText("Tangent: -0.25.");
  await visit(11);await expect(report).toContainText("Tangent: -1.");await tap("Move to the other arc");await expect(report).toContainText("Tangent: 0.");
  await visit(16);await tap("Subtract y instead");await expect(report).toContainText("Tangent: Vertical.");
  await visit(21);await tap("Show the normal");await touch(220);await expect(svg.locator("[data-normal]")).toHaveCount(1);
  await expect(report).toContainText("Tangent: Vertical. Normal: 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicMixedDeck,"Question 1 of 6",[
  [1,[3,1,2],/Combined argument 2\/5. Value 0.4236/],[6,[4,1,2],/Match. Returned 1/],[11,[4,1,2],/Centre height 2. Roots: 2/],
  [16,[3,1,2],/Intersections: 0. Offset 3/],[21,[3,1,2],/Mismatch. Result 24\/25/]
]);

test("9231 FP2 1.8 touch change a branch and compare a folded level with true intersections",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),dots=svg.locator("[data-feature]");
  await visit(1);await touch(220);await expect(report).toContainText("Combined argument 1/2.");
  await visit(6);await expect(report).toContainText("Wrong sign.");await tap("Correct the proposed identity");await expect(report).toContainText("Match.");
  await visit(11);await touch(186);await expect(dots).toHaveCount(3);await tap("Raise the centre level");await expect(dots).toHaveCount(4);
  await visit(16);await tap("Exchange the coefficients");await touch(50);await expect(dots).toHaveCount(2);
  await touch(390);await expect(dots).toHaveCount(0);
  await visit(21);await tap("Compare with twice the input");await expect(report).toContainText("Mismatch.");
  await touch(220);await expect(report).toContainText("Match. Result 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicLogarithmsDeck,"Question 1 of 6",[
  [1,[4,1,2],/Use 4.2361. Log 1.4436/],[6,[6,1,2],/Use 5.8284. Log 1.7627/],[11,[4,1,2],/Ratio Excluded. Display: Excluded/],
  [16,[4,1,2],/Reciprocal 0.5. Inverse 0.5493/],[21,[2,1,2],/Solution x = 2.125/]
]);

test("9231 FP2 1.7 touch restrict exponentials and separate positive roots from principal logarithms",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicLogarithmsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicLogarithmsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),dots=svg.locator("[data-feature]");
  await visit(1);await touch(50);await expect(dots).toHaveCount(2);await tap("Show only positive roots");await expect(dots).toHaveCount(1);
  await visit(6);await touch(50);await expect(report).toContainText("Marked roots: 1. Use 1. Log 0.");
  await visit(11);await touch(50);await expect(report).toContainText("Ratio Excluded.");await tap("Plot the half logarithm");
  await expect(svg.locator("[data-pole]")).toHaveCount(2);
  await visit(16);await tap("Use inverse coth");await expect(report).toContainText("Inverse Excluded.");
  await visit(21);await tap("Require a principal cosh value");await touch(50);await expect(dots).toHaveCount(0);
  await expect(report).toContainText("No solution on the principal branch.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicInverseDeck,"Question 1 of 6",[
  [1,[4,1,2],/Inverse point \(3.6269, 1\)/],[6,[4,1,2],/Inverse point \(0.2658, 2\)/],
  [11,[6,1,2],/Inverse point \(0.9051, 3\)/],[16,[5,1,2],/Inverse point \(1.0136, 2.5\)/],[21,[3,1,2],/Input 3 returns 3/]
]);

test("9231 FP2 1.6 touch reflect a point, restrict a branch and check the lost sign",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicInverseDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicInverseDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(50);await expect(report).toContainText("Inverse point (-1.1752, -1)");
  const dot=svg.locator("[data-reflected-point]");
  await expect(dot).toHaveAttribute("cy","202");
  await visit(6);await expect(dot).toHaveAttribute("cx","244");await expect(dot).toHaveAttribute("cy","178");
  await tap("Use the reciprocal sech");await expect(report).toContainText("Inverse point (1, 0)");
  await visit(11);await expect(svg.locator("[data-boundary]")).toHaveCount(2);
  await visit(16);await touch(220);await expect(dot).toHaveCount(0);await expect(svg.locator("[data-inverse]")).toHaveCount(2);
  await tap("Reflect coth instead");await touch(390);await expect(dot).toHaveCount(1);
  await visit(21);await expect(report).toContainText("Input -3 returns 3.");await tap("Use sinh instead");await expect(report).toContainText("Input -3 returns -3.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicEquationsDeck,"Question 1 of 6",[
  [1,[3,1,2],/Allowed x: 2, 3. Solutions: 2/],[6,[6,1,2],/Discriminant 20. Solutions: 2/],[11,[4,1,2],/Fixed root 1. Solutions: 3/],
  [16,[3,1,2],/Allowed: 0. Solutions: 1/],[21,[3,1,2],/cosech at level 3\/2. Solutions: 1/]
]);

test("9231 FP2 1.5 touch filter polynomial roots, tangencies, repeated factors and reciprocal zeroes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),dots=svg.locator("[data-feature]");
  await visit(1);await expect(dots).toHaveCount(1);await tap("Show the whole polynomial");await expect(dots).toHaveCount(2);
  await expect(report).toContainText("Solutions: 1.");
  await visit(6);await tap("Increase the reciprocal weight");await touch(220);await expect(report).toContainText("Discriminant 0. Solutions: 1.");
  await visit(11);await touch(390);await expect(dots).toHaveCount(2);await tap("Set the other root to one");await expect(dots).toHaveCount(3);
  await visit(16);await expect(svg.locator("[data-hole]")).toHaveCount(2);await touch(220);await expect(dots).toHaveCount(2);
  await visit(21);await tap("Replace sech by cosech");await touch(186);await expect(dots).toHaveCount(0);
  await expect(report).toContainText("cosech at level 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicAdditionDeck,"Question 1 of 6",[
  [1,[2,1,2],/sinh of the difference = 5\/12/],[6,[2,1,2],/cosh of the difference = 13\/12/],[11,[3,1,2],/Result 5\/9/],
  [16,[4,1,2],/cosh at 2 gives 3.7622/],[21,[3,1,2],/cosh at 2.25 gives 4.7966/]
]);

test("9231 FP2 1.4 touch swap sum for difference and rebuild a cubic at a negative argument",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicAdditionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicAdditionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(135);await expect(report).toContainText("sinh of the sum = 0.");
  await visit(6);await tap("Subtract instead of adding");await touch(305);await expect(report).toContainText("cosh of the difference = 1.");
  await visit(11);await tap("Use the difference quotient");await expect(report).toContainText("Result 1/5.");
  await expect(svg.locator("[data-hole]")).toHaveCount(2);
  await visit(16);await tap("Use cosh of twice the argument");await touch(220);await expect(report).toContainText("Rebuilt 1.");
  await visit(21);await touch(50);await expect(report).toContainText("sinh at -2.25 gives -4.6912.");
  await tap("Use the cosh cubic");await expect(report).toContainText("Rebuilt 4.7966.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicIdentitiesDeck,"Question 1 of 6",[
  [1,[4,1,2],/Sum at 1 gives 3.7622/],[6,[5,1,2],/sech² = 0.2804/],[11,[4,1,2],/First term at 1: 1.7241/],
  [16,[4,1,2],/cosh t = 13\/5. sinh t = -12\/5/],[21,[3,1,2],/Mismatch at 0.75. Target 2.3524/]
]);

test("9231 FP2 1.3 touch check the missing point, choose the lower sign and disprove the circular formula",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicIdentitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicIdentitiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Test the sum instead");await touch(220);await expect(report).toContainText("Sum at 0 gives 1.");
  await visit(6);await tap("Exchange the two squares");await touch(220);await expect(report).toContainText("sech² = 1.");
  await visit(11);await touch(220);await expect(report).toContainText("Excluded");
  await tap("Show coth squared");await expect(svg.locator("[data-hole]")).toHaveCount(1);
  await expect(report).toContainText("Difference at 0: Excluded");
  await visit(16);await tap("Take a negative parameter");await expect(report).toContainText("sinh t = 4/3.");
  await visit(21);await tap("Use the circular sign unchanged");await touch(220);await expect(report).toContainText("Match at 0.");
  await touch(390);await expect(report).toContainText("Mismatch at 0.75.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicGraphsDeck,"Question 1 of 6",[
  [1,[4,1,2],/cosh at 2 gives 3.7622/],[6,[6,1,2],/sech at 3 gives 0.0993/],[11,[2,1,2],/Pole at x = 2.*−1 and 1/],
  [16,[2,1,2],/Maximum at \(2, 1\)/],[21,[3,1,2],/Level 3. Intersections: 2/]
]);

test("9231 FP2 1.2 touch move the pole and distinguish a limiting level from a single contact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(50);await expect(report).toContainText("sinh at -2 gives -3.6269");
  await visit(6);await tap("Change tanh to sech");await touch(220);await expect(report).toContainText("sech at 0 gives 1.");
  await visit(11);await touch(50);await expect(svg.locator("[data-pole]")).toHaveAttribute("data-pole","-2");
  await visit(16);await tap("Reflect cosh and lift it");await touch(220);await expect(report).toContainText("Maximum at (0, 1).");
  await visit(21);await expect(svg.locator("[data-feature]")).toHaveCount(0);
  await tap("Switch to a shifted cosh");await expect(svg.locator("[data-feature]")).toHaveCount(1);
  await touch(390);await expect(svg.locator("[data-feature]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp2HyperbolicDefinitionsDeck,"Question 1 of 6",[
  [1,[4,1,2],/cosh x: 13\/5/],[6,[4,1,2],/sech x: 5\/13/],[11,[4,1,2],/coth x: 13\/12/],
  [16,[4,1,2],/Result 1\/5/],[21,[2,1,2],/Result 1\/9/]
]);

test("9231 FP2 1.1 touch cross the excluded input and recover exact exponentials",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp2HyperbolicDefinitionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp2HyperbolicDefinitionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(220);await expect(report).toContainText("sinh x: 0.");
  await tap("Use the half sum");await expect(report).toContainText("cosh x: 1.");
  await visit(6);await touch(50);await expect(report).toContainText("tanh x: -12/13");
  await visit(11);await touch(220);await expect(report).toContainText("Excluded");
  await expect(svg.locator("[data-pole]")).toHaveCount(1);
  await tap("Replace cosech by coth");await touch(390);await expect(report).toContainText("coth x: 13/12");
  await visit(16);await tap("Subtract instead");await expect(report).toContainText("Result 1/4.");
  await visit(21);await tap("Invert the quotient");await touch(50);await expect(report).toContainText("Result 9.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1MixedMatricesDeck,"Mixed examination problems · 1",[
  [1,[3,1,2],/Entry 2, 2 gives 3. det\(AB\) = 9/],[6,[3,1,2],/AC = 3I. Divide C by 3/],
  [11,[2,1,2],/SR sends P to \(1, 1\)/],[16,[2,1,2],/Preserved. Area 3/],[21,[4,1,2],/Different line. Area factor 0/]
]);

test("9231 FP1 4.10 touch carry an algebra check through to an area and an invariant line",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1MixedMatricesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1MixedMatricesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Change the top right sign");await expect(report).toContainText("Entry 1, 2 gives 3.");
  await visit(6);await tap("Increase the last diagonal entry");await touch(390);await expect(report).toContainText("AC = 3I.");
  await visit(11);await tap("Reflect first");await expect(report).toContainText("SR sends P to (1, 1)");
  await visit(16);await expect(report).toContainText("Collapsed.");await touch(220);await expect(report).toContainText("Reversed.");
  await visit(21);await tap("Give the line intercept one");await expect(report).toContainText("Invariant line.");
  await touch(390);await expect(report).toContainText("Different line.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InvariantLinesDeck,"Invariant lines · 1",[
  [1,[2,1,2],/Different line. Direction image \(-1, 3\)/],[6,[2,1,2],/Different line. Direction image \(1, 1\)/],
  [11,[3,1,2],/Different line. Direction image \(4, 8\)/],[16,[2,1,2],/Different line. Direction image \(1, 1\)/],
  [21,[2,1,2],/Different line. Direction image \(2, 1\)/]
]);

test("9231 FP1 4.9 touch trace invariant lines and reject a collapsed candidate",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InvariantLinesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InvariantLinesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(390);await expect(report).toContainText("Different line.");
  await touch(135);await expect(report).toContainText("Invariant line.");
  await visit(6);await tap("Change to a tilted image");await expect(report).toContainText("Different line.");
  await visit(11);await expect(svg.locator("[data-source-line]")).toHaveCount(1);
  await expect(svg.locator("[data-image-line]")).toHaveCount(0);
  await touch(305);await expect(svg.locator("[data-image-line]")).toHaveCount(1);
  await expect(report).toContainText("Invariant line.");
  await visit(16);await tap("Reflect in the rising diagonal");await expect(report).toContainText("Different line.");
  await touch(220);await expect(report).toContainText("Invariant line.");
  await visit(21);await tap("Use the falling line");await touch(135);await expect(report).toContainText("Invariant line.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InvariantPointsDeck,"Invariant points · 1",[
  [1,[3,1,2],/P moves. Q fixed/],[6,[3,1,2],/P fixed. Q fixed/],
  [11,[3,1,2],/P moves. Q moves/],[16,[3,1,2],/Q moves. det\(M − I\) = 3/],[21,[3,1,2],/P moves. Q moves/]
]);

test("9231 FP1 4.8 touch distinguish a fixed point from movement on its invariant line",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InvariantPointsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InvariantPointsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(220);await expect(report).toContainText("P fixed. Q fixed.");
  await visit(6);await tap("Use the identity instead");await expect(report).toContainText("P fixed. Q fixed.");
  await visit(11);await tap("Change the second row");await expect(report).toContainText("P moves. Q moves.");
  await visit(16);await touch(186);await expect(report).toContainText("P fixed. Q moves.");
  await tap("Probe the other diagonal");await expect(report).toContainText("P moves. Q fixed.");
  await visit(21);await touch(220);await expect(report).toContainText("P fixed. Q fixed.");
  await tap("Stretch horizontally instead");await expect(report).toContainText("P moves. Q moves.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1CompositionsDeck,"Combined and inverse transformations · 1",[
  [1,[4,1,2],/RD sends C to \(-1, 4\)/],[6,[6,1,2],/Anticlockwise angle = 90°/],
  [11,[3,1,2],/Many matrices. First column \(3, 1\)/],[16,[2,1,2],/from \(4, 1\) to \(1, 1\)/],[21,[4,1,2],/Inverse determinant = -1\/4/]
]);

test("9231 FP1 4.7 touch reverse two products and compare unique, dependent and inverse data",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1CompositionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1CompositionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Stretch before rotating");await expect(report).toContainText("RD sends C to (-1, 2)");
  await visit(6);await tap("Use the horizontal mirror last");await expect(report).toContainText("270°");
  await visit(11);await tap("Use dependent inputs");await touch(50);await expect(report).toContainText("Many matrices. First column (-2, 1)");
  await visit(16);await tap("Show the inverse journey");await expect(report).toContainText("from (4, 1) to (1, 1)");
  await visit(21);await touch(390);await tap("Reverse the vertical sign");await expect(report).toContainText("Inverse determinant = -1/4.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1StretchesShearsDeck,"Enlargements, stretches and shears · 1",[
  [1,[4,1,2],/Area = 6. Orientation kept/],[6,[4,1,2],/Area = 2/],
  [11,[2,1,2],/Determinant = 1. Area = 2/],[16,[2,1,2],/Change \(3, -3\)/],[21,[4,1,2],/Determinant = -3/]
]);

test("9231 FP1 4.6 touch contrast a signed stretch with an enlargement, shear and collapse",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1StretchesShearsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1StretchesShearsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(50);await expect(report).toContainText("Area = 4. Orientation kept.");
  await visit(6);await touch(50);await expect(report).toContainText("Area = 2. Orientation reversed.");
  await visit(11);await tap("Shear parallel to the y-axis");await expect(report).toContainText("Area = 2.");
  await visit(16);await tap("Fix the other diagonal");await expect(report).toContainText("Change (3, -3).");
  await visit(21);await touch(263);await expect(report).toContainText("Collapsed.");
  await touch(390);await tap("Interchange the output coordinates");
  await expect(report).toContainText("Area = 6. Orientation reversed.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PlaneMapsDeck,"Recover a reflection",[
  [1,[3,1,2],/Second image \(-1, 0\). Determinant = -1/],[6,[6,1,2],/Image \(-3, -1\)/],
  [11,[6,1,2],/Image \(2, -1\)/],[16,[4,1,2],/On the mirror/],[21,[6,1,2],/Clockwise. Area = 1/]
]);

test("9231 FP1 4.5 touch compare unit images, turn a mirror and reverse the orientation of a triangle",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PlaneMapsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PlaneMapsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(svg.locator("[data-map-to]")).toHaveCount(2);
  await tap("Reflect the second column");await expect(report).toContainText("Determinant = -1.");
  await visit(6);await tap("Turn clockwise");await expect(report).toContainText("Image (1, -3).");
  await visit(11);await touch(147);await expect(report).toContainText("Image (1, 3).");
  await visit(16);await expect(report).toContainText("On the mirror.");
  await tap("Use the steeper line");await touch(390);await expect(report).toContainText("Image (2, 4).");
  await visit(21);await expect(svg.locator("[data-map-polygon]")).toHaveCount(2);
  await tap("Reflect the triangle");await expect(report).toContainText("Clockwise. Area = 1.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1MatrixEquationsDeck,"Matrix algebra and equations · 1",[
  [1,[4,1,2],/Right cancellation. Entry = 0/],[6,[4,1,2],/Incorrect order. Entry = -1/],
  [11,[5,1,2],/First row of X = \(3, 0\)/],[16,[6,1,2],/Entry \(1, 2\) = -1/],[21,[3,1,2],/Different inputs. Different products/]
]);

test("9231 FP1 4.4 touch compare cancellation sides, check substitution and find a lost row",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1MatrixEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1MatrixEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(report).toContainText("Left cancellation. Entry = 1.");
  await tap("Solve XA = C instead");await expect(report).toContainText("Right cancellation. Entry = 3.");
  await visit(6);await tap("Keep the original order");await expect(report).toContainText("Incorrect order.");
  await visit(11);await touch(390);await tap("Check by substitution");await expect(report).toContainText("Target recovered.");
  await visit(16);await tap("Reverse the subtraction");await expect(report).toContainText("Divide D by -4.");
  await visit(21);await expect(report).toContainText("Different inputs. Same products.");
  await tap("Use a non-singular factor");await expect(report).toContainText("Different products.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InverseMatricesDeck,"Inverse matrices · 1",[
  [1,[4,1,2],/Determinant = 6/],[6,[6,1,2],/Inverse entry = -1\/4/],
  [11,[3,1,2],/Determinant = -6/],[16,[5,1,2],/Check failed/],[21,[6,1,2],/Errors = 2/]
]);

test("9231 FP1 4.3 touch test the excluded parameter, a transposed cofactor and a missed row operation",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InverseMatricesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InverseMatricesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(293);await expect(report).toContainText("Singular. No inverse.");
  await tap("Reverse the lower left sign");await expect(report).toContainText("Inverse exists.");
  await visit(6);await touch(93);await expect(report).toContainText("Inverse entry = 1/4.");
  await visit(11);await expect(svg.locator("[data-matrix-stop]")).toHaveCount(1);
  await touch(390);await expect(report).toContainText("Determinant = 6.");
  await visit(16);await touch(390);await expect(report).toContainText("Inverse verified.");
  await tap("Skip the first change on the right");await expect(report).toContainText("Check failed.");
  await visit(21);await tap("Introduce a sign error");await expect(report).toContainText("Errors = 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1DeterminantsDeck,"Determinants and singularity · 1",[
  [1,[4,1,2],/Determinant = 18/],[6,[6,1,2],/Minor = 11. Cofactor = -11/],
  [11,[3,1,2],/Determinant = 39. Non-zero terms = 2/],[16,[3,1,2],/Final determinant = 6/],[21,[4,1,2],/Determinant = 13/]
]);

test("9231 FP1 4.2 touch expand by different lines, track a row swap and find singular parameters",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1DeterminantsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1DeterminantsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(293);await expect(report).toContainText("Singular.");
  await tap("Change the lower left sign");await expect(report).toContainText("Non-singular.");
  await visit(6);await expect(svg.locator("[data-matrix-block=left] [data-matrix-focus]")).toHaveCount(5);
  await touch(220);await expect(report).toContainText("Cofactor = 4.");
  await visit(11);await expect(report).toContainText("Non-zero terms = 1.");
  await tap("Expand by column");await expect(report).toContainText("Determinant = 39.");
  await visit(16);await tap("Swap rows one and two afterwards");await expect(report).toContainText("Final determinant = 6.");
  await visit(21);await expect(report).toContainText("Singular.");
  await tap("Use a positive quadratic");await expect(report).toContainText("Minimum 4.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1MatrixOperationsDeck,"Matrix operations · 1",[
  [1,[3,1,2],/Product defined. Order 2 × 1/],[6,[6,1,2],/Entry 6 = 5/],
  [11,[4,1,2],/C \(2, 2\) = -15/],[16,[4,1,2],/BA \(2, 2\) = -1/],[21,[6,1,2],/Identity. Period 3/]
]);

test("9231 FP1 4.1 touch compare matrix dimensions, matching slots, product order and power cycles",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1MatrixOperationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1MatrixOperationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),result=svg.locator("[data-matrix-block=result]");
  await visit(1);await expect(svg.locator("[data-matrix-stop]")).toHaveCount(1);
  await touch(390);await expect(result.locator("[data-matrix-cell]")).toHaveCount(4);
  await tap("Use a column vector");await expect(result.locator("[data-matrix-cell]")).toHaveCount(2);
  await visit(6);await tap("Subtract the second array");await expect(report).toContainText("Entry 1 = 3.");
  await visit(11);await expect(svg.locator("[data-matrix-focus]")).toHaveCount(7);
  await touch(390);await tap("Negate the middle row of B");await expect(report).toContainText("= -15.");
  await visit(16);await expect(report).toContainText("= -1.");await tap("Reverse the product");await expect(report).toContainText("= 1.");
  await visit(21);await touch(390);await expect(report).toContainText("Identity. Period 4.");
  await tap("Use a period-three matrix");await expect(report).toContainText("Identity. Period 3.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarMixedDeck,"Question 1 of 6",[
  [1,[6,1,2],/Centre \(2, -1\)/],[6,[6,1,2],/Peak height ≈ 2.1773/],
  [11,[3,1,2],/Shaded ≈ 16/],[16,[6,1,2],/Right side ≈ 2.6667/],[21,[6,1,2],/Difference ≈ 6.2832/]
]);

test("9231 FP1 5.10 touch trace a tangent, restricted loops and two areas with equal radial gaps",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(220);await expect(report).toContainText("Gradient -0.5.");
  await tap("Reflect in the x-axis");await expect(report).toContainText("Gradient 0.5.");
  await visit(6);await tap("Emphasise the highest points");await expect(report).toContainText("Peak height ≈ 2.1773.");
  await visit(11);await tap("Add the left loop");await expect(svg.locator("[data-polar-region]")).toHaveCount(2);
  await touch(220);await expect(report).toContainText("Shaded ≈ 8.");
  await visit(16);await tap("Reflect in the y-axis");await expect(report).toContainText("Top (1.3333, 2.3094).");
  await visit(21);await touch(390);await expect(report).toContainText("Difference ≈ 1.5708.");
  await tap("Increase the sine coefficient");await expect(report).toContainText("Difference ≈ 6.2832.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarConditionsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Fraction ≈ 0.36/],[6,[6,1,2],/Target reached/],
  [11,[6,1,2],/Area ≈ 0.3374/],[16,[6,1,2],/Limits 1 to 3/],[21,[6,1,2],/Area ≈ 1.3863/]
]);

test("9231 FP1 5.9 touch locate a bisector and test both orientations of a substitution",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarConditionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarConditionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(report).toContainText("Fraction ≈ 0.125.");
  await tap("Use a square-root radius");await expect(report).toContainText("Half at ≈ 1.4142 rad.");
  await visit(6);await expect(report).toContainText("Target reached.");
  await tap("Use the cardioid target");await expect(report).toContainText("Below target.");
  await touch(390);await expect(report).toContainText("Above target.");
  await visit(11);await tap("Use exponential decay");await expect(report).toContainText("Area ≈ 0.2642.");
  await visit(16);await tap("Use the minus sign");await expect(report).toContainText("Limits 1 to 2.");
  await visit(21);await touch(220);await expect(report).toContainText("Log ratio ≈ 3.");
  await tap("Change a to three");await expect(report).toContainText("Log ratio ≈ 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarBetweenDeck,"Question 1 of 6",[
  [1,[6,1,2],/Area = 7π\/2/],[6,[6,1,2],/Limit = π\/4. Area ≈ 4/],
  [11,[6,1,2],/Cosine boundary. Area ≈ 0.5708/],[16,[4,1,2],/Area ≈ 9.827/],[21,[6,1,2],/Union. Area ≈ 17.4248/]
]);

test("9231 FP1 5.8 touch compare a crescent, an overlap and a union by changing the radial limits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarBetweenDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarBetweenDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Enlarge the hole");await expect(report).toContainText("Area = 7π/4.");
  await visit(6);await tap("Set the fixed radius to 2√2");await expect(report).toContainText("Area ≈ 4.");
  await visit(11);await touch(220);await expect(report).toContainText("Switch here.");
  await touch(390);await expect(report).toContainText("Cosine boundary.");
  await visit(16);await tap("Cut above a horizontal chord");await touch(390);
  await expect(report).toContainText("Area ≈ 9.827.");
  await visit(21);await touch(390);await expect(report).toContainText("Overlap. Area ≈ 2.8496.");
  await tap("Shade the union");await expect(report).toContainText("Union. Area ≈ 34.8496.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarSectorDeck,"Question 1 of 6",[
  [1,[6,1,2],/Width = π. Area = 8π/],[6,[6,1,2],/Estimate ≈ 5.2963/],
  [11,[6,1,2],/Disc fraction ≈ 0.5/],[16,[6,1,2],/Total ≈ 12.5664/],[21,[6,1,2],/Area ≈ 9.4248/]
]);

test("9231 FP1 5.7 touch compare areas for doubled radii, refined sectors and mirrored curves",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarSectorDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarSectorDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),regions=svg.locator("[data-polar-region]");
  await visit(1);await expect(report).toContainText("Area = π.");
  await tap("Double the radius");await expect(report).toContainText("Area = 4π.");
  await visit(6);await touch(390);await expect(regions).toHaveCount(8);
  await expect(report).toContainText("Shortfall ≈ 0.0052.");
  await visit(11);await tap("Switch to the sine circle");await touch(50);await expect(report).toContainText("Area ≈ 0.");
  await visit(16);await tap("Include the opposite petal");await expect(regions).toHaveCount(2);
  await visit(21);await tap("Reverse the cosine sign");await expect(report).toContainText("Area ≈ 0.7124.");
  await touch(390);await expect(report).toContainText("Fraction ≈ 1.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarIntersectionsDeck,"Question 1 of 6",[
  [1,[6,1,2],/Dashed outside. Crossing angles ≈ ±0.7227/],[6,[6,1,2],/Common points = 1/],
  [11,[5,1,2],/Distance = 5. Points = 0/],[16,[5,1,2],/Circle outside/],[21,[6,1,2],/Equal radii. Angle = π/]
]);

test("9231 FP1 5.6 touch keep the shared pole separate from positive intersections and count contacts",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarIntersectionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarIntersectionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(report).toContainText("Equal radii.");
  await tap("Increase the fixed radius to three");await expect(report).toContainText("Dashed outside.");
  await visit(6);await expect(svg.locator("[data-polar-mark]")).toHaveCount(2);
  await tap("Stop the first curve before the pole");await expect(report).toContainText("Common points = 1.");
  await visit(11);await tap("Use a vertical line");await expect(report).toContainText("Tangent.");
  await touch(147);await expect(report).toContainText("Secant.");
  await visit(16);await touch(305);await expect(report).toContainText("Contact at (4, 0).");
  await visit(21);await tap("Use vertical symmetry axes");await touch(50);
  await expect(report).toContainText("Equal radii.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarExtremaDeck,"Question 1 of 6",[
  [1,[6,1,2],/Distance to x-axis = 0/],[6,[6,1,2],/Endpoint maximum/],
  [11,[6,1,2],/Slope ≈ -1/],[16,[6,1,2],/Normal. Horizontal/],[21,[6,1,2],/Greatest x at sample 2/]
]);

test("9231 FP1 5.5 touch test an endpoint, a singular tangent and the difference between three extrema",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarExtremaDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarExtremaDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(report).toContainText("Height = -1. Distance to x-axis = 1.");
  await tap("Reflect in the horizontal axis");await expect(report).toContainText("Height = -5.");
  await visit(6);await tap("Stop at π/6");await expect(report).toContainText("Endpoint maximum.");
  await visit(11);await touch(390);await expect(report).toContainText("Cusp. Both derivatives vanish.");
  await visit(16);await expect(report).toContainText("Tangent. Vertical.");
  await tap("Draw the normal");await expect(report).toContainText("Normal. Horizontal.");
  await visit(21);await expect(report).toContainText("Sample 3. Radius ≈ 4.");
  await tap("Measure horizontal displacement");await touch(163);
  await expect(report).toContainText("Greatest x at sample 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarFamiliesDeck,"Question 1 of 6",[
  [1,[6,1,2],/Pole inside/],[6,[6,1,2],/Cusp at 3π\/2/],
  [11,[4,1,2],/No contact. Allowed radii from 2 to 6/],[16,[6,1,2],/Petals = 6/],[21,[6,1,2],/Petals = 4/]
]);

test("9231 FP1 5.4 touch draw only allowed petals and compare two rays with a cusp",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarFamiliesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarFamiliesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Centre the circle at the pole");await expect(report).toContainText("Centre = (0, 0).");
  await visit(6);await expect(svg.locator("[data-radius]")).toHaveCount(0);
  await tap("Turn the curve upwards");await expect(report).toContainText("Cusp at 3π/2.");
  await visit(11);await expect(report).toContainText("Cusp.");await touch(50);
  await expect(svg.locator("[data-polar-guide]")).toHaveCount(2);
  await visit(16);await touch(390);await expect(svg.locator("[data-polar-curve]")).toHaveCount(6);
  await tap("Change cosine to sine");await expect(report).toContainText("First tip at π/12.");
  await visit(21);await expect(svg.locator("[data-polar-curve]")).toHaveCount(2);
  await tap("Take the absolute value");await expect(svg.locator("[data-polar-curve]")).toHaveCount(4);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarSketchesDeck,"Question 1 of 6",[
  [1,[6,1,2],/Maximum = 5/],[6,[6,1,2],/Reflection in the y-axis/],
  [11,[4,1,2],/All directions. Pole omitted/],[16,[6,1,2],/Maximum on the vertical axis/],[21,[6,1,2],/Asymptote y = 2/]
]);

test("9231 FP1 5.3 touch select an endpoint and track a mirrored ray and a limiting height",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarSketchesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarSketchesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(svg.locator("[data-polar-open]")).toHaveCount(1);
  await tap("Include the final endpoint");await expect(svg.locator("[data-polar-open]")).toHaveCount(0);
  await visit(6);await tap("Replace cosine by sine");await touch(50);
  await expect(report).toContainText("Reflection in the y-axis. Radius = 3.");
  await visit(11);await touch(390);await expect(svg.locator("[data-radius]")).toHaveCount(0);
  await tap("Raise the constant to three");await expect(report).toContainText("Radius = 2.");
  await visit(16);await tap("Change the sign of the cosine");await expect(report).toContainText("Radius = 2.");
  await visit(21);await touch(390);await expect(report).toContainText("Height ≈ 0.9886.");
  await tap("Double the numerator");await expect(report).toContainText("Asymptote y = 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarEquationsDeck,"Question 1 of 6",[
  [1,[4,1,2],/Fixed component y = 2/],[6,[6,1,2],/Circle radius = 2. Point = \(0, 0\)/],
  [11,[4,1,2],/Difference of squares = 4. Left branch/],[16,[6,1,2],/Product = -2/],[21,[6,1,2],/Upper semicircle. Pole included/]
]);

test("9231 FP1 5.2 touch follow lines, both hyperbola branches and the endpoint omitted by a restriction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Fix the vertical component");await touch(220);
  await expect(report).toContainText("Position = (0, 2).");
  await visit(6);await touch(390);await expect(svg.locator("[data-radius]")).toHaveCount(0);
  await visit(11);await tap("Choose the left branch");await touch(220);
  await expect(report).toContainText("Position = (-2, 0).");
  await visit(16);await tap("Negate the product");await expect(report).toContainText("Quadrants IV and II.");
  await visit(21);await expect(report).toContainText("Position = (2, 2).");
  await tap("Allow twice the angle");await expect(report).toContainText("Position = (0, 0).");
  await expect(svg.locator("[data-polar-other]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PolarCoordinatesDeck,"Question 1 of 6",[
  [1,[6,1,2],/Pole. No unique angle/],[6,[6,1,2],/Sum of squares = 4/],
  [11,[4,1,2],/Quadrant I. Radius = 5/],[16,[6,1,2],/Selected angle = π/],[21,[6,1,2],/Opposite rays. Distance = 6/]
]);

test("9231 FP1 5.1 touch turn a radius, change the angle interval and compare opposite rays",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PolarCoordinatesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PolarCoordinatesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(report).toContainText("Clockwise turn.");
  await touch(305);await expect(report).toContainText("Anticlockwise turn.");
  await tap("Measure zero radius");await expect(svg.locator("[data-turn]")).toHaveCount(0);
  await visit(6);await touch(50);await tap("Halve the radius");await expect(report).toContainText("Position = (2, 0).");
  await visit(11);await expect(report).toContainText("Quadrant II.");
  await touch(50);await expect(report).toContainText("Quadrant III.");
  await visit(16);await expect(report).toContainText("Selected angle = -π/6.");
  await tap("Use the signed interval");await expect(report).toContainText("Selected angle = 11π/6.");
  await visit(21);await tap("Use the opposite ray");await expect(report).toContainText("Distance = 6.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalMixedDeck,"Mixed examination problems · 1",[
  [1,[4,1,2],/Pole. Turns = 2. Intercept on y-axis = 5/],[6,[5,1,2],/Discriminant = 9. Points = 2/],
  [11,[3,1,2],/Discriminant = 0. Points = 1/],[16,[4,1,2],/Level = 2. Points = 0/],[21,[2,1,2],/x ≤ 1.5858 or 2 < x ≤ 4.4142/]
]);

test("9231 FP1 2.10 touch compare a hole, a double contact and a linear exception",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(196);await expect(svg.locator('[data-hole="1,0"]')).toHaveCount(1);
  await touch(390);await expect(svg.locator("[data-feature]")).toHaveCount(2);
  await visit(6);await expect(report).toContainText("Discriminant = 0. Points = 1.");
  await tap("Change the numerator constant to four");await expect(svg.locator("[data-feature]")).toHaveCount(2);
  await visit(11);await expect(report).toContainText("Linear equation. Points = 1.");
  await visit(16);await touch(220);await expect(report).toContainText("Points = 1. Output rule.");
  await tap("Apply the modulus to the input");await expect(report).toContainText("Points = 0. Input rule.");
  await visit(21);await expect(report).toContainText("1 ≤ x < 2 or 3 ≤ x");
  await tap("Select heights below or equal");await expect(report).toContainText("x ≤ 1 or 2 < x ≤ 3");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalSquaredDeck,"Curves of the form y²=f(x) · 1",[
  [1,[4,1,2],/y = 2.4495/],[6,[4,1,2],/y = ±3.4641/],
  [11,[4,1,2],/Radicand = -2. No real point/],[16,[5,1,2],/y = ±0.3922/],[21,[4,1,2],/y = ±2.4495/]
]);

test("9231 FP1 2.9 touch compare a single root with two heights and restore both missing points",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalSquaredDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalSquaredDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(report).toContainText("y = ±2.");
  await tap("Keep only the principal root");await expect(svg.locator('[data-curve="second"]')).toHaveCount(0);
  await touch(50);await expect(report).toContainText("No real point.");
  await visit(6);await tap("Reverse the sign");await expect(svg.locator("[data-solution-band]")).toHaveCount(2);
  await touch(305);await expect(report).toContainText("y = 0.");
  await visit(11);await expect(report).toContainText("y = ±2.");
  await tap("Negate the fraction");await expect(report).toContainText("No real point.");
  await visit(16);await tap("Replace the squared factor by one");await touch(220);
  await expect(report).toContainText("y = ±2.");
  await visit(21);await expect(svg.locator("[data-hole]")).toHaveCount(2);
  await tap("Fill the cancelled input");await expect(svg.locator("[data-hole]")).toHaveCount(0);
  await expect(report).toContainText("y = ±2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalModulusDeck,"Modulus graphs · 1",[
  [1,[4,1,2],/Result at 4 = 2/],[6,[4,1,2],/Result at 4 = 2.5/],
  [11,[4,1,2],/Result at 4 = 0.4/],[16,[4,1,2],/Result at 4 = 2.5/],[21,[5,1,2],/Result at 5 = 7/]
]);

test("9231 FP1 2.8 touch choose the input or the output and check the new missing points",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalModulusDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalModulusDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),flip=()=>tap("Take the modulus of the input");
  await visit(1);await expect(report).toContainText("Result at -1 = 3.");
  await flip();await expect(report).toContainText("Result at -1 = -1.");
  await touch(305);await expect(report).toContainText("Result at 2 = 0.");
  await visit(6);await expect(svg.locator("[data-pole]")).toHaveCount(1);
  await flip();await expect(svg.locator("[data-pole]")).toHaveCount(2);
  await visit(11);await expect(report).toContainText("Result at -1 = Excluded.");
  await flip();await expect(svg.locator("[data-pole]")).toHaveCount(0);
  await expect(report).toContainText("Result at -1 = -0.5.");
  await visit(16);await flip();await expect(svg.locator('[data-feature="0,-1.5"]')).toHaveCount(1);
  await visit(21);await flip();await expect(svg.locator("[data-hole]")).toHaveCount(2);
  await touch(152);await expect(report).toContainText("Result at -2 = Excluded.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalReciprocalDeck,"Reciprocal graphs · 1",[
  [1,[5,1,2],/Reciprocal = 0.3333/],[6,[4,1,2],/Reciprocal = 0.25/],
  [11,[4,1,2],/Reciprocal = -0.5/],[16,[4,1,2],/Reciprocal = -0.1176/],[21,[5,1,2],/Reciprocal = 1.3/]
]);

test("9231 FP1 2.7 touch track shared heights, a double pole and the original exclusion",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalReciprocalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalReciprocalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await touch(186);await expect(report).toContainText("Shared point.");
  await touch(254);await expect(report).toContainText("Source zero.");
  await visit(6);await expect(svg.locator("[data-pole]")).toHaveCount(2);
  await tap("Merge the two roots");await expect(svg.locator('[data-pole="0"]')).toHaveCount(1);
  await visit(11);await expect(svg.locator('[data-hole="1,0"]')).toHaveCount(1);
  await expect(report).toContainText("Source excluded.");
  await visit(16);await tap("Use a negative quadratic");await expect(report).toContainText("Reciprocal = -2.");
  await visit(21);await tap("Double the original numerator");await expect(report).toContainText("Reciprocal = 1.0625.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalGraphSolvingDeck,"Using graphs to solve equations and inequalities · 1",[
  [1,[3,1,2],/Discriminant = -4. Points = 0/],[6,[4,1,2],/2 < x ≤ 3/],
  [11,[5,1,2],/Intersections = 2. x ≤ -1.3416/],[16,[3,1,2],/Intersections = 0. No solutions/],
  [21,[5,1,2],/Intersections = 1. 3 ≤ x/]
]);

test("9231 FP1 2.6 touch distinguish equality, separated bands, tangency and an excluded point",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalGraphSolvingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalGraphSolvingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),bands=svg.locator("[data-solution-band]");
  await visit(1);await expect(report).toContainText("Inputs = -1, 2.");
  await tap("Use a falling line");await expect(report).toContainText("No intersections.");
  await visit(6);await tap("Include equality");await expect(report).toContainText("2 < x ≤ 5.");
  await visit(11);await expect(bands).toHaveCount(2);await tap("Include equality");await expect(bands).toHaveCount(1);
  await visit(16);await expect(bands).toHaveCount(0);await tap("Include equality");await expect(report).toContainText("x = 1.");
  await visit(21);await expect(bands).toHaveCount(2);
  await touch(348);await tap("Include equality");await expect(report).toContainText("Intersections = 0. 2 < x.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalRangeDeck,"Finding the range of a function · 1",[
  [1,[5,1,2],/Discriminant = 9. Allowed points = 2/],[6,[3,1,2],/Discriminant = -5. Allowed points = 0/],
  [11,[4,1,2],/Discriminant = 0. Allowed points = 1/],[16,[4,1,2],/Discriminant = 64. Allowed points = 1/],
  [21,[4,1,2],/Discriminant = -84. Allowed points = 0/]
]);

test("9231 FP1 2.5 touch find exceptional levels and remove a false point from a repeated root",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalRangeDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalRangeDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(svg.locator('[data-feature="1,2"]')).toHaveCount(1);
  await tap("Increase the remainder to four");await expect(report).toContainText("Outside range.");
  await touch(390);await expect(svg.locator("[data-feature]")).toHaveCount(2);
  await visit(6);await expect(report).toContainText("Linear. Allowed points = 1.");
  await touch(277);await expect(svg.locator("[data-feature]")).toHaveCount(2);
  await visit(11);await tap("Replace the linear correction by one");await expect(report).toContainText("Inconsistent. Allowed points = 0.");
  await visit(16);await expect(report).toContainText("Discriminant = 0. Allowed points = 0.");
  await tap("Move the cancelled factor to negative two");await expect(svg.locator('[data-feature="6,4"]')).toHaveCount(1);
  await visit(21);await tap("Reflect and raise by one");await touch(93);await expect(report).toContainText("Level = -3. Quadratic. Discriminant = 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalQuadraticDeck,"Curves with quadratic denominators · 1",[
  [1,[3,1,2],/Poles = 0. Branches = 1/],[6,[6,1,2],/Gradient = -1.5. Crossing/],
  [11,[3,1,2],/Left tends to negative infinity/],[16,[4,1,2],/Maximum at x = -4. Minimum at x = 4/],
  [21,[3,1,2],/Poles = 2. Crossing at x = 3/]
]);

test("9231 FP1 2.4 touch merge denominator zeros, change order and inspect a cancelled crossing",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalQuadraticDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalQuadraticDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(svg.locator("[data-pole]")).toHaveCount(2);
  await touch(220);await expect(svg.locator("[data-pole]")).toHaveCount(1);
  await touch(390);await expect(svg.locator("[data-pole]")).toHaveCount(0);
  await visit(6);await tap("Include a factor of x above");await expect(report).toContainText("Gradient = -1. Crossing.");
  await visit(11);await tap("Cancel one copy");await expect(report).toContainText("Left tends to negative infinity.");
  await visit(16);await tap("Reverse the graph vertically");await expect(report).toContainText("Maximum at x = -2.");
  await visit(21);await touch(333);await expect(svg.locator('[data-hole="2,2.25"]')).toHaveCount(1);
  await tap("Reverse the correction");await expect(report).toContainText("Hole height = 1.75. No crossing.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalLinearDeck,"Curves with linear denominators · 1",[
  [1,[3,1,2],/Left height = 3. Right height = -1. Each branch increases/],
  [6,[4,1,2],/Height = 3. Gradient = 1.25/],[11,[3,1,2],/Local maximum at x = 4. Local minimum at x = 2/],
  [16,[6,1,2],/Line slope = 6. Tangent slope = 7/],[21,[4,1,2],/Right turn = 8. Distinct zeros = 1/]
]);

test("9231 FP1 2.3 touch move a tangent, reflect the turns and test a strict gradient bound",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalLinearDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalLinearDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Reverse the reciprocal term");await expect(report).toContainText("Each branch increases.");
  await visit(6);await expect(report).toContainText("Gradient = 0. Stationary.");
  await tap("Subtract the reciprocal term");await expect(report).toContainText("Gradient = 2.");
  await touch(220);await expect(svg.locator('[data-curve="comparison"]')).toHaveCount(0);await expect(report).toContainText("outside the domain");
  await visit(11);await tap("Reflect in the horizontal axis");await expect(report).toContainText("Local maximum at x = 2. Local minimum at x = 0.");
  await visit(16);await tap("Use four in the reciprocal term");await expect(report).toContainText("Tangent slope = 3. Excess = 1.");
  await visit(21);await expect(report).toContainText("Distinct zeros = 1.");
  await tap("Use a remainder of four");await expect(report).toContainText("Distinct zeros = 0.");
  await touch(50);await expect(report).toContainText("Right turn = 0. Distinct zeros = 1.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalDivisionDeck,"Polynomial division and asymptotes · 1",[
  [1,[3,1,2],/Horizontal level = 3. Remainder = 1/],[6,[3,1,2],/Slope = -1. Intercept = 2. Remainder = 3/],
  [11,[3,1,2],/Above for x > 3. Horizontal level = 2/],[16,[6,1,2],/Gap = -0.3333. Curve below/],
  [21,[3,1,2],/Numerator coefficients = 1, -5, 3/]
]);

test("9231 FP1 2.2 touch test an exact division, a crossing and an inverse construction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalDivisionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalDivisionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use x plus one below");await expect(report).toContainText("Remainder = 2. Pole = -1.");
  await visit(6);await touch(220);await expect(svg.locator('[data-hole="1,3"]')).toHaveCount(1);
  await tap("Reverse the leading sign");await expect(report).toContainText("Hole at height 1.");
  await visit(11);await tap("Add a constant level of two");await expect(svg.locator('[data-feature="1,2"]')).toHaveCount(1);
  await visit(16);await tap("Inspect the negative branch");await expect(report).toContainText("Input = -2. Gap = -1.");
  await visit(21);await tap("Pass below the line on the right");await expect(report).toContainText("Numerator coefficients = 1, -3, -1.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RationalIntroductionDeck,"Introduction to rational functions · 1",[
  [1,[3,1,2],/Hole at \(3, 1\)/],[6,[3,1,2],/x-intercept = 3. y-intercept = -1.5/],
  [11,[3,1,2],/Remainder = 1. Vertical asymptote at 3/],[16,[6,1,2],/Left = 64. Right = -64/],
  [21,[3,1,2],/Pole = 2. Hole = none. Probe = 1/]
]);

test("9231 FP1 2.1 touch distinguish holes from poles and inspect opposite branch directions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RationalIntroductionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RationalIntroductionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(svg.locator('[data-pole="2"]')).toHaveCount(1);
  await tap("Match the numerator to the denominator");await expect(svg.locator('[data-hole="2,1"]')).toHaveCount(1);
  await touch(50);await expect(report).toContainText("Hole at (-3, 1).");
  await visit(6);await touch(333);await expect(report).toContainText("x-intercept = none.");
  await tap("Put the denominator zero at negative two");await expect(report).toContainText("x-intercept = 2. y-intercept = -1.");
  await visit(11);await expect(svg.locator('[data-hole="2,4"]')).toHaveCount(1);
  await tap("Add one to the numerator");await expect(svg.locator('[data-curve="asymptote"]')).toHaveCount(1);
  await visit(16);await tap("Reverse the sign of the numerator");await expect(report).toContainText("Left = 4. Right = -4.");
  await visit(21);await expect(report).toContainText("Probe = Excluded.");
  await tap("Repeat the factor in the denominator");await expect(svg.locator("[data-hole]")).toHaveCount(0);
  await touch(220);await expect(report).toContainText("Pole = 2. Hole = none. Probe = -0.5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RootsMixedDeck,"Pairwise sums and products",[
  [1,[6,1,2],/Pair sum = 99. Product = 162/],[6,[6,1,2],/6, -12, -2. New sum = -8/],
  [11,[6,1,2],/Product = 28. Sum = 39\/28/],[16,[6,1,2],/3, -5, -2. New sum = -4/],
  [21,[6,1,2],/Square coefficient = 2. Full sum = -1\/3/]
]);

test("9231 FP1 1.8 touch select the right transformation and reject an excluded parameter",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RootsMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RootsMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use a gap of three");await expect(report).toContainText("Pair sum = 3. Product = -10.");
  await visit(6);await tap("Multiply the other two roots");await expect(report).toContainText("3, -6, -2. New sum = -5.");
  await visit(11);await tap("Reverse every difference");await expect(report).toContainText("Sum = -3/4.");
  await touch(163);await expect(report).toContainText("Product = 0. Sum = Blocked.");
  await visit(16);await tap("Square before subtracting");await expect(report).toContainText("7, -1, 2. New sum = 8.");
  await visit(21);await expect(report).toContainText("Full sum = 0.");
  await touch(107);await expect(report).toContainText("Full sum = Blocked.");
  await tap("Use a shift of two");await expect(report).toContainText("Full sum = -3/4.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RootsPowersDeck,"Squared quadratic roots",[
  [1,[6,1,2],/Images = -216, 1, 216. Distinct = 3/],[6,[6,1,2],/Difference = 46. Rejected/],
  [11,[6,1,2],/Copies at each value = 1. Two missing positions/],[16,[6,1,2],/1, -18, 116, -216/],
  [21,[6,1,2],/Original power = 18. Sum = 524289/]
]);

test("9231 FP1 1.7 touch track both copies, compare powers and eliminate the original root",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RootsPowersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RootsPowersDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(svg.locator('[data-root-image="9"]')).toHaveCount(2);
  await tap("Cube every root");await expect(report).toContainText("Images = -27, 1, 27.");
  await visit(6);await expect(report).toContainText("Difference = 0. Accepted.");
  await tap("Change the constant to two");await expect(report).toContainText("Difference = -4. Rejected.");
  await visit(11);await expect(svg.locator('[data-multiplicity="2"]')).toHaveCount(2);
  await touch(390);await expect(svg.locator('[data-real-zero="36"]')).toHaveCount(1);
  await tap("Discard repeated images");await expect(svg.locator('[data-multiplicity="1"]')).toHaveCount(2);
  await visit(16);await tap("Negate the multiplier of x");await expect(report).toContainText("1, -6, 20, -8.");
  await visit(21);await tap("Start from cubed roots");await expect(report).toContainText("Original power = 6. Sum = 129.");
  await touch(186);await expect(report).toContainText("Original power = 9. Sum = 1.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RootsFractionalDeck,"Reciprocals of two roots",[
  [1,[6,1,2],/6, 0, -1, 0, 2. Degree = 4/],[6,[6,1,2],/Undefined positions = 0. Finite images = 4/],
  [11,[6,1,2],/Images = 0, 3, 12\/5. Reversible/],[16,[6,1,2],/Square coefficient = 18. Degree = 2/],
  [21,[6,1,2],/Q\(3\) = 1296/]
]);

test("9231 FP1 1.6 touch detect forbidden inputs, lost degrees and a constant fraction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RootsFractionalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RootsFractionalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await tap("Use a quartic");await touch(50);await expect(report).toContainText("Degree = 2. Zero roots excluded.");
  await visit(6);await touch(107);await tap("Repeat the root one");
  await expect(svg.locator('[data-root-image="Undefined"]')).toHaveCount(2);
  await expect(report).toContainText("Undefined positions = 2. Finite images = 2.");
  await visit(11);await touch(163);await expect(report).toContainText("2, 2, 2. Constant rule.");
  await tap("Use a larger denominator shift");await expect(report).toContainText("4, 1, 8/5. Reversible.");
  await visit(16);await touch(220);await expect(report).toContainText("Square coefficient = 0. Degree = 1.");
  await tap("Change the denominator to x plus two");await expect(report).toContainText("Square coefficient = 12. Degree = 2.");
  await visit(21);await tap("Use degree four");await expect(report).toContainText("P(2) = 15. Q(3) = 16.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RootsLinearDeck,"Scale both roots",[
  [1,[6,1,2],/10, 4, 0. Sum = 14/],[6,[6,1,2],/Trial = -7, -2. Wrong direction/],
  [11,[6,1,2],/Coefficients = 1, 6, -144, -864/],[16,[6,1,2],/New sum = -6. Square coefficient = 6/],
  [21,[6,1,2],/New sum = 38. Constant = -1728/]
]);

test("9231 FP1 1.5 touch reverse the order, remove a term and change the composition",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RootsLinearDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RootsLinearDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(svg.locator("[data-root-image]")).toHaveCount(3);
  await tap("Use a negative scale");await expect(report).toContainText("7, 1, -3. Sum = 5.");
  await touch(50);await expect(report).toContainText("4, -2, -6.");
  await visit(6);await tap("Use the forward substitution");await expect(report).toContainText("Trial = -3, 2. Wrong direction.");
  await touch(50);await expect(report).toContainText("Trial = -1, 4. Correct.");
  await visit(11);await tap("Negate the factor");await expect(report).toContainText("1, 2, -16, -32.");
  await visit(16);await touch(220);await expect(report).toContainText("Square coefficient = 0. Centred.");
  await tap("Use a second cubic");await expect(report).toContainText("New sum = 3.");
  await visit(21);await tap("Add before doubling");await expect(report).toContainText("New sum = 8. Constant = 32.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RootsPowerSumsDeck,"Quadratic power recurrence",[
  [1,[6,1,2],/Power sum = 65\./],[6,[6,1,2],/Trial = 106\./],[11,[6,1,2],/Power 13\. Sum = 0\./],[16,[6,1,2],/Negative power = Not defined/],[21,[6,1,2],/Trial = 34\./]
]);

test("9231 FP1 1.4 touch derive a power sum and test each recurrence boundary",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RootsPowerSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RootsPowerSumsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);await expect(report).toContainText("Power sum = 7.");
  await tap("Change the product to two");await expect(report).toContainText("Power sum = 5.");
  await touch(390);await expect(report).toContainText("Power sum = 257.");
  await visit(6);await tap("Count the constant only once");await expect(report).toContainText("Trial = 12. Excess = 4.");
  await visit(11);await tap("Follow the odd powers");await expect(report).toContainText("Power 5. Sum = 0.");
  await visit(16);await tap("Replace two by a zero root");await expect(report).toContainText("Negative power = Not defined.");
  await visit(21);await tap("Skip division by two");await expect(report).toContainText("Actual = 9. Trial = 18.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RootsSymmetricDeck,"Squares, reciprocals and reality",[
  [1,[6,1,2],/Original = -3. Current = 2. Order matters/],
  [6,[6,1,2],/Squares = 41. Mixed = -16. Square of sum = 25/],
  [11,[6,1,2],/Actual = 209. Trial = 245. Correction = -36/],
  [16,[6,1,2],/Product = -36. Reciprocal sum = 1/],
  [21,[6,1,2],/Included = 9. Sum = 10\/3. Full sum = 10\/3/]
]);

test("9231 FP1 1.3 touch tests symmetry, exposes mixed terms and rejects division by zero",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RootsSymmetricDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RootsSymmetricDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await touch(186);
  await expect(report).toContainText("Current = -5. Equal here.");
  await tap("Compare a difference");
  await expect(report).toContainText("Current = 3. Order matters.");
  await visit(6);
  await tap("Show twice the pair products");
  await expect(svg).toContainText("Bar total = -10");
  await visit(11);
  await tap("Omit the triple correction");
  await expect(report).toContainText("Actual = 20. Trial = 38.");
  await touch(186);
  await expect(report).toContainText("Correction = 0.");
  await visit(16);
  await tap("Use four roots");
  await expect(report).toContainText("Reciprocal sum = 13/12.");
  await touch(163);
  await expect(report).toContainText("not defined");
  await visit(21);
  await expect(svg.locator("[data-ratio-included=true]")).toHaveCount(6);
  await expect(report).toContainText("Sum = -4/3.");
  await tap("Include the diagonal");
  await expect(svg.locator("[data-ratio-included=true]")).toHaveCount(9);
  await expect(report).toContainText("Sum = 5/3.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RootsCubicQuarticDeck,"Three cubic quantities",[
  [1,[6,1,2],/Sum = 5. Pairs = -8. Triples = -12. Leading coefficient = 2/],
  [6,[6,1,2],/Positions CD. Product = 3. Total = -3/],
  [11,[4,1,2],/Positions BCD. Product = 3. Total = -11. Coefficient = 11/],
  [16,[6,1,2],/Pairs = -37. Triples = 0. Product = 36/],
  [21,[6,1,2],/Sum = 12. Pairs = 36. Triples = 0/]
]);

test("9231 FP1 1.2 touch selects pairs and triples by position and counts multiple zeros",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RootsCubicQuarticDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RootsCubicQuarticDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),selected=svg.locator("[data-selected-position]");
  await visit(1);
  await tap("Use leading coefficient two");
  await expect(report).toContainText("Sum = 3. Pairs = -6. Triples = -8. Leading coefficient = 2.");
  await visit(6);
  await expect(selected).toHaveCount(2);
  await touch(390);
  await expect(report).toContainText("Positions CD. Product = 12.");
  await tap("Repeat the root at B");
  await expect(report).toContainText("Product = 3. Total = -3.");
  await visit(11);
  await expect(selected).toHaveCount(3);
  await expect(report).toContainText("Positions ABD. Product = -8.");
  await tap("Repeat the root at B");
  await expect(report).toContainText("Total = -11. Coefficient = 11.");
  await visit(16);
  await touch(50);
  await expect(svg.locator('[data-multiplicity="2"]')).toHaveCount(2);
  await visit(21);
  await tap("Increase repeated root");
  await expect(svg.locator('[data-multiplicity="3"]')).toHaveCount(1);
  await tap("Replace the single root by zero");
  await expect(report).toContainText("Sum = 6. Pairs = 9. Triples = 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1RootsQuadraticDeck,"Sum and product",[
  [1,[6,1,2],/Coefficients = 2, -8, -24. Sum = 4. Product = -12/],
  [6,[6,1,2],/Sum = 3. Product = -3\/2. Discriminant = 60/],
  [11,[6,1,2],/Product = -36. Discriminant = 144/],
  [16,[6,1,2],/Roots = 6, 18. Sum = 24. Product = 108/],
  [21,[6,1,2],/Product = 40. Discriminant = -144/]
]);

test("9231 FP1 1.1 touch rescales a polynomial, merges two roots and checks imaginary displacements",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1RootsQuadraticDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1RootsQuadraticDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),zeros=svg.locator("[data-real-zero]");
  await visit(1);
  await expect(zeros).toHaveCount(2);
  await tap("Double the leading coefficient");
  await expect(report).toContainText("Coefficients = 2, -2, -12.");
  await touch(118);
  await expect(zeros).toHaveCount(1);
  await expect(zeros).toHaveAttribute("data-multiplicity","2");
  await visit(6);
  await tap("Reverse the linear sign");
  await expect(report).toContainText("Sum = 5/2. Product = -3/2.");
  await visit(11);
  await tap("Centre the roots at zero");
  await expect(report).toContainText("Sum = 0. Product = -4.");
  await visit(16);
  await tap("Triple the first root instead");
  await tap("Decrease first root");
  await expect(report).toContainText("Sum = 12. Product = 27.");
  await visit(21);
  await tap("Use an imaginary offset");
  await expect(svg).toContainText("No real roots");
  await expect(report).toContainText("Product = 8. Discriminant = -16.");
  await touch(50);
  await expect(svg).toContainText("A repeated real root");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SeriesMixedDeck,"Mixed examination problems · 1",[
  [1,[6,1,2],/Indices = 6. Last = 108. Total = 273/],
  [6,[6,1,2],/Indices = 7. Last = 420. Total = 1722/],
  [11,[6,1,2],/Sum = 953\/1980. Limit = 47\/60. Tail = 299\/990/],
  [16,[6,1,2],/Limit = 3. Target minus limit = -1\/2/],
  [21,[6,1,2],/Tail = 1\/2. First passing index/]
]);

test("9231 FP1 3.7 touch links a prefix and an infinite sum to a shifted start and a strict error bound",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SeriesMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SeriesMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await tap("Add one to each second factor");
  await expect(report).toContainText("Last = 48. Total = 90.");
  await visit(6);
  await tap("Retain the term at n");
  await expect(report).toContainText("Total = 240.");
  await touch(390);
  const labels=svg.locator("[data-kept] text:first-of-type");
  await expect(labels).toHaveCount(12);
  await page.evaluate(()=>document.fonts.ready);
  expect(await labels.evaluateAll(nodes=>{
    const boxes=nodes.map(n=>n.getBoundingClientRect());
    return boxes.every((b,k)=>!k||boxes[k-1].right<b.left);
  })).toBe(true);
  await visit(11);
  await tap("Move the start to two");
  await expect(report).toContainText("Limit = 47/60. Tail = 191/504.");
  await visit(16);
  await touch(330);
  await expect(report).toContainText("Numerator = 15. Limit = 5/2.");
  await tap("Start the series at zero");
  await expect(report).toContainText("Limit = 15/2.");
  await touch(130);
  await expect(svg).toContainText("Exact match");
  await visit(21);
  await expect(report).toContainText("Fails the bound.");
  await tap("Allow an error of exactly one half");
  await expect(report).toContainText("First passing index.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SeriesConvergenceDeck,"Convergence and remainders · 1",[
  [1,[6,1,2],/Partial sum = 5\/12. Limit = 2\/3. Gap = 1\/4/],
  [6,[6,1,2],/Remainder = 1\/56. First omitted = 1\/252. Following tail = 1\/72/],
  [11,[6,1,2],/Term ≈ 0.19626. Sum ≈ 1.64575. Showing terms/],
  [16,[6,1,2],/Sum = 15\/7. Remainder = -1\/7. Error = 1\/7/],
  [21,[6,1,2],/Index 6. Remainder = 1\/7. Does not pass/]
]);

test("9231 FP1 3.6 touch switches between terms and totals and locates the exact equality boundary",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SeriesConvergenceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SeriesConvergenceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await expect(report).toContainText("Limit = 1. Gap = 1/3.");
  await tap("Remove the first term");
  await expect(report).toContainText("Limit = 2/3. Gap = 1/3.");
  await visit(6);
  await expect(svg).toContainText("Difference = 1/30");
  await tap("Compare with the following tail");
  await expect(svg).toContainText("Difference = 1/60");
  await visit(11);
  await touch(390);
  await tap("Plot individual terms");
  await expect(report).toContainText("Term ≈ 0.17157. Sum ≈ 2. Showing terms.");
  await visit(16);
  await expect(svg).toContainText("-1/5");
  await tap("Display absolute errors");
  await expect(svg).not.toContainText("-1/5");
  await expect(svg).toContainText("Absolute error");
  await visit(21);
  await expect(report).toContainText("1/10. Does not pass.");
  await tap("Allow equality");
  await expect(report).toContainText("1/10. First passing index.");
  await tap("Increase index");
  await expect(report).toContainText("earlier indices also pass.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SeriesAdvancedDifferencesDeck,"More advanced method of differences · 1",[
  [1,[6,1,2],/Last subtracted = 1\/112. Sum = 27\/112/],
  [6,[6,1,2],/Last subtracted = 1\/99. Sum = 1339\/7920/],
  [11,[6,1,2],/Trial = 17\/140. Missing = 2509\/2520/],
  [16,[6,1,2],/Add √10. Subtract 2. Sum ≈ 1.16228/],
  [21,[6,1,2],/Last subtracted = 1\/720. Sum = 29\/720/]
]);

test("9231 FP1 3.5 touch matches shared factors, signed numerator columns and rationalised roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SeriesAdvancedDifferencesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SeriesAdvancedDifferencesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),crossed=svg.locator("[data-cancelled=true]");
  await visit(1);
  await tap("Use numerator one");
  await expect(report).toContainText("Sum = 7/30.");
  await visit(6);
  await expect(crossed).toHaveCount(4);
  await tap("Start at two");
  await expect(report).toContainText("Sum = 781/5040.");
  await touch(50);
  await expect(crossed).toHaveCount(0);
  await visit(11);
  await expect(svg.locator("[data-net]").nth(3)).toHaveText("0");
  await tap("Omit the third fraction");
  await expect(svg.locator("[data-net]").nth(3)).toHaveText("-1");
  await expect(report).toContainText("Missing = 319/420.");
  await visit(16);
  await expect(report).toContainText("Add 2. Subtract 1. Sum ≈ 1.");
  await tap("Start at four");
  await expect(report).toContainText("Add √7. Subtract 2.");
  await visit(21);
  await tap("Move the start to two");
  await expect(report).toContainText("First = 1/24. Last subtracted = 1/210. Sum = 31/840.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SeriesDifferencesDeck,"Method of differences · 1",[
  [1,[6,1,2],/Matching pairs = 5. First added = 1. Last subtracted = 1\/7. Sum = 6\/7/],
  [6,[6,1,2],/Original = 1\/48. Trial = 1\/24. Ratio = 2/],
  [11,[6,1,2],/Matching pairs = 4. First added = 1\/2. Last subtracted = 1\/16. Sum = 69\/112/],
  [16,[6,1,2],/Matching pairs = 3. First added = 1\/4. Last subtracted = 1\/12. Sum = 113\/330/],
  [21,[6,1,2],/Matching pairs = 5. First added = 1\/3. Last subtracted = 1\/15. Sum = 4\/15/]
]);

test("9231 FP1 3.4 touch crosses equal entries and tracks the shift, scale and first index",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SeriesDifferencesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SeriesDifferencesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),crossed=svg.locator("[data-cancelled=true]");
  await visit(1);
  await expect(crossed).toHaveCount(0);
  await tap("Cross out matching entries");
  await expect(crossed).toHaveCount(6);
  await touch(50);
  await expect(crossed).toHaveCount(0);
  await expect(report).toContainText("Sum = 1/2.");
  await visit(6);
  await tap("Drop the factor of one half");
  await expect(report).toContainText("Trial = 2/15. Ratio = 2.");
  await visit(11);
  await expect(crossed).toHaveCount(4);
  await tap("Halve the numerator");
  await expect(report).toContainText("Sum = 17/30.");
  await visit(16);
  await expect(crossed).toHaveCount(2);
  await tap("Start at four");
  await expect(report).toContainText("Last subtracted = 1/10. Sum = 101/360.");
  await visit(21);
  await tap("Start at the next odd base");
  await expect(report).toContainText("First added = 1/3. Last subtracted = 1/9. Sum = 2/9.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SeriesLimitsDeck,"Summations with different limits · 1",[
  [1,[6,1,2],/Kept = 2. Full = 40. Removed = 32. Sum = 8/],
  [6,[6,1,2],/Kept = 3. Full = 1296. Removed = 225. Sum = 1071/],
  [11,[6,1,2],/Kept = 7. Full = 78. Removed = 15. Sum = 63/],
  [16,[6,1,2],/Direct = 218. Trial = 162. Lost = 56/],
  [21,[6,1,2],/Original total = 271. Trial total = 139. Last base = 9/]
]);

test("9231 FP1 3.3 touch moves the cutoff over zero, changes powers and tests the first retained term",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SeriesLimitsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SeriesLimitsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),kept=svg.locator("[data-kept=true]");
  await visit(1);
  await expect(kept).toHaveCount(1);
  await touch(50);
  await expect(kept).toHaveCount(9);
  await expect(report).toContainText("Removed = 0. Sum = 36.");
  await tap("Extend the upper limit to seven");
  await expect(kept).toHaveCount(10);
  await visit(6);
  await expect(kept).toHaveCount(5);
  await tap("Switch to cubes");
  await expect(report).toContainText("Removed = 36. Sum = 1260.");
  await visit(11);
  await tap("Include the term at n");
  await expect(kept).toHaveCount(4);
  await expect(report).toContainText("Sum = 18.");
  await visit(16);
  await tap("Subtract one extra term");
  await expect(report).toContainText("Trial = 50. Lost = 12.");
  await visit(21);
  await tap("Keep the old summand by mistake");
  await expect(report).toContainText("Original total = 126. Trial total = 54.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SeriesPatternsDeck,"Recognising patterns in series · 1",[
  [1,[6,1,2],/Base = 19. Last = 19. Sum = 69/],
  [6,[6,1,2],/Midpoint = 12. Last = 144. Sum = 364/],
  [11,[6,1,2],/Terms counted = 12. Last group = -397. Sum = -972/],
  [16,[6,1,2],/Terms counted = 18. Last group = 869. Sum = 2109/],
  [21,[6,1,2],/Terms counted = 18. Last group = 869. Sum = 2109/]
]);

test("9231 FP1 3.2 touch counts terms, changes the unit of grouping and distinguishes omission from reversal",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SeriesPatternsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SeriesPatternsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await expect(report).toContainText("Last = 169. Sum = 334.");
  await tap("Show the bases only");
  await expect(report).toContainText("Last = 13. Sum = 34.");
  await visit(6);
  await tap("Show the middle squares");
  await expect(report).toContainText("Last = 36. Sum = 56.");
  await visit(11);
  await expect(svg.locator("[data-group-total]")).toHaveCount(2);
  await tap("Reverse every sign");
  await expect(report).toContainText("Sum = -44.");
  await touch(390);
  await expect(svg.locator("[data-group-total]")).toHaveCount(6);
  await expect(report).toContainText("Sum = -972.");
  await visit(16);
  await expect(report).toContainText("Sum = 1.");
  await tap("Make the final term positive");
  await expect(report).toContainText("Sum = 91.");
  await visit(21);
  await expect(svg.locator("[text-decoration=line-through]")).toHaveCount(3);
  await expect(report).toContainText("Sum = 159.");
  await tap("Restore multiples of three");
  await expect(svg.locator("[text-decoration=line-through]")).toHaveCount(0);
  await expect(report).toContainText("Sum = 285.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SeriesPowerSumsDeck,"Standard summation formulae · 1",[
  [1,[6,1,2],/Last = 18. Sum = 63/],
  [6,[6,1,2],/Last = 42. Sum = 112/],
  [11,[6,1,2],/Full side = 21. Last cube = 216. Shaded area = 225/],
  [16,[6,1,2],/Cubes = 441. Squares = -91. Linear = -42. Total = 308/],
  [21,[6,1,2],/Trial total = 155. Target = 125. Target minus trial = -30/]
]);

test("9231 FP1 3.1 touch separates individual bars, a square layer and a variable coefficient",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SeriesPowerSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SeriesPowerSumsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await expect(report).toContainText("Last = 14. Sum = 38.");
  await tap("Drop the constant");
  await touch(390);
  await expect(svg.locator("[data-summand]")).toHaveCount(8);
  await expect(report).toContainText("Last = 24. Sum = 108.");
  await visit(6);
  await expect(report).toContainText("Sum = 55.");
  await tap("Add the index to its square");
  await expect(report).toContainText("Sum = 70.");
  await visit(11);
  await expect(svg.locator("[data-layer]")).toHaveCount(4);
  await tap("Hide the final layer");
  await expect(report).toContainText("Last cube = 64. Shaded area = 36.");
  await visit(16);
  await tap("Replace plus two by minus two");
  await expect(report).toContainText("Squares = -14. Linear = -12. Total = 10.");
  await visit(21);
  await touch(177);
  await expect(svg).toContainText("Exact match");
  await tap("Raise the target by fifteen");
  await expect(svg).toContainText("Increase b");
  await tap("Increase coefficient");
  await expect(svg).toContainText("Exact match");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InductionMixedDeck,"Conjectures and mixed examination problems · 1",[
  [1,[6,1,2],/Sum = 321. Claim = 381. Excess = 60/],
  [6,[6,1,2],/Term = 3643. Remainder = 3/],
  [11,[6,1,2],/New lower row = 129, -1. Selected entry = -1/],
  [16,[6,1,2],/Polynomial = 30. Change = 12. Next = 42/],
  [21,[6,1,2],/Term ≈ 2.88364. Gap ≈ -0.11636/]
]);

test("9231 FP1 7.8 touch finds the first false prediction and changes the hypothesis in linked problems",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InductionMixedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InductionMixedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await tap("Add a term vanishing at 1, 2 and 3");
  await expect(report).toContainText("Sum = 17. Claim = 17.");
  await tap("Increase index");
  await expect(report).toContainText("Sum = 49. Claim = 55. Excess = 6.");
  await visit(6);
  await tap("Change the start to three");
  await expect(report).toContainText("Term = 43. Remainder = 3.");
  await touch(177);
  await expect(report).toContainText("Term = 133. Remainder = 5.");
  await visit(11);
  await expect(report).toContainText("Selected entry = 3.");
  await tap("Track the lower right");
  await expect(report).toContainText("Selected entry = 1.");
  await visit(16);
  await tap("Evaluate at one");
  await expect(report).toContainText("Polynomial = 0. Change = 2. Next = 2.");
  await visit(21);
  await tap("Start at five halves");
  await expect(report).toContainText("Gap ≈ -0.5.");
  await tap("Increase index");
  await expect(report).toContainText("Gap ≈ -0.4.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InductionDerivativesDeck,"Induction for higher derivatives · 1",[
  [1,[6,1,2],/Coefficient = 64. Multiplier = -2. Next = -128/],
  [6,[6,1,2],/Coefficient = 46080. Multiplier = -14. Next = -645120/],
  [11,[6,1,2],/Factor = 64. Function = −cos 2x/],
  [16,[6,1,2],/Actual = 13. Claim = 1. Lost = 12/],
  [21,[6,1,2],/Trial order = 13. Target order = 14. Trial gives −sin x/]
]);

test("9231 FP1 7.7 touch changes chain factors, turns the phase wheel and tracks a missing derivative",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InductionDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InductionDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("Coefficient = 81.");
  await tap("Use a negative exponent");
  await expect(report).toContainText("Coefficient = 16. Multiplier = -2.");
  await visit(6);
  await expect(report).toContainText("Coefficient = 8.");
  await tap("Double the inner slope");
  await expect(report).toContainText("Coefficient = 2.");
  await visit(11);
  const active=svg.locator("[data-current=true]");
  await expect(active).toHaveText("cos 2x");
  await tap("Start with cosine");
  await expect(active).toHaveText("−sin 2x");
  await touch(390);
  await expect(active).toHaveText("cos 2x");
  await expect(report).toContainText("Factor = 256.");
  await visit(16);
  await tap("Omit the linear derivative");
  await expect(report).toContainText("Lost = 2.");
  await visit(21);
  await expect(report).toContainText("Trial order = 6. Target order = 6.");
  await tap("Differentiate only once");
  await expect(report).toContainText("Trial order = 5. Target order = 6.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InductionMatricesDeck,"Induction for matrix powers · 1",[
  [1,[6,1,2],/Top row = 1, 21. Bottom row = 0, 1/],
  [6,[6,1,2],/Top row = 128, 127/],
  [11,[6,1,2],/Top row = 128, 448/],
  [16,[6,1,2],/Bottom row = 31250, 62500/],
  [21,[6,1,2],/Top row = 2, 12. Bottom row = 0, 3/]
]);

test("9231 FP1 7.6 touch checks row and column highlights, the zeroth power and the order of the factors",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InductionMatricesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InductionMatricesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]"),entries=lab.locator("[data-matrix-entry]");
  await visit(1);
  await expect(entries).toHaveCount(12);
  await expect(report).toContainText("Selected entry = 6.");
  await tap("Highlight the lower right");
  await expect(report).toContainText("Selected entry = 1.");
  await touch(50);
  await expect(entries.nth(1)).toHaveAttribute("data-matrix-entry","0");
  await visit(6);
  await expect(entries.first()).toHaveAttribute("data-matrix-entry","4");
  await tap("Place the base matrix first");
  await expect(entries.first()).toHaveAttribute("data-matrix-entry","2");
  await expect(report).toContainText("Selected entry = 7.");
  await visit(11);
  await expect(report).toContainText("Selected entry = 12.");
  await tap("Highlight the upper left");
  await expect(report).toContainText("Selected entry = 8.");
  await visit(16);
  await tap("Highlight the lower left");
  await expect(report).toContainText("Selected entry = 10.");
  await visit(21);
  await expect(report).toContainText("Top row = 2, 9.");
  await tap("Put the diagonal matrix first");
  await expect(report).toContainText("Top row = 2, 6.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InductionBoundsDeck,"Bounds and monotonicity of sequences · 1",[
  [1,[6,1,2],/Change ≈ -0.03125. Falls/],
  [6,[6,1,2],/Denominator = 4. Gap ≈ 0. At two/],
  [11,[6,1,2],/Change ≈ -0.000137. Falls/],
  [16,[6,1,2],/Change ≈ 0. Unchanged/],
  [21,[6,1,2],/Base at 6 is true. Compared = 128. Next square = 49/]
]);

test("9231 FP1 7.5 touch moves the starting side, tests interval endpoints and distinguishes a bound from growth",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InductionBoundsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InductionBoundsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await expect(report).toContainText("Change ≈ 2. Rises.");
  await tap("Start at ten instead of two");
  await expect(report).toContainText("Change ≈ -2. Falls.");
  await touch(220);
  await expect(lab.locator("[data-bound-focus]")).toHaveAttribute("data-bound-focus","4");
  await visit(6);
  await expect(report).toContainText("Gap ≈ 0.142857. Below two.");
  await tap("Increase the input by one half");
  await expect(report).toContainText("At two.");
  await touch(390);
  await expect(report).toContainText("Above two.");
  await visit(11);
  await tap("Start above the fixed point");
  await expect(report).toContainText("Current ≈ 2.2. Next ≈ 2.047619.");
  await visit(16);
  await expect(report).toContainText("Falls.");
  await tap("Start at the fixed point");
  await expect(report).toContainText("Unchanged.");
  await visit(21);
  await touch(135);
  await expect(report).toContainText("Base at 3 is false. Compared = 18.");
  await tap("Compare the actual next power");
  await expect(report).toContainText("Compared = 16. Next square = 16.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InductionRecurrencesDeck,"Induction for recurrence relations · 1",[
  [1,[6,1,2],/Actual = 52. Claim = 67. First mismatch at 0/],
  [6,[6,1,2],/Actual = 64. Claim = 64/],
  [11,[6,1,2],/Actual = 67. Claim = 67. First mismatch at 1/],
  [16,[6,1,2],/Used = 7\/1. Correct = 7\/8/],
  [21,[6,1,2],/Actual = 41. Claim = 36. First mismatch at 2/]
]);

test("9231 FP1 7.4 touch changes a starting value, shifts a fixed point and diagnoses a rational step",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InductionRecurrencesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InductionRecurrencesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await tap("Shift the formula forward by one");
  await expect(report).toContainText("Actual = 4. Claim = 7.");
  await visit(6);
  await tap("Plot the shifted values");
  await expect(report).toContainText("Actual = 8. Claim = 8.");
  await visit(11);
  await expect(report).toContainText("Actual = -5. Claim = -5.");
  await tap("Drop the negative sign in the power");
  await expect(report).toContainText("Actual = -5. Claim = 11.");
  await visit(16);
  await tap("Omit the factor two");
  await expect(report).toContainText("Used = 4/1. Correct = 4/5.");
  await visit(21);
  await tap("Change the second initial value");
  await expect(report).toContainText("Actual = 19. Claim = 16.");
  await touch(390);
  await expect(report).toContainText("Actual = 71. Claim = 64.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InductionDivisibilityDeck,"Induction for divisibility · 1",[
  [1,[6,1,2],/At 6 the remainder is 2. Base remainder = 2/],
  [6,[6,1,2],/Difference used = 127. Remainder on division by 6 = 1/],
  [11,[6,1,2],/Scale = 1. Difference = 62500/],
  [16,[6,1,2],/Scale = 2. Difference = 588245/],
  [21,[6,1,2],/At 6 the remainder is 2. Base remainder = 2/]
]);

test("9231 FP1 7.3 touch tracks remainders and compares scaled subtractions for two exponential proofs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InductionDivisibilityDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InductionDivisibilityDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await expect(lab.locator('[data-remainder="0"]')).toHaveCount(9);
  await tap("Test divisibility by four");
  await touch(50);
  await expect(report).toContainText("At 1 the remainder is 2.");
  await visit(6);
  await tap("Omit the linear subtraction");
  await expect(report).toContainText("Difference used = 37.");
  await visit(11);
  await expect(report).toContainText("Scale = 5. Difference = 4.");
  await tap("Subtract just one copy");
  await expect(report).toContainText("Scale = 1. Difference = 100.");
  await visit(16);
  await expect(report).toContainText("Scale = 7. Difference = 20.");
  await tap("Cancel the powers of two");
  await expect(report).toContainText("Scale = 2. Difference = 245.");
  await visit(21);
  await tap("Change plus two to plus one");
  await expect(lab.locator('[data-remainder="2"]')).toHaveCount(9);
  await expect(report).toContainText("Base remainder = 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InductionSumsDeck,"Induction for summations · 1",[
  [1,[6,1,2],/New sum = 101. Target = 105/],
  [6,[6,1,2],/Claim minus sum = 3. Base fails/],
  [11,[6,1,2],/New bracket = 7. Target = 9/],
  [16,[6,1,2],/Updated = 10079. Target = 40319/],
  [21,[6,1,2],/New numerator = 55. Required = 56/]
]);

test("9231 FP1 7.2 touch contrasts correct and incomplete induction steps in five summation rules",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InductionSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InductionSumsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await expect(report).toContainText("New sum = 36. Target = 36.");
  await tap("Use the previous term again");
  await expect(report).toContainText("New sum = 32. Target = 36.");
  await visit(6);
  await tap("Omit the lower-limit correction");
  await touch(390);
  await expect(report).toContainText("Index 9. Claim minus sum = 3. Base fails.");
  await visit(11);
  await tap("Miss the factor of three");
  await expect(report).toContainText("New bracket = 3. Target = 5.");
  await visit(16);
  await expect(report).toContainText("Updated = 119. Target = 119.");
  await tap("Keep the old factorial");
  await expect(report).toContainText("Updated = 47. Target = 119.");
  await visit(21);
  await tap("Forget to double the new numerator");
  await expect(report).toContainText("New numerator = 11. Required = 12. Common denominator = 40.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1InductionPrincipleDeck,"The principle of mathematical induction · 1",[
  [1,[6,1,2],/Index 6 follows. Bases = 3. Step = 1/],
  [6,[6,1,2],/Added = 12. Total = 48. One tile short/],
  [11,[6,1,2],/Added = 12. Total = 54. Target = 56/],
  [16,[6,1,2],/Index 6. Difference = 0. All displayed cases agree/],
  [21,[6,1,2],/Index 6 follows. Bases = 1, 2. Step = 2/]
]);

test("9231 FP1 7.1 touch tracks the base, a missing corner, a repeated addend and an uncovered parity",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1InductionPrincipleDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1InductionPrincipleDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-proof-report]");
  await visit(1);
  await expect(report).toContainText("Index 0 follows.");
  await tap("Start at index three");
  await expect(report).toContainText("Index 0 is not established.");
  await touch(220);
  await expect(report).toContainText("Index 4 follows.");
  await visit(6);
  await expect(lab.locator('[data-tile="extra"]')).toHaveCount(7);
  await tap("Leave the corner empty");
  await expect(lab.locator('[data-tile="gap"]')).toHaveCount(1);
  await expect(report).toContainText("Total = 15. One tile short.");
  await visit(11);
  await tap("Repeat the old last term");
  await expect(report).toContainText("Total = 28. Target = 30.");
  await visit(16);
  await touch(305);
  await expect(report).toContainText("Index 6. Difference = 2.");
  await tap("Correct for the change after four");
  await expect(report).toContainText("All displayed cases agree.");
  await visit(21);
  await expect(report).toContainText("Index 6 is not established.");
  await tap("Prove a second starting case");
  await expect(report).toContainText("Index 6 follows.");
  await expect(lab.locator('[data-reached="true"]')).toHaveCount(9);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1MixedVectorsDeck,"Mixed examination problems · 1",[
  [1,[6,1,1,2],/Area = 5.6569. H = \(1.5, 1, 0.5\). Squared distance = 0.5/],
  [6,[6,1,1,2],/No common point/],
  [11,[6,1,1,2],/s = -1, P = \(-2, 1, 3\)/],
  [16,[6,1,1,2],/PQ · u = 3, PQ · v = 6. Squared length = 21/],
  [21,[6,1,1,2],/Lines are skew. Squared length = 0.5/]
]);

test("9231 FP1 6.10 touch changes the number of intersections and verifies a brace and parallel separation",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1MixedVectorsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1MixedVectorsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  await touch(220);
  await tap("Double AC");
  await expect(report).toContainText("Area = 5.6569");
  await visit(6);
  await expect(report).toContainText("Unique point P = (0, 2, 1)");
  await tap("Use x − z");
  await expect(report).toContainText("No common point");
  await tap("Decrease constant");
  await tap("Decrease constant");
  await expect(report).toContainText("share the entire line");
  await visit(11);
  await tap("Decrease slope");
  await tap("Decrease slope");
  await expect(report).toContainText("Line contained");
  await tap("Raise A");
  await expect(report).toContainText("Parallel and disjoint");
  await visit(16);
  await tap("Increase s");
  await tap("Decrease t");
  await expect(report).toContainText("PQ · u = 0, PQ · v = 0. Squared length = 3");
  await visit(21);
  await tap("Decrease coefficient");
  await expect(report).toContainText("parallel. Squared length = 4.5");
  await tap("Shift B along y");
  await tap("Increase coefficient");
  await expect(report).toContainText("intersecting. Squared length = 0");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1CommonPerpendicularDeck,"The common perpendicular · 1",[
  [1,[6,1,1,2],/PQ · u = 1, PQ · v = 0/],
  [6,[6,1,1,2],/PQ · u = 4, PQ · v = 5/],
  [11,[6,1,1,2],/PQ · u = 1.6667, PQ · v = 2.3333/],
  [16,[6,1,1,2],/X = \(1, 2, -1\). d · u = 0, d · v = 0/],
  [21,[6,1,1,2],/PQ · u = -1, PQ · v = 0/]
]);

test("9231 FP1 6.9 touch constructs the two feet independently, extends the join and tests uniqueness",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1CommonPerpendicularDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1CommonPerpendicularDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  await touch(220);
  await tap("Increase s");
  await tap("Increase t");
  await expect(report).toContainText("Both conditions hold. P = (3, 1, 1), Q = (3, 1, 4)");
  await visit(6);
  await tap("Increase s");
  await tap("Decrease t");
  await expect(report).toContainText("Both conditions hold. P = (2, 1, 0), Q = (3, 0, 1)");
  await visit(11);
  await tap("Increase s numerator");
  await tap("Decrease t numerator");
  await expect(report).toContainText("Both conditions hold. P = (1.6667, 0.6667, 0)");
  await expect(report).toContainText("Length = 2.3094");
  await visit(16);
  await tap("Increase line parameter");
  await expect(report).toContainText("X = (3, 0, 1)");
  await tap("Reverse direction");
  await expect(svg.locator("[data-vertex=X]")).toHaveCount(1);
  await visit(21);
  await expect(report).toContainText("Both conditions hold");
  await tap("Turn second line along y");
  await expect(report).toContainText("Adjust the join");
  await tap("Decrease s");
  await tap("Decrease s");
  await expect(report).toContainText("Both conditions hold");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SkewDistanceDeck,"Shortest distance between skew lines · 1",[
  [1,[6,1,1,2],/AB · n = 1. Distance = 1. Lines are skew/],
  [6,[6,1,1,2],/n = \(-1, 1, -1\). n · u = 0, n · v = 0/],
  [11,[6,1,1,2],/AB · n = -3. Distance = 1.7321/],
  [16,[6,1,1,2],/PQ = 2.2361. PQ · n = 3. Distance = 1.7321/],
  [21,[6,1,1,2],/Distance = 2.2361. Lines are parallel/]
]);

test("9231 FP1 6.8 touch moves both endpoints independently and distinguishes the two zero gaps",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SkewDistanceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SkewDistanceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  await touch(220);
  await tap("Decrease lift");
  await tap("Decrease lift");
  await expect(report).toContainText("Distance = 0. Lines are intersecting");
  await expect(svg.locator("[data-vertex=Q]")).toHaveCount(0);
  await visit(6);
  await tap("Swap the order");
  await expect(report).toContainText("n = (-2, 2, -1)");
  await visit(11);
  await tap("Reverse v");
  await expect(report).toContainText("AB · n = -4. Distance = 2.3094");
  await visit(16);
  await expect(report).toContainText("PQ = 4.1231");
  await tap("Decrease s");
  await tap("Decrease s");
  await tap("Increase t");
  await expect(report).toContainText("PQ = 1.7321. PQ · n = 3. Distance = 1.7321");
  await visit(21);
  for(let i=0;i<3;i++)await tap("Increase offset");
  await expect(report).toContainText("Distance = 0. Lines are coincident");
  await tap("Lift second line by two");
  await expect(report).toContainText("Distance = 2. Lines are parallel");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1ProjectionFeetDeck,"Perpendicular distances and projections · 1",[
  [1,[6,1,1,2],/PQ · u = 18. Length PQ = 6.4031/],
  [6,[6,1,1,2],/Area = 8.9443. Height = 2.2361/],
  [11,[6,1,1,2],/x \+ 2y \+ 2z = 3. Q is the foot/],
  [16,[6,1,1,2],/Signed component = -0.6667. Distance = 0.6667/],
  [21,[6,1,1,2],/H = \(3, 0, 1\). Reflection Q = \(3, 0, 1\)/]
]);

test("9231 FP1 6.7 touch locates both feet, rescales an equation and moves a mirror",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1ProjectionFeetDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1ProjectionFeetDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  await touch(220);
  await tap("Increase s");
  await expect(report).toContainText("PQ · u = 0. Length PQ = 2.2361");
  await tap("Shift P back two steps");
  await expect(report).toContainText("PQ · u = 18");
  await visit(6);
  await tap("Double the base");
  await expect(report).toContainText("Area = 8. Height = 2");
  await visit(11);
  await tap("Decrease t");
  await expect(report).toContainText("Q is the foot");
  await tap("Reverse normal");
  await expect(report).toContainText("Q is off the plane");
  await visit(16);
  await tap("Multiply equation by −2");
  await expect(report).toContainText("Signed component = -2. Distance = 2");
  for(let i=0;i<3;i++)await tap("Decrease x");
  await expect(svg.locator("[data-vertex=H]")).toHaveCount(0);
  await visit(21);
  await tap("Use x − y = 3");
  await expect(report).toContainText("Reflection Q = (2, 1, 1)");
  await tap("Decrease offset");
  await expect(svg.locator("[data-vertex=Q]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SpaceAnglesDeck,"Angles between lines and planes · 1",[
  [1,[6,1,1,2],/Arrow angle = 135.0°. Line angle = 45.0°/],
  [6,[6,1,1,2],/Angle to normal line = 45.0°. Inclination = 45.0°/],
  [11,[6,1,1,2],/Dot product = -1. Plane angle = 45.0°/],
  [16,[6,1,1,2],/Inclination = 45.0°/],
  [21,[6,1,1,2],/Squared sine = 1\/2. Inclination = 45.0°/]
]);

test("9231 FP1 6.6 touch checks supplements, complements, both limits and both solutions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SpaceAnglesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SpaceAnglesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("Arrow angle = 135.0°. Line angle = 45.0°");
  await tap("Reverse second arrow");
  await expect(report).toContainText("Arrow angle = 45.0°. Line angle = 45.0°");
  await visit(6);
  await tap("Reverse the normal");
  await expect(report).toContainText("Angle to normal line = 26.6°. Inclination = 63.4°");
  await visit(11);
  await tap("Reverse second normal");
  await expect(report).toContainText("Dot product = 1. Plane angle = 45.0°");
  await visit(16);
  await tap("Decrease parameter");
  await expect(report).toContainText("Inclination = 90.0°");
  await tap("Exchange x and z");
  await expect(report).toContainText("Inclination = 0.0°");
  await visit(21);
  await tap("Increase parameter");
  await expect(report).toContainText("Inclination = 45.0°");
  for(let i=0;i<4;i++)await tap("Decrease parameter");
  await expect(report).toContainText("Squared sine = 4/8. Inclination = 45.0°");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1IntersectionsDeck,"Intersections of lines and planes · 1",[
  [1,[6,1,1,2],/Coordinate sum = 1. Off the plane. Crossing at s = -2/],
  [6,[6,1,1,2],/one point. s = -1, P = \(0, -1, 1\)/],
  [11,[6,1,1,2],/x \+ z = 1.5. Planes are parallel and distinct/],
  [16,[6,1,1,2],/Direction = \(-1, 1, -1\). x \+ y = 3, y \+ z = 4/],
  [21,[6,1,1,2],/one line. z = 1. Direction = \(1, -1, 0\)/]
]);

test("9231 FP1 6.5 touch changes an intersection from a line to a plane and then to no common points",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1IntersectionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1IntersectionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  await touch(220);
  await tap("Increase s");
  await expect(report).toContainText("On the plane");
  await tap("Reverse direction");
  await expect(report).toContainText("Crossing at s = -2");
  await visit(6);
  await expect(report).toContainText("contained in the plane");
  await tap("Increase offset");
  await expect(report).toContainText("parallel and disjoint");
  await tap("Add a vertical step");
  await expect(report).toContainText("P = (0, -1, 1)");
  await visit(11);
  await tap("Decrease offset");
  await tap("Use multiplier −2");
  await expect(report).toContainText("Planes are coincident");
  await expect(svg.locator("polygon")).toHaveCount(1);
  await visit(16);
  await tap("Swap normal order");
  await expect(report).toContainText("Direction = (-1, 1, -1)");
  await visit(21);
  await tap("Raise constant by one");
  await expect(report).toContainText("one line. z = 0");
  await tap("Decrease coefficient");
  await tap("Decrease coefficient");
  await expect(report).toContainText("coincident");
  await tap("Raise constant by one");
  await expect(report).toContainText("parallel and distinct");
  await expect(svg.locator("polygon")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1PlaneEquationsDeck,"Equations of planes · 1",[
  [1,[6,1,1,2],/d = -4. Normal = \(-2, 1, -2\)/],
  [6,[6,1,1,2],/x \+ 2y − z = 5. Off the plane/],
  [11,[6,1,1,2],/P = \(2, 1, 3\). x − y \+ z = 4/],
  [16,[6,1,1,2],/AB × AC = \(1, -1, 1\). Plane constant = 2/],
  [21,[6,1,1,2],/P = \(1, 1, 3\). 2x − y \+ z = 4/]
]);

test("9231 FP1 6.4 touch moves in two independent directions and restores a plane from a line",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1PlaneEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1PlaneEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  await touch(220);
  await expect(lab.getByRole("slider").first()).toHaveValue("6");
  await tap("Reverse normal");
  await expect(report).toContainText("d = -4");
  await visit(6);
  await tap("Increase height");
  await expect(report).toContainText("On the plane");
  await tap("Increase y by one");
  await expect(report).toContainText("Off the plane");
  await visit(11);
  await tap("Decrease s");
  await tap("Increase t");
  await expect(report).toContainText("P = (2, 0, 2)");
  await visit(16);
  await tap("Decrease height");
  await tap("Shift C along y");
  await expect(report).toContainText("No unique plane");
  await expect(svg.locator("polygon")).toHaveCount(0);
  await tap("Increase height");
  await expect(svg.locator("polygon")).toHaveCount(1);
  await visit(21);
  await tap("Increase x");
  await tap("Decrease y");
  await expect(report).toContainText("P = (3, -2, -4)");
  await expect(button(lab,"Increase x")).toBeDisabled();
  await expect(button(lab,"Decrease y")).toBeDisabled();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1SpaceLinesDeck,"Lines in three dimensions · 1",[
  [1,[6,1,1,2],/P = \(5, 1, 0\). Distance from A = 4.899/],
  [6,[6,1,1,2],/B lies off the line/],
  [11,[6,1,1,2],/AB = \(-2, -4, -4\). Lines are parallel/],
  [16,[6,1,1,2],/P = \(-1, -3, -2\), Q = \(3, 5, 0\)/],
  [21,[6,1,1,2],/Vertical gap = 4. Lines are skew/]
]);

test("9231 FP1 6.3 touch distinguishes points, parallel lines and a crossing in projection",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1SpaceLinesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1SpaceLinesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  await touch(220);
  await expect(lab.getByRole("slider").first()).toHaveValue("6");
  await tap("Reverse direction");
  await expect(report).toContainText("P = (-1, -2, 3)");
  await visit(6);
  await expect(report).toContainText("Target reached");
  await tap("Raise target y");
  await expect(report).toContainText("B lies off the line");
  await visit(11);
  await tap("Decrease offset");
  await tap("Reverse second direction");
  await expect(report).toContainText("Lines are coincident");
  await visit(16);
  await tap("Increase first parameter");
  await expect(report).toContainText("Same point");
  await expect(svg.locator("[data-vertex=Q]")).toHaveCount(0);
  await tap("Use t = 1");
  await expect(report).toContainText("Different points");
  await visit(21);
  await tap("Decrease lift");
  await expect(report).toContainText("Vertical gap = 0. Lines are intersecting");
  await tap("Reverse z of v");
  await expect(report).toContainText("Vertical gap = 2. Lines are skew");
  await tap("Increase lift");
  await tap("Increase lift");
  await expect(report).toContainText("Lines are intersecting");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1VectorProductDeck,"Vector product and geometrical applications · 1",[
  [1,[6,1,1,2],/Product = \(0, -2, -1\). Magnitude = 2.2361/],
  [6,[6,1,1,2],/Product = \(-4, -1, -6\)/],
  [11,[6,1,1,2],/Unit normal = \(-0.5774, 0.5774, -0.5774\)/],
  [16,[6,1,1,2],/Area = 7.5 square units. Height = 5/],
  [21,[6,1,1,2],/Product = \(0, 4, -4\). Area = 5.6569/]
]);

test("9231 FP1 6.2 touch reverses the product, shears a panel and collapses the normal",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1VectorProductDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1VectorProductDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  const x=await svg.locator("[data-vertex=A] circle").getAttribute("cx");
  await touch(220);
  await expect(svg.locator("[data-vertex=A] circle")).not.toHaveAttribute("cx",x!);
  await tap("Reverse order");
  await expect(report).toContainText("Product = (0, 0, -1)");
  await visit(6);
  await tap("Reverse z of B");
  await expect(report).toContainText("Product = (-1, -1, -3)");
  await visit(11);
  await tap("Choose other side");
  await expect(report).toContainText("Unit normal = (-0.6667, 0.6667, 0.3333)");
  await visit(16);
  await tap("Decrease shear");
  await expect(report).toContainText("Area = 15");
  await tap("Use triangle");
  await expect(report).toContainText("Area = 7.5");
  await expect(svg.locator("polygon")).toHaveAttribute("points",/^\S+ \S+ \S+$/);
  await visit(21);
  await tap("Decrease height");
  await tap("Decrease height");
  await expect(report).toContainText("No unique normal");
  await expect(svg.locator("[data-vertex=N]")).toHaveCount(0);
  await tap("Tilt out of xy-plane");
  await tap("Decrease height");
  await expect(report).toContainText("Product = (0, 2, -2)");
  await expect(svg.locator("[data-vertex=N]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(fp1VectorBasicsDeck,"Vector fundamentals and scalar product · 1",[
  [1,[6,1,1,2],/BA = \(-3, 4, -3\). Length = 5.831/],
  [6,[6,1,1,2],/Length = 6. Unit vector = \(-0.3333, 0.6667, -0.6667\)/],
  [11,[6,1,1,2],/Scalar product = -1. Obtuse angle/],
  [16,[6,1,1,2],/Scalar product = 3. Acute angle/],
  [21,[6,1,1,2],/Signed component = 0. H = \(0, 0, 0\)/]
]);

test("9231 FP1 6.1 touch moves endpoints and turns a projection without changing the calculation",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(fp1VectorBasicsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(fp1VectorBasicsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-space-report]");
  await visit(1);
  const x=await svg.locator("[data-vertex=A] circle").getAttribute("cx");
  await touch(220);
  await expect(svg.locator("[data-vertex=A] circle")).not.toHaveAttribute("cx",x!);
  await tap("Increase shift");
  await expect(report).toContainText("AB = (3, -4, 3)");
  await tap("Reverse AB");
  await expect(report).toContainText("BA = (-3, 4, -3)");
  await visit(6);
  await tap("Decrease factor");
  await expect(report).toContainText("Length = 6.");
  await visit(11);
  await tap("Reflect B in y = 0");
  await expect(report).toContainText("Right angle");
  await visit(16);
  await tap("Increase parameter");
  await tap("Increase parameter");
  await expect(report).toContainText("Scalar product = 0");
  await visit(21);
  await tap("Reverse axis");
  await tap("Turn right");
  await expect(report).toContainText("Signed component = -2. H = (1.3333, 0.6667, 1.3333)");
  for(let i=0;i<3;i++)await tap("Decrease parameter");
  await expect(report).toContainText("Signed component = 0. H = (0, 0, 0)");
  await expect(svg.locator("[data-vertex=H]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1DrivingPowerDeck,"Question 1 of 28",[
  [1,[6,1,1,2],/Elapsed time = 50 s. Average power = 4.8 kW/],
  [6,[6,1,1,2],/Driving force = 2400 N. Power = 43.2 kW/],
  [11,[6,1,1,2],/Coast. Driving force = 0 N/],
  [16,[6,1,1,2],/Acceleration = 1.833 m\/s². Net power = 33 kW/],
  [21,[6,1,1,2],/Acceleration = 2.222 m\/s². Net power = 48 kW/]
]);

test("9709 M1 5.5 touch changes the averaging interval, drive law, grade and resistance",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1DrivingPowerDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1DrivingPowerDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("Add 10 s pause");
  await expect(report).toContainText("Average power = 2.4 kW. Running average = 3 kW");
  await visit(6);
  await touch(390);
  await expect(svg.locator("[data-force-point]")).toHaveAttribute("data-force-point","800");
  await tap("Hold force fixed");
  await expect(report).toContainText("Power = 36 kW");
  await visit(11);
  await tap("Downhill");
  await touch(220);
  await expect(svg.locator("[data-drive]")).toHaveAttribute("data-drive","Coast");
  await touch(390);
  await expect(report).toContainText("Brake. Driving force = -600 N");
  await visit(16);
  await tap("Triple resistance");
  await expect(report).toContainText("Steady.");
  await touch(390);
  await expect(report).toContainText("Acceleration = -0.5 m/s²");
  await visit(21);
  await tap("Downhill");
  await expect(report).toContainText("Acceleration = 2 m/s². Net power = 24 kW");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1EnergyStagesDeck,"Carry kinetic energy between two stages",[
  [1,[6,1,1,2],/Run-out. Speed = 6.325 m\/s. KE = 80 J. Resistance loss = 120 J/],
  [6,[6,1,1,2],/Run-out. Speed = 4.472 m\/s. KE = 20 J/],
  [11,[6,1,1,2],/Turn. Speed = 0 m\/s. KE = 0 J. Resistance loss = 90 J/],
  [16,[6,1,1,2],/Taut string. Speed = 4.359 m\/s. KE = 76 J/],
  [21,[6,1,1,2],/Slack string. Speed = 2.828 m\/s. KE = 16 J. Impact loss = 8 J/]
]);

test("9709 M1 5.4 touch crosses a surface boundary, reverses on a slope and drops a load",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1EnergyStagesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1EnergyStagesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("Stopped. Speed = 0 m/s. KE = 0 J. Resistance loss = 80 J");
  await visit(6);
  await tap("Rougher second patch");
  await expect(report).toContainText("KE = 40 J");
  await visit(11);
  await expect(svg.locator("[data-stage]")).toHaveAttribute("data-stage","Turn");
  await touch(390);
  await expect(report).toContainText("KE = 80 J. Resistance loss = 80 J");
  await visit(16);
  await tap("Move 1 kg to B");
  await expect(report).toContainText("Net GPE released = 80 J");
  await visit(21);
  await expect(svg.locator("[data-stage]")).toHaveAttribute("data-stage","Taut string");
  await tap("Double drop");
  await tap("Double resistance");
  await touch(220);
  await expect(report).toContainText("Slack string. Speed = 2.828 m/s. KE = 16 J. Impact loss = 8 J");
  await touch(390);
  await expect(report).toContainText("Speed = 0 m/s. KE = 0 J. Impact loss = 8 J");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1WorkEnergyDeck,"Question 1 of 21",[
  [1,[6,1,1,2],/Final KE = 36 J. Travel = 4 m. Net work = 0 J/],
  [6,[6,1,1,2],/Speed = 8.124 m\/s. Final KE = 66 J/],
  [11,[6,1,1,2],/Final KE = 168 J. Height change = 3 m/],
  [16,[6,1,1,2],/Final KE = 190 J. Travel = 10 m/],
  [21,[6,1,1,2],/Final KE = 52 J. Travel = 10 m/]
]);

test("9709 M1 5.3 touch compares two smooth paths and detects a cart stopping short",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1WorkEnergyDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1WorkEnergyDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await touch(50);
  await tap("Double resistance");
  await expect(report).toContainText("Travel = 3 m. Net work = -36 J");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("Final KE = 75 J");
  await tap("Straight path");
  await expect(report).toContainText("Final KE = 50 J");
  await touch(390);
  await expect(report).toContainText("Speed = 10 m/s");
  await tap("Straight path");
  await expect(report).toContainText("Speed = 10 m/s");
  await visit(11);
  await touch(390);
  await expect(report).toContainText("Stops short. Speed = 0 m/s");
  await tap("Launch at 12 m/s");
  await expect(svg.locator("[data-motion]")).toHaveAttribute("data-motion","Moving");
  await visit(16);
  await tap("Show coefficient");
  await expect(svg).toContainText("μ = 0.15");
  await visit(21);
  await touch(50);
  await expect(report).toContainText("Stops short. Speed = 0 m/s. Final KE = 0 J. Travel = 2 m");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1KineticPotentialDeck,"Question 1 of 29",[
  [1,[6,1,1,2],/Initial KE = 32 J. Final KE = 72 J. Change = 40 J/],
  [6,[6,1,1,2],/Final KE = 72 J. Change = 0 J/],
  [11,[6,1,1,2],/Speed = 4.243 m\/s. Velocity = -4.243 m\/s/],
  [16,[6,1,1,2],/Initial GPE = 120 J. Final GPE = -120 J/],
  [21,[6,1,1,2],/KE = 32 J. GPE = 0 J. Total = 32 J/]
]);

test("9709 M1 5.2 touch moves a datum and compares a reversal with a loss of kinetic energy",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1KineticPotentialDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1KineticPotentialDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("Move left");
  await expect(report).toContainText("Final KE = 64 J");
  await visit(6);
  await touch(50);
  await expect(report).toContainText("Change = -36 J");
  await visit(11);
  await tap("Move left");
  await expect(report).toContainText("Speed = 6 m/s. Velocity = -6 m/s");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("Initial GPE = 60 J. Final GPE = 180 J. Change = 120 J");
  await touch(390);
  await expect(svg.locator("[data-datum]")).toHaveAttribute("data-datum","12");
  await expect(report).toContainText("Initial GPE = -180 J. Final GPE = -60 J. Change = 120 J");
  await tap("Reverse journey");
  await expect(report).toContainText("Change = -120 J");
  await visit(21);
  await tap("Raise datum");
  await expect(report).toContainText("KE = 16 J. GPE = 20 J. Total = 36 J");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1WorkByForcesDeck,"Question 1 of 30",[
  [1,[6,1,1,2],/Zero work = 0 J. Parallel component = 0 N/],
  [6,[6,1,1,2],/Positive work = 150 J/],
  [11,[6,1,1,2],/Negative work = -180 J. Distance = 18 m/],
  [16,[6,1,1,2],/Positive work = 200 J. Height change = -4 m/],
  [21,[6,1,1,2],/Negative work = -30 J. Pull = 90 J. Resistance = -120 J/]
]);

test("9709 M1 5.1 touch retraces the route and separates resistance from a constant force",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1WorkByForcesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1WorkByForcesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await touch(220);
  await expect(svg.locator("[data-sign]")).toHaveAttribute("data-sign","Zero");
  await touch(390);
  await expect(report).toContainText("Negative work = -120 J");
  await tap("No displacement");
  await expect(report).toContainText("Zero work = 0 J");
  await visit(6);
  await tap("Pull at 60°");
  await expect(report).toContainText("Positive work = 50 J");
  await visit(11);
  await touch(390);
  await expect(report).toContainText("Displacement = 0 m. Loss = 60 J");
  await tap("Double route");
  await expect(report).toContainText("Displacement = 0 m. Loss = 120 J");
  await visit(16);
  await tap("Go downhill");
  await expect(report).toContainText("Positive work = 120 J");
  await visit(21);
  await tap("Incline pull");
  await tap("Raise resistance");
  await expect(report).toContainText("Negative work = -40 J");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1PulleyModelsDeck,"Question 1 of 37",[
  [1,[6,1,1,2],/B descends. Acceleration = 1.765 m\/s². T = 82.353 N/],
  [6,[6,1,1,2],/B speeds up. Acceleration = 1.667 m\/s²/],
  [11,[6,1,1,2],/Constant speed. Acceleration = 0 m\/s². T = 40 N/],
  [16,[6,1,1,2],/Landing speed = 4.637 m\/s. Time = 0.527 s/],
  [21,[6,1,1,2],/Taut. A speed = 3.75 m\/s/]
]);

test("9709 M1 4.5 touch tests the friction threshold and replays the change at landing",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1PulleyModelsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1PulleyModelsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("Add 3 kg to A");
  await expect(report).toContainText("B rises");
  await visit(6);
  await tap("Double A mass");
  await expect(report).toContainText("Constant speed");
  await touch(50);
  await expect(report).toContainText("B slows");
  await tap("B moving down");
  await expect(report).toContainText("Balance");
  await visit(11);
  await tap("Rough slope");
  await touch(220);
  await expect(report).toContainText("Balance");
  await visit(16);
  await tap("Move 1 kg to B");
  await expect(report).toContainText("Acceleration = 5 m/s²");
  await visit(21);
  await touch(50);
  await expect(svg.locator("[data-string]")).toHaveAttribute("data-string","taut");
  await tap("Landing");
  await expect(report).toContainText("Slack. A speed = 2.5 m/s");
  await tap("Play motion");
  await expect(svg.locator("[data-string]")).toHaveAttribute("data-string","taut");
  await expect(report).toContainText("Slack. A speed = 0 m/s. A rise = 1.563 m. B fall = 1.25 m. T = 0 N.");
  await tap("Move 1 kg to B");
  await tap("Double drop");
  await tap("Highest point");
  await expect(report).toContainText("A rise = 3.75 m");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1StraightConnectionsDeck,"Question 1 of 27",[
  [1,[6,1,1,2],/Tension. Force on B = 6.857 N/],
  [6,[6,1,1,2],/Tension. Force on B = 6.667 N/],
  [11,[6,1,1,2],/Tension. Force on B = 2 N. Common acceleration = -2 m\/s²/],
  [16,[6,1,1,2],/Zero force. Force on B = 0 N. Common acceleration = 5 m\/s²/],
  [21,[6,1,1,2],/Compression. Force on B = -1.333 N/]
]);

test("9709 M1 4.4 touch compares rope slack, equal free accelerations and bar thrust",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1StraightConnectionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1StraightConnectionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  const link=svg.locator("[data-link]");
  await visit(1);
  await touch(50);
  await expect(link).toHaveAttribute("data-link","Zero force");
  await visit(6);
  await tap("More resistance on B");
  await expect(report).toContainText("Force on B = 8 N");
  await visit(11);
  await expect(link).toHaveAttribute("data-link","Compression");
  await touch(50);
  await expect(link).toHaveAttribute("data-link","Tension");
  await visit(16);
  await expect(link).toHaveAttribute("data-link","Zero force");
  await tap("Double rear drive");
  await expect(link).toHaveAttribute("data-link","Compression");
  await touch(220);
  await expect(link).toHaveAttribute("data-link","Zero force");
  await visit(21);
  await expect(report).toContainText("Slack rope. Force on B = 0 N. A acceleration = -3 m/s². B acceleration = -1 m/s²");
  await tap("Rigid bar");
  await expect(link).toHaveAttribute("data-link","Compression");
  await expect(report).toContainText("Common acceleration = -2.333 m/s²");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1RoughInclineDeck,"Question 1 of 34",[
  [1,[6,1,1,2],/Down slope = 50 N. Into plane = 86.603 N/],
  [6,[6,1,1,2],/Signed friction = 22.5 N. Acceleration = -3.5 m\/s²/],
  [11,[6,1,1,2],/Acceleration = 4 m\/s²/],
  [16,[6,1,1,2],/R = 50 N. Signed friction = -25 N/],
  [21,[6,1,1,2],/Slides back/]
]);

test("9709 M1 4.3 touch compares sliding signs, loss of contact and static balance",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1RoughInclineDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1RoughInclineDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await touch(50);
  await expect(report).toContainText("Down slope = 0 N");
  await visit(6);
  await tap("Slide down");
  await expect(svg.locator("[data-friction]")).toHaveAttribute("data-friction","10");
  await visit(11);
  await tap("Slide down");
  await expect(svg).toContainText("P + f");
  await expect(report).toContainText("Acceleration = 6 m/s²");
  await visit(16);
  await touch(390);
  await expect(report).toContainText("Contact lost");
  await tap("Press inwards");
  await expect(report).toContainText("R = 68 N");
  await visit(21);
  await tap("Test at rest");
  await expect(report).toContainText("Slides back");
  await touch(220);
  await expect(report).toContainText("Limiting balance");
  await touch(390);
  await expect(report).toContainText("Remains at rest. R = 40 N. Signed friction = 30 N");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1VerticalLiftDeck,"Question 1 of 21",[
  [1,[11,1,1,2],/Reaction = 900 N/],
  [6,[11,1,1,2],/Velocity after 1 s = -5.5 m\/s/],
  [11,[11,1,1,2],/Load acceleration = 8.333 m\/s²/],
  [16,[11,1,1,2],/Contact lost. Gap = 0.5 m/],
  [21,[11,1,1,2],/Braking. Displacement = -53 m/]
]);

test("9709 M1 4.2 touch distinguishes free fall from separation and tests braking on descent",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1VerticalLiftDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1VerticalLiftDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("Moving down");
  await expect(report).toContainText("Reaction = 400 N");
  await visit(6);
  await tap("Start downwards");
  await expect(report).toContainText("Speed increasing");
  await visit(11);
  await tap("60 kg load");
  await expect(report).toContainText("Load acceleration = -1.667 m/s²");
  await visit(16);
  const gap=svg.locator("[data-gap]");
  await expect(gap).toHaveAttribute("data-gap","0");
  await expect(report).toContainText("Zero reaction");
  await touch(390);
  await expect(gap).toHaveAttribute("data-gap","0.25");
  await tap("Wait 1 second");
  await expect(gap).toHaveAttribute("data-gap","1");
  await visit(21);
  await tap("Descend");
  await tap("Double acceleration");
  await touch(333);
  await expect(report).toContainText("Reaction = 600 N");
  await expect(report).toContainText("Braking");
  await touch(390);
  await expect(report).toContainText("At rest. Displacement = -54 m");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1ResultantAccelerationDeck,"Question 1 of 24",[
  [1,[9,1,1,2],/Weight = 120 N/],
  [6,[9,1,1,2],/Resultant = -2 N. Acceleration = -0.5 m\/s²/],
  [11,[9,1,1,2],/Resistance = 3 N/],
  [16,[9,1,1,2],/Speed after 1 s = 8.5 m\/s/],
  [21,[9,1,1,2],/s = 64.125 m/]
]);

test("9709 M1 4.1 touch reverses the axis and tests the limit of a passive resistance",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1ResultantAccelerationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1ResultantAccelerationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("Add 2 kg");
  await expect(report).toContainText("Weight = 100 N");
  await visit(6);
  await tap("Left positive");
  await expect(report).toContainText("Acceleration = -3 m/s²");
  await expect(svg).toContainText("Speed increasing");
  await visit(11);
  await touch(390);
  await expect(report).toContainText("Resistance = 0 N");
  await tap("Double drive");
  await expect(report).toContainText("Impossible with resistance alone");
  await expect(svg).toContainText("Extra forward force needed: 6 N");
  await visit(16);
  await tap("Halve initial speed");
  await expect(report).toContainText("Speed after 1 s = 6 m/s");
  await visit(21);
  await touch(390);
  const motion=lab.locator("[data-motion-report]");
  await expect(motion).toContainText("v = 0 m/s · s = 36 m");
  await tap("Triple drive");
  await expect(motion).toContainText("v = 24 m/s · s = 108 m");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1SuccessiveImpactsDeck,"Question 1 of 22",[
  [1,[5,1,1,2],/B between contacts = 8 m\/s/],
  [6,[5,1,1,2],/Second impact at 3 s/],
  [11,[5,1,1,2],/Then B = 0 m\/s and C = 0 m\/s/],
  [16,[5,1,1,2],/Next contact after 4 more s/],
  [21,[5,1,1,2],/Total = 16 kg m\/s/]
]);

test("9709 M1 3.5 touch advances two impacts and freezes the next contact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1SuccessiveImpactsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1SuccessiveImpactsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-chain-report]");
  await visit(1);
  await touch(50);
  await tap("Run sequence");
  await expect(svg).toContainText("After A meets B");
  await tap("Pause");
  await tap("Second impact");
  await expect(svg).toContainText("B–C: 0 m");
  await tap("First impact");
  await expect(svg).toContainText("A–B: 0 m");
  await visit(6);
  await tap("Double gap");
  await expect(report).toContainText("Second impact at 6 s");
  await tap("C travels left");
  await expect(report).toContainText("Second impact at 3 s");
  await visit(11);
  await tap("Heavier C");
  await tap("End");
  await expect(svg).toContainText("A–B: 0 m · B–C: 0 m");
  await visit(16);
  await touch(390);
  await expect(svg).toContainText("Next contact");
  await tap("B leaves at 2 m/s");
  await expect(report).toContainText("No further catch");
  await visit(21);
  await tap("Double A mass");
  await expect(report).toContainText("Total = 16 kg m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1CollisionDataDeck,"Question 1 of 21",[
  [1,[6,1,1,2],/Contact in 8 s/],
  [6,[6,1,1,2],/Still closing. Opening rate = -1 m\/s/],
  [11,[6,1,1,2],/Momentum mismatch/],
  [16,[6,1,1,2],/Total before = 12 kg m\/s. Total after = 12/],
  [21,[6,1,1,2],/Strict upper bound = 1.333 m\/s/]
]);

test("9709 M1 3.4 touch separates momentum balance from a positive opening rate",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1CollisionDataDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1CollisionDataDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("Double gap");
  await expect(report).toContainText("Contact in 6 s");
  await touch(50);
  await expect(report).toContainText("No future contact");
  await visit(6);
  await tap("Send B left");
  await expect(report).toContainText("Opening rate = 1 m/s");
  await visit(11);
  await expect(report).toContainText("No positive opening rate");
  await tap("Add 2 m/s to B");
  await expect(report).toContainText("Momentum mismatch");
  await touch(220);
  await expect(report).toContainText("Both tests pass");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("No separation");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("No positive opening rate");
  await tap("Heavier B");
  await expect(report).toContainText("Strict upper bound = 0.333 m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1CoalescenceDeck,"Question 1 of 15",[
  [1,[5,1,1,2],/Common velocity = 4.5 m\/s/],
  [6,[5,1,1,2],/Common velocity = -2.25 m\/s. Moving left/],
  [11,[5,1,1,2],/Common velocity = 0 m\/s. At rest/],
  [16,[5,1,1,2],/A entered at 11 m\/s/],
  [21,[5,1,1,2],/Total after = 72 kg m\/s/]
]);

test("9709 M1 3.3 touch couples carts, cancels momentum and moves the mean marker",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1CoalescenceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1CoalescenceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-impact-report]"),mean=lab.locator("[data-mean]");
  await visit(1);
  await tap("Heavier B");
  await tap("After");
  await expect(report).toContainText("Common velocity = 3 m/s");
  await expect(svg.locator('[data-cart="A"]')).toHaveAttribute("transform","translate(246 0)");
  await expect(svg.locator('[data-cart="B"]')).toHaveAttribute("transform","translate(290 0)");
  await visit(6);
  await tap("Heavier B");
  await expect(report).toContainText("Moving left");
  await visit(11);
  await tap("Double B mass");
  await expect(report).toContainText("Moving left");
  await tap("Halve B speed");
  await touch(390);
  await expect(report).toContainText("At rest");
  await expect(svg.locator('[data-cart="A"]')).toHaveAttribute("transform","translate(198 0)");
  await visit(16);
  await tap("Faster A");
  await expect(report).toContainText("A entered at 11 m/s");
  await visit(21);
  await expect(mean).toHaveAttribute("data-mean","6");
  await tap("Triple A mass");
  await expect(mean).toHaveAttribute("data-mean","8");
  await tap("Triple B mass");
  await expect(mean).toHaveAttribute("data-mean","6");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1DirectCollisionsDeck,"Question 1 of 22",[
  [1,[5,1,1,2],/B leaves at 3.333 m\/s. Total before = 12/],
  [6,[5,1,1,2],/B leaves at 3.333 m\/s. Total before = 6/],
  [11,[5,1,1,2],/A entered at 10 m\/s/],
  [16,[5,1,1,2],/Mass of B = 4 kg/],
  [21,[5,1,1,2],/Final velocities: -1.8 and 5.4 m\/s/]
]);

test("9709 M1 3.2 touch runs a collision from approach to rebound and checks contact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1DirectCollisionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1DirectCollisionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-impact-report]");
  await visit(1);
  await tap("Run impact");
  await expect(svg.locator('[data-cart="A"]')).not.toHaveAttribute("transform","translate(90 0)");
  await tap("Pause");
  await tap("Contact");
  await expect(svg.locator('[data-cart="A"]')).toHaveAttribute("transform","translate(198 0)");
  await expect(svg.locator('[data-cart="B"]')).toHaveAttribute("transform","translate(242 0)");
  await tap("Heavier B");
  await expect(report).toContainText("B leaves at 4 m/s");
  await visit(6);
  await tap("Faster B");
  await touch(390);
  await expect(svg.locator("[data-total]")).toHaveAttribute("data-total","0");
  await visit(11);
  await tap("Before");
  await expect(svg).toContainText("Before impact");
  await tap("Raise entry speed");
  await expect(report).toContainText("A entered at 10 m/s");
  await visit(16);
  await tap("Heavier B");
  await expect(report).toContainText("Mass of B = 4 kg");
  await visit(21);
  await tap("After");
  await expect(report).toContainText("Final velocities: -2 and 4 m/s");
  await tap("Triple speed ratio");
  await expect(report).toContainText("Final velocities: -1.2 and 3.6 m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1SignedMomentumDeck,"Question 1 of 22",[
  [1,[3,1,1,2],/Velocity = 3 m\/s. Momentum = 12 kg m\/s/],
  [6,[3,1,1,2],/Mass = 1 kg. Velocity = -4 m\/s/],
  [11,[3,1,1,2],/Velocity = -6 m\/s. Momentum = -24 kg m\/s/],
  [16,[3,1,1,2],/Total = -3 kg m\/s/],
  [21,[3,1,1,2],/Total = 9 kg m\/s/]
]);

test("9709 M1 3.1 touch flips the axis, weighs blocks and balances two momenta",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1SignedMomentumDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1SignedMomentumDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  const arrow=svg.locator('[data-quantity="Momentum"] g');
  const before=await arrow.getAttribute("transform");
  await tap("Left positive");
  await expect(report).toContainText("Momentum = -10 kg m/s");
  await expect(arrow).toHaveAttribute("transform",before!);
  await visit(6);
  await tap("Double speed");
  await expect(report).toContainText("Momentum = 3 kg m/s");
  await visit(11);
  await touch(390);
  await expect(report).toContainText("Mass = 13 kg. Velocity = -0.923 m/s. Momentum = -12 kg m/s");
  await visit(16);
  await tap("Left positive");
  await expect(report).toContainText("Total = -18 kg m/s");
  await visit(21);
  const zero=svg.locator('[data-quantity="Total"] [data-null-arrow]');
  await expect(zero).toHaveCount(1);
  await tap("Lighter B");
  await expect(zero).toHaveCount(0);
  await touch(220);
  await expect(zero).toHaveCount(1);
  await expect(report).toContainText("Total = 0 kg m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1PiecewiseMotionDeck,"Question 1 of 28",[
  [1,[6,1,1,2],/Join at 4 s: 16 m and 8 m\/s/],
  [6,[6,1,1,2],/Stopping position = 60 m/],
  [11,[6,1,1,2],/Separation = 4 m/],
  [16,[6,1,1,2],/B moving time = 2 s/],
  [21,[6,1,1,2],/Separation = 16 m. Velocities: 6 and 6 m\/s/]
]);

test("9709 M1 2.5 touch changes the join and distinguishes a catch from matching velocities",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1PiecewiseMotionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1PiecewiseMotionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-motion-report]");
  await visit(1);
  await tap("Negative acceleration");
  await touch(390);
  await expect(report).toContainText("s = 40 m · v = 4 m/s");
  await visit(6);
  await expect(svg.locator("[data-motion-area]")).toHaveCount(3);
  await tap("Brake later");
  await expect(report).toContainText("Stopping position = 36 m");
  await visit(11);
  await tap("Send B forwards");
  await touch(390);
  await expect(report).toContainText("Same position");
  await visit(16);
  await tap("Accelerate B");
  await expect(report).toContainText("Same position. B moving time = 2 s");
  await touch(50);
  await expect(report).toContainText("B moving time = 0 s");
  await visit(21);
  await expect(report).toContainText("Same position");
  await touch(135);
  await expect(report).toContainText("Separation = 1 m. Velocities: 4 and 4 m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1VariableAccelerationDeck,"Question 1 of 40",[
  [1,[4,1,1,2],/Velocity = -3 m\/s. Acceleration = 6 m\/s²/],
  [6,[4,1,1,2],/Acceleration = 2 m\/s². Speed = 1 m\/s/],
  [11,[4,1,1,2],/Velocity change = 3 m\/s/],
  [16,[4,1,1,2],/Displacement = -1.667 m/],
  [21,[4,1,1,2],/Displacement = -2.333 m. Distance = 2.333 m/]
]);

test("9709 M1 2.4 touch tests a horizontal tangent, the two constants and sign reversals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1VariableAccelerationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1VariableAccelerationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-motion-report]");
  await visit(1);
  await expect(svg.locator("[data-tangent]")).toHaveCount(1);
  await tap("Remove linear term");
  await touch(220);
  await expect(report).toContainText("Velocity = 0 m/s. Acceleration = 0 m/s²");
  await visit(6);
  await tap("Reflect velocity");
  await expect(report).toContainText("v = 1 m/s. Acceleration = 0 m/s²");
  await visit(11);
  await tap("Start at 3 m/s");
  await expect(report).toContainText("v = -4 m/s. Velocity change = -4 m/s");
  await visit(16);
  await tap("Start at −4 m");
  await expect(report).toContainText("s = 8 m. Velocity = 10 m/s. Displacement = 12 m");
  await tap("Start at −2 m/s");
  await expect(report).toContainText("Displacement = 3 m");
  await visit(21);
  await touch(390);
  await expect(svg.locator("[data-motion-area]")).toHaveCount(3);
  await expect(report).toContainText("Distance = 4 m");
  await tap("Touch without turning");
  await expect(report).toContainText("Displacement = 5.333 m. Distance = 5.333 m");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1ConstantAccelerationDeck,"Question 1 of 30",[
  [1,[2,1,1,2],/v = -6 m\/s/],
  [6,[2,1,1,2],/s = -1 m/],
  [11,[2,1,1,2],/Stop at 3 s. Distance = 27 m/],
  [16,[2,1,1,2],/Displacement = -25 m/],
  [21,[2,1,1,2],/Valid times: 7 s. Reject -1 s/]
]);

test("9709 M1 2.3 touch switches direction, runs a launch and rejects a past crossing",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1ConstantAccelerationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1ConstantAccelerationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-motion-report]");
  await visit(1);
  await tap("Start left");
  await expect(report).toContainText("v = 2 m/s");
  await visit(6);
  await tap("Start at rest");
  await expect(report).toContainText("s = 25 m");
  await visit(11);
  await tap("Harder braking");
  await expect(report).toContainText("Stop at 2 s. Distance = 12 m");
  await visit(16);
  await expect(svg.locator("[data-travel]")).toHaveCount(0);
  await touch(50);
  await tap("Run flight");
  await expect(svg.locator("[data-height]")).not.toHaveAttribute("data-height","0");
  await tap("Pause flight");
  await touch(305);
  await expect(svg.locator('[data-travel="down"]')).toHaveCount(1);
  await tap("Positive down");
  await expect(svg.locator('[data-travel="down"]')).toHaveCount(1);
  await expect(report).toContainText("Displacement = -15 m");
  await visit(21);
  await expect(svg.locator("[data-target]")).toHaveCount(2);
  await tap("From platform");
  await tap("Ground target");
  await expect(svg.locator("[data-target]")).toHaveCount(1);
  await expect(report).toContainText("Reject -1 s before release");
  await touch(390);
  await expect(report).toContainText("h = 0 m");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1VelocityGraphsDeck,"Question 1 of 15",[
  [1,[2,1,1,2],/Acceleration = 2 m\/s²/],
  [6,[2,1,1,2],/Displacement = -12 m. Distance = 12 m/],
  [11,[2,1,1,2],/Distance = 11 m/],
  [16,[2,1,1,2],/Displacement = -2 m. Distance = 2 m/],
  [21,[2,1,1,2],/No single acceleration/]
]);

test("9709 M1 2.2 touch splits a signed area and corrects a five-point sketch",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1VelocityGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1VelocityGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-motion-report]");
  await visit(1);
  await tap("Steeper line");
  await expect(report).toContainText("Acceleration = -2 m/s²");
  await visit(6);
  await tap("Reverse motion");
  await expect(report).toContainText("Displacement = -18 m");
  await visit(11);
  await tap("Swap ends");
  await expect(report).toContainText("Displacement = 32 m");
  await visit(16);
  await touch(220);
  await expect(svg.locator("[data-motion-area]")).toHaveCount(1);
  await touch(390);
  await expect(svg.locator("[data-motion-area]")).toHaveCount(2);
  await expect(report).toContainText("Displacement = 0 m. Distance = 16 m");
  await visit(21);
  await tap("Keep accelerating");
  await expect(report).toContainText("Displacement = 18 m. Distance = 30 m");
  const sketch=lab.locator("details").filter({hasText:"Build a graph from instructions"});
  await sketch.locator("summary").tap();
  await tap("Check graph");
  await expect(sketch.getByRole("status")).toContainText("at 2 s");
  for(const [t,v] of [[2,6],[4,6],[6,-3]])await sketch.getByLabel("Velocity at "+t+" s").selectOption(String(v));
  await tap("Check graph");
  await expect(sketch.getByRole("status")).toContainText("All five points match");
  await expect(sketch.locator("svg")).toHaveAttribute("aria-label",/0, 6, 6, -3, 0/);
  await tap("Clear graph");
  await expect(sketch.getByLabel("Velocity at 6 s")).toHaveValue("0");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1PositionGraphsDeck,"Question 1 of 27",[
  [1,[2,1,1,2],/Displacement = -2 m.*Velocity = -1/],
  [6,[2,1,1,2],/Displacement = 4 m. Distance = 4 m/],
  [11,[2,1,1,2],/Corner: no single velocity/],
  [16,[2,1,1,2],/Mean velocity = 2 m\/s/],
  [21,[2,1,1,2],/Velocity = -1.5 m\/s/]
]);

test("9709 M1 2.1 touch runs a clock, changes coordinates and tests the two stationary cases",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1PositionGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1PositionGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-motion-report]");
  await visit(1);
  const point=svg.locator("[data-position]"),x=await point.getAttribute("cx");
  await tap("Move origin");
  await tap("Positive left");
  await expect(point).toHaveAttribute("cx",x!);
  await expect(report).toContainText("Displacement = -5 m");
  await touch(50);
  await tap("Run clock");
  await expect(report).toContainText("t = 1 s");
  await tap("Pause clock");
  await visit(6);
  await tap("Faster return");
  await expect(report).toContainText("Distance = 20 m");
  await visit(11);
  await touch(220);
  await expect(report).toContainText("Velocity = 0 m/s");
  await visit(16);
  await expect(svg.locator("[data-chord]")).toHaveCount(1);
  await touch(50);
  await expect(report).toContainText("No elapsed time");
  await visit(21);
  await tap("No reversal");
  await touch(220);
  await expect(svg.locator("[data-tangent]")).toHaveCount(1);
  await expect(report).toContainText("Velocity = 0 m/s");
  await touch(305);
  await expect(report).toContainText("Velocity = 1.5 m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1EquilibriumRangesDeck,"Question 1 of 15",[
  [1,[2,1,1,2],/μ ≥ 0.6.*Cannot hold/],
  [6,[2,1,1,2],/Maximum angle ≈ 45°.*Below the limit/],
  [11,[2,1,1,2],/Bounds ≈ 0 N and 140 N/],
  [16,[2,1,1,2],/no upper limit.*R = 104 N/],
  [21,[2,1,1,2],/Bounds ≈ 0 N and 100 N/]
]);

test("9709 M1 1.5 touch tests both endpoints, an unbounded push and loss of contact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1EquilibriumRangesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1EquilibriumRangesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("Larger force");
  await expect(report).toContainText("Cannot hold");
  await visit(6);
  await tap("Double weight");
  await expect(report).toContainText("Maximum angle ≈ 45°");
  await expect(report).toContainText("At the limit");
  await visit(11);
  await expect(report).toContainText("Required f = 20 N");
  await touch(220);
  await expect(report).toContainText("Required f = -20 N");
  await expect(svg.locator("[data-trial]")).toHaveAttribute("data-trial","allowed");
  await visit(16);
  await tap("Higher coefficient");
  await expect(svg.locator("[data-unbounded]")).toHaveCount(1);
  await expect(report).toContainText("no upper limit");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("Contact lost");
  await expect(svg.locator("[data-friction-band]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1RoughEquilibriumDeck,"Question 1 of 39",[
  [1,[2,1,1,2],/Limit = 30 N.*Required f = 10 N/],
  [6,[2,1,1,2],/R = 66 N. Limit = 16.5 N/],
  [11,[2,1,1,2],/Required f = 40 N.*Cannot hold/],
  [16,[2,1,1,2],/μ = 0.1875.*Impending slip/],
  [21,[2,1,1,2],/C ≈ 60.299 N.*left/]
]);

test("9709 M1 1.4 touch tests the friction limit, reverses a slope force and distinguishes a coefficient bound",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1RoughEquilibriumDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1RoughEquilibriumDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("At the limit");
  await touch(390);
  await expect(svg.locator("[data-friction-band]")).toHaveAttribute("data-friction-band","outside");
  await expect(svg.locator("[data-force=f]")).toHaveCount(0);
  await visit(6);
  await tap("Push down");
  await expect(report).toContainText("R = 72 N");
  await visit(11);
  await touch(220);
  await expect(report).toContainText("No friction needed");
  await touch(305);
  await expect(report).toContainText("Required f = -15 N");
  await visit(16);
  await tap("About to slip");
  await expect(report).toContainText("μ ≥ 0.4");
  await visit(21);
  await tap("Friction left");
  await expect(report).toContainText("C ≈ 50 N");
  await expect(report).toContainText("to the left");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1SmoothEquilibriumDeck,"Question 1 of 20",[
  [1,[2,1,1,2],/Q ≈ 10 N.*R ≈ 57.32 N/],
  [6,[2,1,1,2],/T ≈ 20.52 N.*R ≈ 56.38 N/],
  [11,[2,1,1,2],/R ≈ 56.38 N/],
  [16,[2,1,1,2],/T ≈ 54.72 N.*R ≈ 42.57 N/],
  [21,[2,1,1,2],/L ≈ 70.99 N, T ≈ 70.99 N/]
]);

test("9709 M1 1.3 touch checks lift-off, projections, a horizontal pull and a symmetric knot",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1SmoothEquilibriumDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1SmoothEquilibriumDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("Contact limit.");
  await tap("Steeper angle");
  await expect(report).toContainText("Contact is lost.");
  await tap("Push down");
  await expect(report).toContainText("In equilibrium.");
  await visit(6);
  await tap("Show components");
  await expect(svg.locator("[data-weight-components]")).toHaveCount(1);
  await visit(11);
  await tap("Parallel pull");
  await expect(report).toContainText("R ≈ 21.21 N");
  await visit(16);
  await touch(305);
  await expect(report).toContainText("Contact limit.");
  await expect(svg.locator("[data-force=R]")).toHaveCount(0);
  await tap("Steeper slope");
  await expect(report).toContainText("Negative reaction impossible");
  await visit(21);
  await tap("Double load");
  await expect(report).toContainText("L ≈ 60 N, T ≈ 60 N");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1ForceComponentsDeck,"Question 1 of 26",[
  [1,[2,1,1,2],/H = 17.1 N, V = 46.98 N/],
  [6,[2,1,1,2],/Direction = 200°/],
  [11,[2,1,1,2],/Direction = 180°/],
  [16,[2,1,1,2],/Magnitude = 56.38 N/],
  [21,[2,1,1,2],/Balance H = 20 N, V = 30 N/]
]);

test("9709 M1 1.2 touch switches reference axes and handles zero resultants in two constructions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1ForceComponentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1ForceComponentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("From vertical");
  await expect(report).toContainText("H = 25 N, V = 43.3 N");
  await visit(6);
  await tap("Down");
  await expect(report).toContainText("Direction = 240°");
  await visit(11);
  await tap("Zero vertical");
  await touch(220);
  await expect(report).toContainText("No direction");
  await expect(svg.locator("[data-force=R]")).toHaveCount(0);
  await visit(16);
  await tap("Equal pulls");
  await touch(390);
  await expect(report).toContainText("Magnitude = 0 N. No direction.");
  await visit(21);
  await tap("Add balance");
  await expect(svg.locator("[data-force=B]")).toHaveCount(1);
  await expect(report).toContainText("Balance H = 20 N, V = -30 N. Total = 0 N.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(m1ForceDiagramsDeck,"Question 1 of 17",[
  [1,[2,1,1,2],/W = 20 N, T = 20 N/],
  [6,[2,1,1,2],/F ≈ 8.68 N.*equilibrium/],
  [11,[2,1,1,2],/Compression at 340°/],
  [16,[2,1,1,2],/resultant = 30 N/],
  [21,[2,1,1,2],/On A = 30 N. On B = -30 N/]
]);

test("9709 M1 1.1 touch changes the support, reverses links and isolates a third-law partner",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(m1ForceDiagramsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(m1ForceDiagramsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-force-report]");
  await visit(1);
  await tap("Suspend");
  await expect(report).toContainText("T = 60 N");
  await tap("Half gravity");
  await expect(report).toContainText("W = 30 N");
  await visit(6);
  await expect(svg.locator("[data-force=F]")).toHaveCount(0);
  await tap("Static friction");
  await expect(svg.locator("[data-force=F]")).toHaveCount(1);
  await expect(report).toContainText("In equilibrium");
  await touch(50);
  await expect(svg.locator("[data-force=F]")).toHaveCount(0);
  await visit(11);
  await tap("Compressed strut");
  await expect(report).toContainText("Compression at 210°");
  await visit(16);
  await tap("Reverse rig");
  await expect(report).toContainText("30 N to the left");
  await visit(21);
  await expect(svg.locator("[data-force]")).toHaveCount(2);
  await tap("Attract");
  await tap("Isolate B");
  await expect(svg.locator("[data-force]")).toHaveCount(1);
  await expect(report).toContainText("On B = -50 N");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ArgandLociDeck,"Question 1 of 12",[
  [1,[2,1,1,2],/Included.*Distance² = 9/],
  [6,[2,1,1,2],/Included.*Radius² = 4/],
  [11,[2,1,1,2],/Included.*distance² = 1, second distance² = 25/],
  [16,[2,1,1,2],/Excluded.*Off the line/],
  [21,[2,1,1,2],/Excluded.*passes.*fails/]
]);

test("9709 P3 9.5 touch checks equality and excludes a ray endpoint and its opposite",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ArgandLociDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ArgandLociDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-locus-report]");
  await visit(1);
  await expect(report).toContainText("Included");
  await tap("Move centre");
  await expect(report).toContainText("Excluded");
  await visit(6);
  await expect(svg.locator("[data-circle]")).toHaveAttribute("stroke-dasharray","7 5");
  await tap("Include circle");
  await expect(report).toContainText("Included");
  await expect(svg.locator("[data-circle]")).not.toHaveAttribute("stroke-dasharray","7 5");
  await visit(11);
  await expect(report).toContainText("Included");
  await tap("Closer to first");
  await expect(report).toContainText("Excluded");
  await visit(16);
  await touch(220);
  await expect(report).toContainText("No argument at the endpoint");
  await touch(50);
  await expect(report).toContainText("Opposite direction");
  await touch(390);
  await expect(report).toContainText("Correct direction");
  await visit(21);
  await tap("Include axis");
  await expect(report).toContainText("Included");
  await touch(390);
  await tap("Open arc");
  await expect(svg.locator("[data-arc]")).toHaveAttribute("stroke-dasharray","7 5");
  await expect(report).toContainText("Excluded");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3PolarCalculationsDeck,"Question 1 of 12",[
  [1,[2,1,1,2],/Modulus = 4.*Angle = -120°/],
  [6,[2,1,1,2],/Angle = -180°.*argument = 180°/],
  [11,[2,1,1,2],/Modulus = 2.*Angle = -30°/],
  [16,[2,1,1,2],/Angle = -480°.*argument = -120°/],
  [21,[2,1,1,2],/Modulus = 2.*Angle = 120°/]
]);

test("9709 P3 9.4 touch reverses the turn on division and selects the opposite root",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3PolarCalculationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3PolarCalculationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-polar-report]");
  await visit(1);
  await tap("Sine and cosine");
  await expect(report).toContainText("Angle = -90°");
  await visit(6);
  await tap("Double scale");
  await expect(report).toContainText("Modulus = 4. Angle = 150°");
  await visit(11);
  await tap("Negative angle");
  await expect(report).toContainText("Angle = 90°");
  await visit(16);
  await tap("Subtract turn");
  await touch(50);
  await expect(report).toContainText("Angle = -540°. Principal argument = 180°");
  await visit(21);
  await touch(220);
  const x=await svg.locator("[data-other-root]").getAttribute("cx");
  await tap("Other root");
  await expect(svg.locator("[data-polar-dot]")).toHaveAttribute("cx",x!);
  await expect(report).toContainText("Modulus = 2. Angle = 180°");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ComplexAnglesDeck,"Question 1 of 10",[
  [1,[2,1,1,2],/Length = 2.*180°/],
  [6,[2,1,1,2],/Length = 3.6056.*-123.6901°/],
  [11,[2,1,1,2],/Argument = 3.1416.*180°/],
  [16,[2,1,1,2],/Length = 4.*120°/],
  [21,[2,1,1,2],/Length = 0.*No argument/]
]);

test("9709 P3 9.3 touch reverses the arc, tests zero and keeps length on reversal",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ComplexAnglesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ComplexAnglesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-angle-report]");
  await visit(1);
  await tap("Reflect");
  await expect(report).toContainText("Length = 5.");
  await visit(6);
  await tap("Below axis");
  await expect(report).toContainText("(-135°)");
  await visit(11);
  await tap("Non-negative angle");
  await expect(report).toContainText("(225°)");
  await expect(svg.locator("[data-turn]")).toHaveAttribute("data-turn","1");
  await tap("On real axis");
  await touch(220);
  await expect(report).toContainText("No argument.");
  await visit(16);
  await tap("Reverse turn");
  await expect(report).toContainText("(-90°)");
  await visit(21);
  await tap("Reverse step");
  await expect(report).toContainText("Length = 5.");
  await expect(report).toContainText("(-143.1301°)");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ComplexRootsDeck,"Question 1 of 12",[
  [1,[4,1,1,2],/Repeated root 1/],
  [6,[4,1,1,2],/B = -2 \+ i.*Non-real coefficient/],
  [11,[4,1,1,2],/Real root = 1.*-1 \+ 2i/],
  [16,[4,1,1,2],/Square = -3 - 4i.*Both points/],
  [21,[4,1,1,2],/Square = -2i.*Neither point/]
]);

test("9709 P3 9.2 touch joins two roots, breaks conjugacy and verifies the opposite square root",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ComplexRootsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ComplexRootsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-complex-roots-report]");
  await visit(1);
  await tap("Repeated root");
  await expect(report).toContainText("Repeated root 2.");
  await visit(6);
  await tap("Break symmetry");
  await expect(report).toContainText("Non-real coefficient.");
  await visit(11);
  await touch(50);
  await expect(report).toContainText("Real root = -3.");
  await expect(svg.locator("[data-real-root]")).toHaveAttribute("x","142");
  await visit(16);
  await tap("Start below");
  await expect(report).toContainText("Square = 3 - 4i.");
  await visit(21);
  await tap("Conjugate target");
  await expect(report).toContainText("Neither point");
  await tap("Negative imaginary part");
  await expect(report).toContainText("Both points");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ComplexCartesianDeck,"Question 1 of 12",[
  [1,[4,1,1,2],/Re z = -2.*Im z = 1/],
  [6,[4,1,1,2],/z − w = -1 \+ i.*Displacement = -2 - i/],
  [11,[4,1,1,2],/zw = 2.*Imaginary part = 0/],
  [16,[4,1,1,2],/z\* = 1 \+ 3i.*zz\* = 10/],
  [21,[4,1,1,2],/z\/w = i.*Denominator = 5/]
]);

test("9709 P3 9.1 touch moves an Argand point, rotates, reflects and rationalises",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ComplexCartesianDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ComplexCartesianDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-cartesian-report]");
  await visit(1);
  await tap("Swap parts");
  await expect(report).toContainText("Point (-2, 3).");
  await visit(6);
  await tap("Subtract w");
  await expect(report).toContainText("Displacement = -2 - i.");
  await visit(11);
  await tap("Reverse imaginary part of w");
  await expect(report).toContainText("zw = 1 - 2i.");
  await visit(16);
  await tap("Start below");
  await expect(report).toContainText("z* = -2 - 3i.");
  await visit(21);
  await tap("Conjugate w");
  await touch(277);
  await expect(report).toContainText("z/w = i.");
  await expect(svg.locator("[data-result]")).toHaveAttribute("cy","154");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ModelMeaningDeck,"Question 1 of 14",[
  [1,[4,1,1,2],/Limit = 40.*Approaching from below.*0.5495/],
  [6,[4,1,1,2],/Target time = 3 h.*Below target/],
  [11,[4,1,1,2],/Limit = 60.*Rate = -2.7067/],
  [16,[6,1,1,2],/Empty at 6.*No finite rate/],
  [21,[4,1,1,2],/Capacity reached at 7.*Observed interval/]
]);

test("9709 P3 8.5 touch changes a half-life and stops predictions when storage is exhausted",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ModelMeaningDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ModelMeaningDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-meaning-report]");
  await visit(1);
  await tap("Start below");
  await expect(report).toContainText("Approaching from below.");
  await visit(6);
  await tap("Halve each hour");
  await expect(report).toContainText("At target.");
  await visit(11);
  await tap("Start above");
  await expect(report).toContainText("Rate = -10 L/min.");
  await visit(16);
  await tap("Root law");
  await touch(220);
  await expect(report).toContainText("No finite rate");
  await touch(305);
  await expect(report).toContainText("No prediction.");
  await expect(svg.locator("[data-measure]")).toHaveCount(0);
  await visit(21);
  await expect(report).toContainText("Extrapolation.");
  await tap("Longer observations");
  await expect(report).toContainText("Observed interval.");
  await touch(390);
  await expect(report).toContainText("Outside the model.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3InitialConditionsDeck,"Question 1 of 11",[
  [1,[4,1,1,2],/Target = 0.*Matched/],
  [6,[2,1,0,2],/A = -2.*Target = -4.*Matched/],
  [11,[4,1,1,2],/Target = 1.*Correct branch/],
  [16,[2,1,0,2],/Interval x > -1.*Undefined/],
  [21,[6,1,0,2],/Required gradient = 2.*Actual gradient = 4/]
]);

test("9709 P3 8.4 touch fits a target and checks a pole, another branch and the gradient away from zero",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3InitialConditionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3InitialConditionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-initial-report]");
  await visit(1);
  await touch(263);
  await expect(report).toContainText("Target = 3. Matched.");
  await visit(6);
  await tap("Negative target");
  await touch(135);
  await expect(report).toContainText("A = -2. Trial height = -4.");
  await visit(11);
  await tap("Minus sign");
  await expect(report).toContainText("Correct branch.");
  await visit(16);
  await touch(305);
  await expect(report).toContainText("Undefined at the pole.");
  await expect(svg.locator("[data-probe-value]")).toHaveCount(0);
  await touch(390);
  await expect(report).toContainText("On the other branch.");
  await tap("Other initial point");
  await expect(report).toContainText("Inside the selected interval.");
  await visit(21);
  await tap("Double quadratic");
  await expect(report).toContainText("Actual gradient = 2.");
  await expect(report).toContainText("holds at every x.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3SeparationDeck,"Question 1 of 14",[
  [1,[4,1,1,2],/y = -2.*Rate = 0.*x² = 4/],
  [6,[4,1,1,2],/y = -2.*Rate = -1.3333/],
  [11,[4,1,1,2],/Constant solution.*invalid/],
  [16,[4,1,1,2],/Rate = 1.6875.*multiplier = 1\/3/],
  [21,[4,1,1,2],/Rate = -4.*1 and 5.*Decreasing/]
]);

test("9709 P3 8.3 touch tests a branch and restores lost constant solutions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3SeparationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3SeparationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-separation-report]");
  await visit(1);
  await tap("Negative branch");
  await expect(report).toContainText("Rate = -0.7071.");
  await visit(6);
  await tap("Below zero");
  await expect(report).toContainText("y(0) = -2.");
  await visit(11);
  await tap("y(0) = 1");
  await tap("Cosine factor");
  await expect(report).toContainText("Constant solution.");
  await tap("y(0) = 0");
  await expect(report).toContainText("Variable solution.");
  await visit(16);
  await tap("Upper level 3");
  await expect(report).toContainText("multiplier = 1/3.");
  await visit(21);
  await touch(305);
  await expect(report).toContainText("Zero rate.");
  await tap("Shift levels");
  await expect(svg.locator("[data-level]")).toHaveAttribute("data-level","5");
  await touch(220);
  await tap("Reverse rate");
  await expect(report).toContainText("Decreasing.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3RateFamiliesDeck,"Question 1 of 11",[
  [1,[4,1,1,2],/C = 1.*y = 1.*Gradient = 0/],
  [6,[4,1,1,2],/C = 1.*y = 0.*Gradient = 2/],
  [11,[4,1,1,2],/y = 5.1589.*Gradient = -0.75/],
  [16,[4,1,1,2],/C = 1.*y = 0.*Gradient = 0/],
  [21,[4,1,1,2],/a = 1.*Change = -2/]
]);

test("9709 P3 8.2 touch shifts one member, reverses slopes and checks a constant change in height",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3RateFamiliesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3RateFamiliesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-family-report]");
  await visit(1);
  await tap("Raise C");
  await expect(report).toContainText("y = 1. Gradient = 2.");
  await visit(6);
  await tap("Negative exponent factor");
  await expect(report).toContainText("y = -1. Gradient = 2.");
  await visit(11);
  await tap("Use x minus 4");
  await expect(report).toContainText("Gradient = -0.75.");
  await visit(16);
  await tap("Sine rate");
  await expect(report).toContainText("y = -1. Gradient = 0.");
  await touch(305);
  await expect(report).toContainText("Gradient = 2.");
  await visit(21);
  await tap("Lower C");
  await expect(report).toContainText("Change = 6.");
  await tap("Start at 1");
  await expect(report).toContainText("Change = 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3RateEquationsDeck,"Question 1 of 11",[
  [1,[3,1,1,2],/V = 22 L.*dV\/dt = 2 L\/min/],
  [6,[3,1,1,2],/q = 30.*dq\/dt = -6 L\/h/],
  [11,[3,1,1,2],/k = 0.5.*dq\/dt = 4.5/],
  [16,[3,1,1,2],/x = 4.*dx\/dt = 1.5/],
  [21,[3,1,1,2],/Balance at 30 L.*q is stationary/]
]);

test("9709 P3 8.1 touch changes a signed flow, fits powers and tests either side of a balance",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3RateEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3RateEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-rate-report]");
  await visit(1);
  await tap("Faster outflow");
  await expect(report).toContainText("dV/dt = -1 L/min.");
  await visit(6);
  await tap("Loss");
  await expect(report).toContainText("dq/dt = -4 L/h.");
  await visit(11);
  await tap("Square law");
  await expect(report).toContainText("k = 0.25.");
  await touch(390);
  await expect(report).toContainText("dq/dt = 16 L/min.");
  await visit(16);
  await tap("Inverse square");
  await touch(178);
  await expect(report).toContainText("dx/dt = 0.75 m/s.");
  await visit(21);
  await expect(report).toContainText("q is stationary.");
  await tap("Double loss factor");
  await expect(report).toContainText("q is decreasing.");
  await touch(92);
  await expect(report).toContainText("q is increasing.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3FootDeck,"Question 1 of 14",[
  [1,[4,1,1,2],/PF = 4.5826.*QP dot d = 0/],
  [6,[4,1,1,2],/t at F = -0.5.*2, -1, 1/],
  [11,[4,4,1,2],/PF = 0.*0 \+ 9 = 9/],
  [16,[4,2,1,2],/Nearest on AB = B.*4.7434/],
  [21,[4,1,1,2],/AB² = 61.*PF² = 11.8033/]
]);

test("9709 P3 7.5 touch slides Q to its minimum and changes the solid while preserving the diagonal",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3FootDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3FootDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-foot-report]");
  await visit(1);
  await tap("Move Q to F");
  await expect(report).toContainText("QP dot d = 0.");
  await visit(6);
  await tap("Double step");
  await tap("Reverse step");
  await expect(report).toContainText("t at F = -0.5. F = (2, -1, 1).");
  await visit(11);
  await tap("Move Q forward");
  await tap("Move Q forward");
  await expect(report).toContainText("9 + 0 = 9.");
  await tap("Put P on line");
  await expect(report).toContainText("0 + 0 = 0.");
  await visit(16);
  await tap("Move P forward");
  await expect(report).toContainText("Nearest on AB = F.");
  await tap("Move P forward");
  await expect(report).toContainText("Nearest on AB = B.");
  await visit(21);
  await touch(250);
  await tap("Tetrahedron");
  await expect(svg.locator('[data-vertex="C"]')).toHaveCount(1);
  await expect(report).toContainText("PF² = 8.4706.");
  await tap("Taller solid");
  await expect(report).toContainText("PF² = 11.8033.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3LineRelationshipsDeck,"Question 1 of 11",[
  [1,[4,1,1,2],/Coincident.*1, 2, -1/],
  [6,[4,1,1,2],/Intersecting.*t = 0.5.*3, 1, 2/],
  [11,[4,1,1,2],/Skew.*3, 1, 2.*3, 1, 4/],
  [16,[4,1,1,2],/Skew.*x and z.*3, 6, 3.*3, 7, 3/],
  [21,[4,1,1,2],/Parallel and distinct.*0, 3, 2/]
]);

test("9709 P3 7.4 touch changes a starting point, rescales a step and separates skew edges",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3LineRelationshipsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3LineRelationshipsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-pair-report]");
  await visit(1);
  await tap("Move B onto line");
  await expect(report).toContainText("Coincident.");
  await visit(6);
  await tap("Double step");
  await expect(report).toContainText("t = -0.5. Common point (3, 1, 2).");
  await visit(11);
  await touch(340);
  await tap("Larger lift");
  await expect(report).toContainText("Candidates (3, 1, 2) and (3, 1, 4).");
  await tap("Raise B");
  await expect(svg.locator('[data-vertex="Q"]')).toHaveCount(0);
  await expect(report).toContainText("Intersecting.");
  await visit(16);
  await tap("Shift y");
  await expect(report).toContainText("Skew. Use x and z.");
  await visit(21);
  await tap("Top face");
  await expect(report).toContainText("Skew.");
  await tap("Along x");
  await expect(report).toContainText("Parallel and distinct.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ScalarProductsDeck,"Question 1 of 11",[
  [1,[4,1,1,2],/Dot product = -8.*103.4905/],
  [6,[4,1,1,2],/Vector angle = 120°.*line angle = 60°/],
  [11,[4,1,1,2],/Vector angle = 120°.*line angle = 60°/],
  [16,[4,1,1,2],/Dot product = 1.*No common point/],
  [21,[4,1,1,2],/Signed component = -2.*1.2, 1.6, 0/]
]);

test("9709 P3 7.3 touch reverses a vector, raises a line and preserves the projected point",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ScalarProductsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ScalarProductsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-scalar-report]");
  await visit(1);
  await tap("Double b");
  await expect(report).toContainText("Dot product = 8.");
  await visit(6);
  await tap("Reverse b");
  await expect(report).toContainText("Vector angle = 120°.");
  await visit(11);
  await touch(50);
  await tap("Reverse b");
  await expect(report).toContainText("Smaller line angle = 60°.");
  await visit(16);
  await tap("Raise line");
  await expect(report).toContainText("Perpendicular directions. No common point.");
  await expect(svg.locator('[data-vertex="S"]')).toHaveCount(1);
  await visit(21);
  await tap("Reverse b");
  await expect(report).toContainText("Signed component = -2. H = (1.2, 1.6, 0).");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3VectorLinesDeck,"Question 1 of 11",[
  [1,[7,1,5,2],/1.5.*4, -0.5, 0/],
  [6,[7,1,5,2],/1.5.*-3, 2, 1/],
  [11,[7,1,5,2],/5, 3, -2.5.*off the line/],
  [16,[7,1,5,2],/-1, -4, 6.*Original t = -2/],
  [21,[7,1,5,2],/3.5, 2, 1.5.*On segment AB/]
]);

test("9709 P3 7.2 touch moves a parameter, changes the step and tests a fixed coordinate",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3VectorLinesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3VectorLinesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-line-report]");
  await visit(1);
  await tap("Increase parameter");
  await expect(report).toContainText("P = (2, -1.5, 4)");
  await touch(390);
  await expect(svg).toHaveAccessibleName(/Rotation 360 degrees/);
  await visit(6);
  await tap("Start at B");
  await expect(report).toContainText("P = (-1, 1, 2)");
  await visit(11);
  await tap("Raise y by 2");
  await expect(report).toContainText("Q is off the line.");
  await visit(16);
  await tap("Use u");
  await expect(report).toContainText("Original t = -1.");
  await visit(21);
  await tap("Halve the step");
  await expect(report).toContainText("B at t = 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ComponentsDeck,"Question 1 of 14",[
  [1,[7,1,1,2],/3, -2, -4/],
  [6,[7,1,1,2],/B to A · \(-3, -2, 2/],
  [11,[7,1,1,2],/A to C · \(-3, -3, 1/],
  [16,[7,1,1,2],/Original length 7.*-0.2857/],
  [21,[7,1,1,2],/Midpoint M = \(2.5, -0.5, 1.5/]
]);

test("9709 P3 7.1 touch rotates the axes, translates a pair and reverses a direction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ComponentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ComponentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-component-report]");
  await visit(1);
  const dot=svg.locator('[data-vertex="P"] circle'),x=await dot.getAttribute("cx");
  await touch(220);
  expect(await dot.getAttribute("cx")).not.toBe(x);
  await tap("Reverse y");
  await expect(report).toContainText("(3, -2, 4)");
  await visit(6);
  await tap("Translate pair");
  await expect(report).toContainText("A to B · (3, 2, -2)");
  await tap("Reverse arrow");
  await expect(report).toContainText("B to A · (-3, -2, 2)");
  await visit(11);
  await tap("Use AC");
  await expect(report).toContainText("A to C · (-3, 3, 1)");
  await visit(16);
  await tap("Longer vector");
  await expect(report).toContainText("Original length 7");
  await visit(21);
  await tap("Move A");
  await tap("Move B");
  await expect(report).toContainText("M = (2.5, -0.5, 1.5)");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3CobwebsDeck,"Question 1 of 11",[
  [1,[4,1,1,2],/4.037037.*0.037037/],
  [6,[4,1,1,2],/4.011719.*0.011719/],
  [11,[4,1,1,2],/5.265625.*1.265625/],
  [16,[4,1,1,2],/Current = 3.*gap = -1/],
  [21,[4,1,1,2],/Current = 4.*gap = 2.585786/]
]);

test("9709 P3 6.5 touch traces inward, outward and closed paths",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3CobwebsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3CobwebsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-web-report]");
  await visit(1);
  await tap("Add step");
  await expect(svg.locator("[data-turn]")).toHaveCount(2);
  await expect(report).toContainText("Current = 3.25.");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("Signed gap = 0.375.");
  await visit(11);
  await tap("Switch rule");
  await touch(390);
  await expect(report).toContainText("Current = 1.152344.");
  await visit(16);
  await expect(report).toContainText("The same pair repeats.");
  await tap("Change start");
  await expect(report).toContainText("Current = 3.");
  await visit(21);
  await tap("Switch rule");
  await touch(50);
  await expect(report).toContainText("Current = 4.");
  await expect(svg.locator("[data-turn]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3FixedPointDeck,"Question 1 of 14",[
  [1,[2,1,1,2],/Current = 3.11.*3.04/],
  [6,[3,0,1,2],/Current = 2.78.*2.79/],
  [11,[1,1,0,2],/Current = 1.442250.*1.771331/],
  [16,[9,0,1,2],/1.50.*Rounded feedback/],
  [21,[1,1,0,2],/0.625000.*1.081081/]
]);

test("9709 P3 6.4 touch advances the sequence and compares full and rounded feedback",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3FixedPointDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3FixedPointDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-iteration-report]");
  await visit(1);
  await tap("Step forward");
  await expect(report).toContainText("Step 1. Current = 2.333333.");
  await visit(6);
  await touch(50);
  await expect(report).toContainText("Next value = 3.000000.");
  await visit(11);
  await tap("Start from 4");
  await expect(report).toContainText("Next value = 1.442250.");
  await visit(16);
  await touch(390);
  await expect(svg.locator("[data-term]")).toHaveCount(12);
  await expect(report).toContainText("Current = 1.505241.");
  await tap("Round to 2 d.p.");
  await expect(report).toContainText("Current = 1.50.");
  await visit(21);
  await tap("Start from 1");
  await expect(report).toContainText("Next value = 1.000000.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3RootAccuracyDeck,"Question 1 of 13",[
  [1,[4,1,1,2],/2.449.*2.4485 and 2.4495.*Root certified/],
  [6,[4,1,0,2],/1.379.*Root certified/],
  [11,[1,1,1,2],/0.06557.*Root certified/],
  [16,[3,1,0,2],/9.999 to 4.*Root certified/],
  [21,[4,1,1,2],/-2.828.*Root certified/]
]);

test("9709 P3 6.3 touch resolves neighbouring rounding boundaries at three scales",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3RootAccuracyDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3RootAccuracyDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-accuracy-report]");
  await visit(1);
  await expect(report).toContainText("2.235 and 2.245");
  await touch(390);
  await expect(report).toContainText("Try a lower value.");
  await visit(6);
  await tap("Switch equation");
  await expect(report).toContainText("1.634 to 3 d.p.");
  await visit(11);
  await tap("One more digit");
  await expect(report).toContainText("Try a higher value.");
  await touch(347);
  await expect(report).toContainText("0.06083 to 4 s.f.");
  await visit(16);
  await expect(report).toContainText("9.995 and 10.05");
  await tap("One more digit");
  await expect(report).toContainText("9.9995 and 10.005");
  await visit(21);
  await expect(report).toContainText("Signs + then −. Root certified.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3SignLimitsDeck,"Question 1 of 13",[
  [1,[7,1,1,2],/10.*Signs inconclusive.*roots: 0/],
  [6,[1,1,1,2],/-0.3333.*Interior root guaranteed/],
  [11,[7,0,1,2],/Endpoint root.*roots: 1/],
  [16,[3,1,1,2],/not defined.*Continuity fails.*roots: 1/],
  [21,[1,1,1,2],/0.0625.*5.0625.*roots: 0/]
]);

test("9709 P3 6.2 touch moves a bracket away from a pole and inspects a missing root",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3SignLimitsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3SignLimitsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-limits-report]");
  await visit(1);
  await tap("Switch rule");
  await expect(report).toContainText("Interior roots: 0.");
  await visit(6);
  await expect(svg.locator("[data-branch]")).toHaveCount(2);
  await expect(report).toContainText("Continuity fails.");
  await tap("Switch rule");
  await tap("Centre on 1");
  await touch(50);
  await expect(report).toContainText("Interior root guaranteed.");
  await visit(11);
  await expect(report).toContainText("Interior roots: 2.");
  await tap("Switch rule");
  await expect(report).toContainText("Interior roots: 3.");
  await visit(16);
  await expect(svg.locator("[data-hole]")).toHaveCount(1);
  await expect(report).toContainText("Continuity fails. Interior roots: 0.");
  await visit(21);
  await tap("Switch rule");
  await expect(report).toContainText("Signs inconclusive. Interior roots: 1.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3BracketsDeck,"Question 1 of 12",[
  [1,[5,1,1,2],/-0.75.*Opposite signs/],
  [6,[4,1,0,2],/-2.*Opposite signs/],
  [11,[5,1,1,2],/-0.125.*0.696/],
  [16,[4,1,0,2],/-3.*Root at an endpoint/],
  [21,[3,1,0,2],/-3.2031.*3.2031/]
]);

test("9709 P3 6.1 touch locates a bracket, changes graphs and distinguishes endpoint zeros",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3BracketsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3BracketsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-bracket-report]");
  await visit(1);
  await touch(50);
  await expect(report).toContainText("Same sign.");
  await visit(6);
  await tap("Switch function");
  await expect(report).toContainText("f(2) = -2. f(3) = 1.");
  await expect(svg).toContainText("Exponential and line");
  await visit(11);
  await tap("Use longer span");
  await touch(50);
  await expect(report).toContainText("f(1.2)");
  await visit(16);
  await expect(report).toContainText("Root at an endpoint.");
  await touch(220);
  await expect(report).toContainText("Opposite signs.");
  await visit(21);
  await tap("Switch function");
  await expect(report).toContainText("f(0) = -10. f(4) = 10.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3PartsDeck,"Question 1 of 15",[
  [1,[8,1,1,2],/1.7293.*1.1353.*0.594/],
  [6,[8,1,1,2],/1.2432.*2.4134.*-1.1702/],
  [11,[8,1,1,2],/3.4587.*2.812.*0.6466/],
  [16,[8,1,1,2],/6.0424.*3.0986.*2.9438/],
  [21,[8,1,1,2],/3.9775.*1.6601.*2.3174/]
]);

test("9709 P3 5.5 touch balances both terms after shifting a primitive",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3PartsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3PartsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-parts-report]");
  await visit(1);
  await tap("Add 1 to v");
  await expect(report).toContainText("3.7183. Remainder = 2.7183. Integral = 1.");
  await tap("Remove extra 1");
  await expect(report).toContainText("2.7183. Remainder = 1.7183. Integral = 1.");
  await visit(6);
  await touch(390);
  await expect(report).toContainText("Integral = -1.1702.");
  await visit(11);
  await tap("Add 1 to v");
  await expect(report).toContainText("Integral = 0.6466.");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("Bounds 1 → 1.");
  await visit(21);
  await tap("Switch factor");
  await touch(390);
  await expect(report).toContainText("Integral = 2.3174.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3SubstitutionDeck,"Question 1 of 14",[
  [1,[8,1,1,2],/u limits 1 → 3.*8.6667/],
  [6,[8,1,1,2],/u limits 2 → 3.*1.3333/],
  [11,[8,1,1,2],/u limits 3 → 1.*1.0986/],
  [16,[0,1,1,2],/u limits 1 → 1.*Integral = 0/],
  [21,[0,0,1,2],/u limits 1 → 1.*Integral = 0/]
]);

test("9709 P3 5.4 touch preserves the area across a change of direction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3SubstitutionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3SubstitutionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-sub-report]");
  await visit(1);
  await touch(390);
  await tap("Show u");
  await expect(report).toContainText("u limits 1 → 3.");
  await visit(6);
  await tap("Show u");
  await expect(report).toContainText("u limits 2 → 2.75.");
  await visit(11);
  await tap("Show u");
  await expect(svg.locator("[data-direction]")).toHaveAttribute("data-direction","-1");
  await expect(report).toContainText("1.0986.");
  await visit(16);
  await tap("Show u");
  const area=(await report.innerText()).split("Integral = ")[1];
  await tap("Change substitution");
  await expect(report).toContainText(area);
  await expect(svg.locator("[data-direction]")).toHaveAttribute("data-direction","-1");
  await visit(21);
  await tap("Show u");
  await touch(50);
  await expect(report).toContainText("u limits 1 → 1.");
  await expect(svg.locator("[data-direction]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3IntegrateFractionsDeck,"Question 1 of 16",[
  [1,[0,0,1,2],/Primitive.*f\(x\) = 0.8333/],
  [6,[0,1,0,2],/f\(x\) = 0.1667/],
  [11,[-8,1,0,2],/Integrand.*f\(x\) = 0/],
  [16,[0,1,1,2],/f\(x\) = -1/],
  [21,[0,0,1,2],/f\(x\) = 1.1667/]
]);

test("9709 P3 5.3 touch recombines numerators and checks slope changes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3IntegrateFractionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3IntegrateFractionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-integral-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("f(x) = 0.1667.");
  await tap("Change sign");
  await expect(report).toContainText("f(x) = 0.8333.");
  await visit(6);
  await touch(50);
  await expect(report).toContainText("f(x) = 1.");
  await visit(11);
  await touch(50);
  await expect(report).toContainText("f(x) = 2.");
  await tap("Change sign");
  await expect(report).toContainText("f(x) = 0.");
  await visit(16);
  await touch(305);
  await tap("Change sign");
  await expect(report).toContainText("f(x) = 0.");
  await visit(21);
  await touch(220);
  await expect(report).toContainText("f(x) = 1.1667.");
  await tap("Show primitive");
  await expect(svg.locator("[data-slope]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3TrigLogIntegralsDeck,"Question 1 of 16",[
  [1,[0,1,1,2],/Primitive.*f\(x\) = 1/],
  [6,[0,1,0,2],/Integral from 0 to x = 0/],
  [11,[8,1,0,2],/Integrand.*f\(x\) = 0.6667/],
  [16,[0,1,1,2],/Integral from 0 to x = 0/],
  [21,[8,0,1,2],/Integral from 0 to x = 0.4055/]
]);

test("9709 P3 5.2 touch tracks a changed identity and reverses the logarithmic branch",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3TrigLogIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3TrigLogIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-integral-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("f(x) = 0.");
  await tap("Change function");
  await expect(report).toContainText("f(x) = 1.");
  await visit(6);
  await touch(390);
  await expect(report).toContainText("f(x) = 0.4546.");
  await tap("Change function");
  await expect(report).toContainText("f(x) = -0.3784.");
  await visit(11);
  await expect(report).toContainText("= 0.6931.");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("f(x) = -1.5574.");
  await visit(21);
  await expect(report).toContainText("= -0.6931.");
  await tap("Show primitive");
  await expect(svg.locator("[data-slope]")).toHaveCount(1);
  await tap("Change function");
  await expect(report).toContainText("= 0.4055.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3StandardIntegralsDeck,"Question 1 of 14",[
  [1,[0,1,1,2],/Primitive.*f\(x\) = 1/],
  [6,[8,1,0,2],/Integral from 0 to x = -0.6931/],
  [11,[0,1,0,2],/Integrand.*f\(x\) = 1/],
  [16,[0,1,1,2],/Integral from 0 to x = 0/],
  [21,[8,0,1,2],/Integral from 0 to x = 0.7854/]
]);

test("9709 P3 5.1 touch compares signed regions and a primitive slope",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3StandardIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3StandardIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-integral-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("f(x) = 1.");
  await tap("Show primitive");
  await expect(svg.locator("[data-slope]")).toHaveCount(1);
  await visit(6);
  await touch(390);
  await expect(report).toContainText("= -0.6931.");
  await tap("Change function");
  await expect(report).toContainText("= 0.4055.");
  await visit(11);
  await touch(220);
  await expect(report).toContainText("f(x) = 0.");
  await tap("Change function");
  await expect(report).toContainText("f(x) = 1.");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("= -1.5574.");
  await visit(21);
  await touch(220);
  await expect(report).toContainText("f(x) = 0.25.");
  await expect(svg.locator("[data-fill]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3TangentsNormalsDeck,"Question 1 of 12",[
  [1,[0,1,1,2],/Tangent slope = 0.5/],
  [6,[12,1,1,2],/Vertical tangent/],
  [11,[2,4,-4,2],/Both checks pass/],
  [16,[4,0,0,2],/Local minimum/],
  [21,[0,1,1,2],/Vertical tangent/]
]);

test("9709 P3 4.5 touch distinguishes the slope, point and direction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3TangentsNormalsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3TangentsNormalsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-contact-report]");
  await visit(1);
  await tap("Change curve");
  await expect(report).toContainText("Tangent slope = 0.5.");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("Vertical tangent.");
  await visit(11);
  await expect(report).toContainText("Only the slope matches.");
  await touch(220);
  await expect(report).toContainText("Neither check passes.");
  await visit(16);
  await expect(report).toContainText("Local maximum.");
  await touch(305);
  await expect(report).toContainText("Local minimum.");
  await visit(21);
  await touch(220);
  await expect(report).toContainText("Vertical tangent.");
  await tap("Toggle normal");
  await expect(svg.locator("[data-normal]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ParametricDeck,"Question 1 of 12",[
  [1,[4,1,0,2],/Different arrival times/],
  [6,[0,0,1,2],/Vertical tangent/],
  [11,[0,1,0,2],/Gradient = -2/],
  [16,[6,1,1,2],/Horizontal tangent/],
  [21,[4,1,1,2],/Gradient = 2/]
]);

test("9709 P3 4.4 touch compares arrival times, special directions and separate visits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ParametricDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ParametricDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-param-report]");
  await visit(1);
  await expect(report).toContainText("Meeting time 2.");
  await tap("Change arrival");
  await expect(report).toContainText("Different arrival times.");
  await visit(6);
  await touch(220);
  await expect(report).toContainText("Vertical tangent.");
  await visit(11);
  await tap("Reverse sign");
  await expect(report).toContainText("Gradient = -2.");
  await visit(16);
  await touch(50+340/4);
  await expect(report).toContainText("Horizontal tangent.");
  await visit(21);
  await expect(report).toContainText("Gradient = -1.");
  await touch(50+340*5/6);
  await expect(report).toContainText("Gradient = 1.");
  await tap("Toggle normal");
  await expect(svg.locator("[data-normal]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ImplicitDeck,"Question 1 of 12",[
  [1,[0,0,1,2],/Vertical tangent.*Normal slope = 0/],
  [6,[1,0,1,2],/Tangent slope = -2/],
  [11,[0,0,1,2],/Vertical tangent/],
  [16,[0,1,0,2],/Tangent slope = -1/],
  [21,[0,0,1,2],/Horizontal tangent.*Vertical normal/]
]);

test("9709 P3 4.3 touch follows both branches and switches the special tangent direction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ImplicitDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ImplicitDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-implicit-report]");
  await visit(1);
  await tap("Toggle normal");
  await expect(svg.locator("[data-normal]")).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("Vertical tangent.");
  await visit(6);
  await tap("Switch sign");
  await expect(report).toContainText("Tangent slope = 2.");
  await visit(11);
  await touch(50);
  await expect(report).toContainText("Vertical tangent.");
  await visit(16);
  await tap("Shift curve");
  await expect(report).toContainText("Tangent slope = -1.");
  await visit(21);
  await expect(report).toContainText("Vertical tangent.");
  await tap("Swap axes");
  await expect(report).toContainText("Horizontal tangent.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ProductQuotientDeck,"Question 1 of 12",[
  [1,[2,3,1,2],/Average rate 13.5. Corner 0.125. Limit 13/],
  [6,[-4,0,1,2],/Gradient = 0/],
  [11,[0,1,0,2],/Rate = -0.5556/],
  [16,[-4,1,1,2],/No tangent here/],
  [21,[0,2,1,2],/Gradient = 1/]
]);

test("9709 P3 4.2 touch shrinks the corner, reverses a quotient and checks a missing point",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ProductQuotientDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ProductQuotientDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-rule-report]");
  await visit(1);
  await touch(50);
  await expect(report).toContainText("Average rate 15.");
  await touch(390);
  await expect(report).toContainText("Average rate 13.0313.");
  await visit(6);
  await tap("Next function");
  await expect(report).toContainText("Gradient = 0.");
  await visit(11);
  await tap("Swap order");
  await expect(report).toContainText("Rate = -0.5556.");
  await tap("Swap rule");
  await expect(report).toContainText("Rate = 11.");
  await visit(16);
  await expect(svg.locator("[data-gap]")).toHaveCount(1);
  await expect(svg.locator("[data-tangent]")).toHaveCount(0);
  await touch(220);
  await expect(report).toContainText("Gradient = 1.");
  await visit(21);
  await tap("Toggle derivative");
  await expect(svg.locator("[data-secondary]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ElementaryDerivativesDeck,"Question 1 of 17",[
  [1,[0,0,3,2],/Gradient = 1. Chord slope 1.0319/],
  [6,[2,3,1,2],/No tangent here. Argument 0/],
  [11,[2,1,0,2],/Gradient = 1. Inner rate 2/],
  [16,[3,1,0,2],/No tangent here/],
  [21,[-4,1,2,2],/Gradient = -0.4. Inner rate -2/]
]);

test("9709 P3 4.1 touch changes chord length, input domains, angular rates and inner functions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ElementaryDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ElementaryDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-gradient-report]");
  await visit(1);
  await tap("Change step");
  await expect(report).toContainText("Chord slope 1.0652.");
  await visit(6);
  await touch(220);
  await expect(svg.locator("[data-tangent]")).toHaveCount(0);
  await tap("Shift input");
  await expect(report).toContainText("Gradient = 1.");
  await visit(11);
  await touch(220);
  await expect(report).toContainText("Gradient = 2.");
  await visit(16);
  await touch(390);
  await expect(report).toContainText("No tangent here");
  await tap("Swap function");
  await expect(svg.locator("[data-tangent]")).toHaveCount(1);
  await visit(21);
  await tap("Toggle derivative");
  await expect(svg.locator("[data-secondary]")).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("Gradient = 0. Inner rate 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3TrigEquationsDeck,"Question 1 of 12",[
  [1,[6,0,2],/Excluded input\. Divisor = 0/],
  [6,[4,1,1,2],/Solutions 60°, 300°/],
  [11,[4,2,2],/Distinct real roots = 1. Values 1/],
  [16,[14,3,-1,2],/Solutions 20°, 60°, 140°/],
  [21,[2,0,1,2],/Solutions 30°, 150°/]
]);

test("9709 P3 3.5 touch checks holes, tangent roots, endpoint exclusions and extraneous signs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3TrigEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3TrigEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-trig-report]");
  await visit(1);
  await tap("Swap ratio");
  await touch(50+340/4);
  await expect(report).toContainText("Excluded input.");
  await visit(6);
  await expect(report).toContainText("No solutions.");
  await tap("Next target");
  await expect(report).toContainText("Solutions 30°, 150°");
  await visit(11);
  await tap("Next right side");
  await expect(svg.locator("[data-kept]")).toHaveCount(2);
  await visit(16);
  await touch(390);
  await expect(report).toContainText("Excluded endpoint.");
  await expect(svg.locator("[data-kept]")).toHaveCount(2);
  await visit(21);
  await expect(svg.locator("[data-rejected]")).toHaveCount(2);
  await tap("Toggle squares");
  await expect(svg.locator("[data-rejected]")).toHaveCount(0);
  await expect(svg.locator("[data-kept]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3RFormDeck,"Question 1 of 12",[
  [1,[2,0,2],/R = 5 · α = 53.1301°/],
  [6,[3,1,2],/β = 126.8699°/],
  [11,[2,1,1,1,2],/Cosine coefficient -3/],
  [16,[2,0,3,2],/Min 4 · max 4.9641/],
  [21,[6,5,0,2],/Angles 135°, 315°/]
]);

test("9709 P3 3.4 touch changes the phase, midline, restricted interval and number of intersections",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3RFormDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3RFormDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-phase-report]");
  await visit(1);
  await tap("Next pair");
  await expect(report).toContainText("α = -36.8699°");
  await visit(6);
  await touch(50);
  await expect(report).toContainText("R form value = 4.");
  await visit(11);
  await tap("Swap form");
  await tap("Move midline");
  await touch(50);
  await expect(report).toContainText("R form value = 2.");
  await visit(16);
  await tap("Next interval");
  await expect(svg.locator("[data-range]")).toHaveAttribute("data-range","120");
  await visit(21);
  await expect(svg.locator("[data-mark]")).toHaveCount(0);
  await tap("Next level");
  await tap("Next level");
  await expect(svg.locator("[data-mark]")).toHaveCount(1);
  await tap("Next level");
  await expect(svg.locator("[data-mark]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3DoubleAnglesDeck,"Question 1 of 12",[
  [1,[3,0,2],/sin 2x = 1/],
  [6,[6,2,2],/cos 2x = -1/],
  [11,[3,1,2],/Zero denominator/],
  [16,[5,0,1,2],/Allowed -1, 0.5.*Residual = 0/],
  [21,[12,0,1,2],/Factors 0 and -3. Solution/]
]);

test("9709 P3 3.3 touch changes the identity, screens roots and checks both factors",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3DoubleAnglesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3DoubleAnglesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-double-report]");
  await visit(1);
  await tap("Swap focus");
  await touch(50+340/4);
  await expect(report).toContainText("sin x = 1. Product = 0.");
  await visit(6);
  await tap("Next form");
  await expect(report).toContainText("cos 2x = 0.5.");
  await visit(11);
  await touch(50+340/8);
  await expect(report).toContainText("Zero denominator.");
  await expect(svg.locator("[data-double-point]")).toHaveCount(0);
  await touch(50+340/4);
  await expect(report).toContainText("Input tangent missing. Direct tangent = 0.");
  await visit(16);
  await tap("Next multiplier");
  await expect(report).toContainText("Allowed 0.366.");
  await tap("Swap ratio");
  await expect(report).toContainText("Allowed -0.366.");
  await visit(21);
  await touch(220);
  await expect(report).toContainText("Factors 0 and -3. Solution.");
  await tap("Swap ratio");
  await expect(report).toContainText("Not a solution.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3CompoundAnglesDeck,"Question 1 of 12",[
  [1,[0,6,1,2],/Combined angle -90°. cos = 0 · sin = -1/],
  [6,[3,2,1,2],/sin\(15°\) = 0.2588/],
  [11,[4,3,0,2],/cos\(105°\) = -0.2588/],
  [16,[3,3,0,2],/Zero denominator/],
  [21,[0,4,0,1,2],/cos\(60°\) = 0.5/]
]);

test("9709 P3 3.2 touch reverses a rotation, compares signed products and detects two tangent restrictions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3CompoundAnglesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3CompoundAnglesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-turn-report]");
  await visit(1);
  await tap("Reverse turn");
  await expect(report).toContainText("Combined angle 60°.");
  await visit(6);
  await tap("Reverse turn");
  await expect(report).toContainText("sin(75°) = 0.9659");
  await visit(11);
  await tap("Reverse turn");
  await expect(report).toContainText("cos(15°) = 0.9659");
  await visit(16);
  await tap("Next B");
  await touch(50+340/6);
  await expect(report).toContainText("Zero denominator.");
  await touch(50+340/4);
  await expect(report).toContainText("An input tangent has no value");
  await visit(21);
  await tap("Swap function");
  await touch(50);
  await expect(report).toContainText("cos(60°) = 0.5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ReciprocalFunctionsDeck,"Question 1 of 12",[
  [1,[14,1,0,2],/At 210°, cosec = -2/],
  [6,[6,0,1,2],/At 450°, sec = no value/],
  [11,[2,1,-1,2],/At -330°, cosec = 2/],
  [16,[18,1,-1,2],/At -90°, cot = 0.*tan = no value/],
  [21,[0,1,1,2],/Division by zero/]
]);

test("9709 P3 3.1 touch compares all six graphs and separates poles from valid zeros",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ReciprocalFunctionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ReciprocalFunctionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-ratio-report]");
  await visit(1);
  await tap("Next ratio");
  await touch(50+340/4);
  await expect(report).toContainText("At 90°, cosec = 1.");
  await visit(6);
  await tap("Toggle comparison");
  await expect(svg.locator("[data-comparison]")).toHaveCount(0);
  await touch(50+340/4);
  await expect(svg.locator("[data-ratio-point]")).toHaveCount(0);
  await expect(report).toContainText("sec = no value.");
  await visit(11);
  await tap("Change turn");
  await expect(report).toContainText("At 330°, cosec = -2.");
  await visit(16);
  await expect(report).toContainText("At 450°, cot = 0.");
  await expect(svg.locator("[data-ratio-point]")).toHaveCount(1);
  await visit(21);
  await tap("Swap divisor");
  await touch(220);
  await expect(report).toContainText("Division by zero.");
  await touch(50+340/4);
  await expect(report).toContainText("cosec² = 1");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3LinearisationDeck,"Question 1 of 12",[
  [1,[5,4,1,2],/Straight\. Straight-line gradient = 1.5/],
  [6,[4,0,-1,2],/A ≈ 0.1. n = 0/],
  [11,[0,4,-1,2],/b ≈ 10. y ≈ 0.1/],
  [16,[1,-1,0,2],/k = -0.25. Q ≈ 0.8825/],
  [21,[0,1,2,2],/A ≈ 7.38906. k = -0.5/]
]);

test("9709 P3 2.5 touch changes the axes and decodes the same two points in different models",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3LinearisationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3LinearisationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-fit-report]");
  await visit(1);
  await expect(svg.locator("[data-shape=curved]")).toHaveCount(1);
  await tap("Swap scale");
  await touch(50);
  await expect(svg.locator("[data-shape=line]")).toHaveCount(1);
  await expect(report).toContainText("y ≈ 10.");
  await visit(6);
  await tap("Next power");
  await expect(report).toContainText("n = 2.");
  await visit(11);
  await tap("Shift intercept");
  await expect(report).toContainText("A ≈ 0.1. b ≈ 0.1.");
  await visit(16);
  await tap("Next gradient");
  await touch(50);
  await expect(report).toContainText("k = -0.5. Q ≈ 2.71828.");
  await visit(21);
  await tap("Switch axes");
  await expect(report).toContainText("A ≈ 10. b ≈ 100.");
  await tap("Switch axes");
  await expect(report).toContainText("A ≈ 2.71828. k = 2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3NaturalLogsDeck,"Question 1 of 12",[
  [1,[0,1,2],/Exponential point \(0, 1\). Log point \(1, 0\)/],
  [6,[2,-2,2],/k = -1. Decreasing. Height 0.6065/],
  [11,[-2,0,1,2],/Outside domain/],
  [16,[2,2,0,2],/Comparison · x = 1. True/],
  [21,[7,0,80,2],/Double at t ≈ 6.9315/]
]);

test("9709 P3 2.4 touch reflects points, changes a rate and checks the strict log domain",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3NaturalLogsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3NaturalLogsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-natural-report]");
  await visit(1);
  await tap("Swap start");
  await expect(svg.locator("[data-mirror='1']")).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("Log point (1, 0).");
  await visit(6);
  await tap("Next rate");
  await expect(report).toContainText("k = -1.5. Decreasing.");
  await visit(11);
  await expect(svg.locator("[data-probe-height]")).toHaveCount(0);
  await tap("Change rule");
  await touch(220-340/12);
  await expect(report).toContainText("Domain · x > -1. Comparison · x < 0. True.");
  await visit(16);
  await touch(220+340/6);
  await expect(report).toContainText("Comparison · x = 1. True.");
  await visit(21);
  await tap("Next amount");
  await expect(report).toContainText("Double at t ≈ 6.9315.");
  await tap("Next rate");
  await expect(report).toContainText("Double at t ≈ 5.7762.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ExponentialEquationsDeck,"Question 1 of 12",[
  [1,[2,0,0,2],/Boundary 2. Equal heights/],
  [6,[3,0,0,2],/Boundary ≈ 2.8074/],
  [11,[1,0,0,2],/Boundary ≈ 0.7095/],
  [16,[4,0,3,2],/Least integer 4/],
  [21,[3,0,1,2],/Boundary 3. x > boundary. Least integer 4/]
]);

test("9709 P3 2.3 touch distinguishes exact, strict and rounded exponential boundaries",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ExponentialEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ExponentialEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-exponential-report]");
  await visit(1);
  await touch(220+340/6);
  await expect(svg).toHaveAccessibleName(/Probe x = 2 · True/);
  await visit(6);
  await tap("Next example");
  await expect(report).toContainText("Boundary ≈ 1.5913.");
  await visit(11);
  await tap("Change rule");
  await expect(report).toContainText("Greatest integer 0.");
  await visit(16);
  await tap("Next example");
  await expect(report).toContainText("Least integer 4.");
  await expect(svg.locator("[data-closed=false]")).toHaveCount(1);
  await tap("Change rule");
  await expect(report).toContainText("Least integer 3.");
  await visit(21);
  await expect(report).toContainText("x > boundary.");
  await tap("Change rule");
  await expect(report).toContainText("x ≥ boundary. Least integer 3.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3LogarithmicEquationsDeck,"Question 1 of 12",[
  [1,[4,0,0,2],/Solution. Solutions · 4/],
  [6,[-1,1,0,2],/Outside domain. Solutions · none/],
  [11,[-3,0,0,2],/Outside domain. Solutions · 2/],
  [16,[2,3,0,2],/Solution. Solutions · x > 1/],
  [21,[-2,1,3,2],/x = 1\/9. Solution. Solutions · 1\/9, 3/]
]);

test("9709 P3 2.2 touch tests rejected roots, a complete interval and a return from substitution",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3LogarithmicEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3LogarithmicEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-log-eq-report]");
  await visit(1);
  await touch(220+340/3);
  await expect(report).toContainText("Solution. Solutions · 4.");
  await visit(6);
  await tap("Next example");
  await expect(svg.locator("[data-rejected]")).toHaveCount(1);
  await visit(11);
  await expect(svg.locator("[data-rejected]")).toHaveCount(1);
  await tap("Next example");
  await expect(svg.locator("[data-accepted]")).toHaveCount(2);
  await visit(16);
  for(let i=0;i<3;i++)await tap("Next example");
  await expect(report).toContainText("Solutions · x > 1.");
  await tap("Shift arguments");
  await expect(report).toContainText("Solutions · x > 2.");
  await visit(21);
  await tap("Next example");
  await tap("Next base");
  await touch(50+340/6);
  await expect(report).toContainText("t = -2 · x = 1/9. Solution.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3LogarithmLawsDeck,"Question 1 of 12",[
  [1,[-3,4,2],/Base 1\/2. Argument 8. Exponent -3/],
  [6,[-2,2,3,2],/Base 8. Argument 1\/4. Exponent -2\/3/],
  [11,[2,3,-1,1,2],/Combined argument 27. Logarithm 3/],
  [16,[-1,4,-3,2],/Combined argument 64. Logarithm 3/],
  [21,[-3,0,0,2],/False extra input. Domain · x > 1/]
]);

test("9709 P3 2.1 touch switches between roots, index laws and extra inputs after combining",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3LogarithmLawsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3LogarithmLawsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-log-report]");
  await visit(1);
  await touch(50);
  await expect(svg.locator("[data-selected=true]")).toHaveText("1/8");
  await visit(6);
  await tap("Change denominator");
  await expect(report).toContainText("Base 8. Argument 2. Exponent 1/3.");
  await visit(11);
  await tap("Switch operation");
  await expect(report).toContainText("Combined argument 32. Logarithm 5.");
  await visit(16);
  await tap("Next power");
  await expect(report).toContainText("Logarithm 9.");
  await visit(21);
  await expect(svg.locator("[data-extra=true]")).toHaveCount(1);
  await tap("Switch operation");
  await expect(report).toContainText("False extra input.");
  await touch(390);
  await expect(report).toContainText("Both positive.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3FractionalBinomialDeck,"Question 1 of 18",[
  [1,[2,3,2],/Coefficient of x\^3 = -5\/16/],
  [6,[-3,0,2,2],/Coefficient of x\^2 = -9\/8/],
  [11,[2,1,2],/Coefficient of x\^2 = 1\/72/],
  [16,[4,3,0,2],/outside the strict interval. \|x\| < 1\/2/],
  [21,[2,0,3,2],/Sum 1.09550. Absolute error 0.00005/]
]);

test("9709 P3 1.7 touch changes a signed scale, open boundaries and the approximation order",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3FractionalBinomialDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3FractionalBinomialDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-series-report]");
  await visit(1);
  await touch(50);
  await expect(report).toContainText("Coefficient of x^2 = -1/8.");
  await visit(6);
  await tap("Next power");
  await expect(report).toContainText("Coefficient of x^3 = -27/16.");
  await touch(390);
  await expect(report).toContainText("Coefficient of x^3 = 27/16.");
  await visit(11);
  await tap("Next example");
  await expect(report).toContainText("Coefficient of x^2 = 1/72.");
  await visit(16);
  await expect(svg.locator("[data-inside=false]")).toHaveCount(1);
  await touch(220);
  await expect(svg.locator("[data-inside=true]")).toHaveCount(1);
  await touch(220-340/3);
  await expect(report).toContainText("At x = -1/2, outside");
  await visit(21);
  await expect(report).toContainText("Absolute error 0.00045.");
  await tap("Next degree");
  await expect(report).toContainText("Absolute error 0.00005.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3PartialFractionsDeck,"Question 1 of 21",[
  [1,[2,-1,0,2],/Combined numerator x\+5. 3 of 3 columns match/],
  [6,[1,-2,2,0,2],/Combined numerator x\^2\+9x-16. 3 of 3/],
  [11,[2,-1,1,0,2],/Combined numerator x\^2-6x\+11. 3 of 3/],
  [16,[1,2,-1,0,2],/Combined numerator 3x\^2-3x\+3. 3 of 3/],
  [21,[2,-1,1,0,2],/Combined numerator 2x\^2\+2x-7. 3 of 3/]
]);

test("9709 P3 1.6 touch rebuilds numerators for all five denominator shapes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3PartialFractionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3PartialFractionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-fractions-report]");
  const trial=async(n:number,a:number,b:number,c=0)=>{
    await visit(n);
    await touch(220+a*85);
    const raise=async(label:string,value:number)=>{
      for(let i=0;i<(value+5)%5;i++)await tap("Change "+label);
    };
    await raise(n===21?"A":"B",b);
    await raise(n===21?"B":"C",c);
    await expect(svg.locator("[data-match=true]")).toHaveCount(3);
    await expect(report).toContainText("Identity verified.");
    await tap("Next example");
    await expect(report).toContainText("Adjust the coefficients.");
  };
  await trial(1,2,-1);
  await trial(6,1,-2,2);
  await trial(11,2,-1,1);
  await trial(16,1,2,-1);
  await trial(21,2,-1,1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3FactorRemainderDeck,"Question 1 of 12",[
  [1,[-2,0,0,2],/P\(-2\) = -4/],
  [6,[1,0,2,2],/P\(1\/2\) = 33\/8/],
  [11,[1,0,-2,2],/P\(1\) = 0. Factor confirmed/],
  [16,[-3,0,2,2],/2 of 2 conditions met/],
  [21,[1,1,1,2],/Multiplicity 1. Distinct roots -2, 1\/2, 2/]
]);

test("9709 P3 1.5 touch changes fractional zeros, graph shifts, errors and repeated roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3FactorRemainderDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3FactorRemainderDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-factor-report]");
  await visit(1);
  await touch(305);
  await expect(report).toContainText("P(2) = 0. Factor confirmed.");
  await visit(6);
  await tap("Change a");
  await expect(svg.locator("[data-running]").last()).toHaveText("130/27");
  await visit(11);
  await touch(305);
  await expect(svg.locator("[data-zero=true]")).toHaveCount(1);
  await tap("Shift curve");
  await expect(report).toContainText("P(2) = 1.");
  await visit(16);
  await touch(118);
  await tap("Change B");
  await tap("Change B");
  await expect(svg.locator("[data-error='0']")).toHaveCount(2);
  await visit(21);
  await tap("Next example");
  await tap("Next example");
  await touch(220-340/6);
  await expect(report).toContainText("Multiplicity 2. Distinct roots -1, 2.");
  await tap("Scale curve");
  await expect(svg.locator("[data-root]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3PolynomialDivisionDeck,"Question 1 of 12",[
  [1,[2,0,1,2],/At x = 2, P = 0 and DQ \+ R = 1. Identity fails/],
  [6,[1,0,3,2],/Q = x\^2\+3x\+1, R = 5/],
  [11,[-1,0,3,2],/Q = 3x\^2\+2x-1, R = 4/],
  [16,[3,0,3,2],/Q = x\^2-x\+3, R = 2x-1/],
  [21,[2,0,0,2],/Q = 2x\+1, R = 3x-2/]
]);

test("9709 P3 1.4 touch clears coefficients and repairs a true identity with an invalid remainder",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3PolynomialDivisionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3PolynomialDivisionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-division-report]");
  const trial=(n:number)=>touch(220+34*n);
  await visit(1);
  await tap("Change error");
  await expect(report).toContainText("Identity fails.");
  await visit(6);
  await trial(1);
  await expect(report).toContainText("Column cleared.");
  await tap("Next step");
  await expect(report).toContainText("Column still nonzero.");
  await trial(3);
  await expect(report).toContainText("Column cleared.");
  await visit(11);
  await trial(3);
  await expect(report).toContainText("Residual = 4x^2-4x+5.");
  await visit(16);
  await tap("Next step");
  await trial(-1);
  await expect(report).toContainText("Residual = 3x^2+5x+5.");
  await visit(21);
  await expect(report).toContainText("Reduce the degree.");
  await trial(2);
  await tap("Next input");
  await expect(report).toContainText("At x = 1, P = 7 and DQ + R = 7. Division complete.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ModulusInequalitiesDeck,"Question 1 of 12",[
  [1,[-2,0,0,2],/Solution · -2 < x < 4/],
  [6,[-4,0,0,2],/Solution · x < -4 or x > 2/],
  [11,[0,0,0,2],/Solution · -1 < x < 2/],
  [16,[0,0,0,2],/Solution · -3 < x < 1\/3/],
  [21,[1,0,0,2],/Solution · 2\/3 < x < 4/]
]);

test("9709 P3 1.3 touch tests open and closed boundaries, rays and signed targets",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ModulusInequalitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ModulusInequalitiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-inequality-report]");
  await visit(1);
  await expect(svg.locator("[data-included=false]")).toHaveCount(2);
  await touch(50+9*34);
  await expect(report).toContainText("At 4 compare 3 < 3. False.");
  await tap("Change rule");
  await expect(svg.locator("[data-included=true]")).toHaveCount(2);
  await expect(report).toContainText("At 4 compare 3 ≤ 3. True.");
  await visit(6);
  await expect(svg.locator("[data-region]")).toHaveCount(2);
  await visit(11);
  await tap("Next example");
  await expect(report).toContainText("Solution · -1 < x < 4.");
  await visit(16);
  await tap("Next example");
  await expect(report).toContainText("Solution · 0 < x < 2.");
  await visit(21);
  await touch(50);
  await tap("Change rule");
  await tap("Change rule");
  await expect(report).toContainText("At -5 compare 13 > -4. True.");
  await expect(svg.locator("[data-region]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ModulusEquationsDeck,"Question 1 of 12",[
  [1,[5,1,-3,2],/Solutions · -1, 4/],
  [6,[1,0,3,2],/Isolated value 1. Solutions · 0, 1/],
  [11,[1,-2,2,2],/Solutions · -3, 1\/3/],
  [16,[1,-3,3,2],/Rejected 1. Solutions · 2\/5/],
  [21,[0,1,1,2],/Solutions · x ≥ 1/ ]
]);

test("9709 P3 1.2 touch finds a single root, rejected inputs and a shared ray",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ModulusEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ModulusEquationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-equation-report]");
  await visit(1);
  await expect(svg.locator("[data-solution]")).toHaveCount(2);
  await touch(50+2*340/7);
  await expect(svg.locator("[data-solution]")).toHaveCount(1);
  await visit(6);
  await touch(390);
  await expect(report).toContainText("Solutions · none.");
  await visit(11);
  await tap("Next slope");
  await expect(report).toContainText("Solutions · -3/2, 1/4.");
  await visit(16);
  await expect(svg.locator("[data-rejected='-4']")).toHaveCount(1);
  await tap("Next slope");
  await expect(svg.locator("[data-rejected]")).toHaveCount(2);
  await visit(21);
  await expect(svg.locator("[data-shared-ray]")).toHaveCount(1);
  await touch(390);
  await expect(svg.locator("[data-shared-ray]")).toHaveCount(0);
  await expect(report).toContainText("Solutions · -1/2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p3ModulusGraphsDeck,"Question 1 of 12",[
  [1,[-5,-2,1,2],/Distance 3. Height 3. Reflected input 1/],
  [6,[-1,3,-3,2],/Inside -5. Height 5. Corner x = 3\/2/],
  [11,[-2,2,2,2],/Corner x = -2\/3. Left slope -3. Right slope 3/],
  [16,[0,0,3,2],/Range y ≤ 3. At zero 1. Height 1/],
  [21,[0,3,0,2],/Intersections 2. Inputs -2, 0/ ]
]);

test("9709 P3 1.1 touch reflects a probe, follows both branches and sweeps through the corner",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p3ModulusGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p3ModulusGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-modulus-report]");
  await visit(1);
  await expect(svg.locator("[data-distance='3']")).toHaveCount(2);
  await tap("Next scale");
  await expect(report).toContainText("Height 6.");
  await visit(6);
  await expect(svg.locator("[data-negative='-5']")).toHaveCount(1);
  await touch(390);
  await expect(svg.locator("[data-negative]")).toHaveCount(0);
  await expect(svg.locator("[data-height='5']")).toHaveCount(1);
  await visit(11);
  await tap("Next gradient");
  await expect(svg.locator("[data-corner]")).toHaveAttribute("data-corner","2/3");
  await visit(16);
  await tap("Next multiplier");
  await expect(report).toContainText("At zero 2.");
  await visit(21);
  await expect(svg.locator("[data-level-input]")).toHaveCount(2);
  await touch(50+340/7);
  await expect(report).toContainText("Intersections 1.");
  await touch(50);
  await expect(svg.locator("[data-level-input]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1SuccessSequencesDeck,"Question 1 of 12",[
  [1,[5,2,0,2],/On trial 5 · 1\/8. By then 13\/16/],
  [6,[2,5,2,2],/Pair probability 1\/32. Given second time 1\/4/],
  [11,[2,2,1,2],/Tie by deadline 11\/64. Both finish 21\/64. Conditional tie 11\/21/],
  [16,[3,2,0,2],/Next chance 1\/2. First here 1\/5. Mean 7\/3/],
  [21,[4,0,0,2],/Selected 1. Win 1\/2. Mean length 5\/2/ ]
]);

test("9709 S1 7.5 touch changes the finishing target, clocks, replacement and terminal histories",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1SuccessSequencesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1SuccessSequencesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-binomial-report]");
  await visit(1);
  await tap("Change target");
  await expect(report).toContainText("On trial 5 · 3/16.");
  await visit(6);
  await touch(390);
  await expect(report).toContainText("Pair probability 0.");
  await visit(11);
  await expect(svg.locator("[data-meeting=true]")).toHaveCount(2);
  await touch(390);
  await expect(svg.locator("[data-meeting=true]")).toHaveCount(4);
  await visit(16);
  await touch(390);
  await expect(report).toContainText("Next chance unreachable.");
  await tap("Change rule");
  await expect(report).toContainText("Mean 3.");
  await visit(21);
  await tap("Next winner");
  await expect(svg.locator("[data-retained=true]")).toHaveCount(3);
  await tap("Next length");
  await expect(svg.locator("[data-retained=true]")).toHaveCount(1);
  await expect(report).toContainText("Selected 1/4.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1GeometricDeck,"Question 1 of 12",[
  [1,[4,1,0,2],/T = 4. Failures 3. Probability 8\/81/],
  [6,[4,1,0,2],/T > 4. Probability 16\/81/],
  [11,[3,2,2,2],/Further mean 4. Total mean 7/],
  [16,[2,2,2,2],/Ratio 3\/5. Matches. Mean 5\/2/],
  [21,[3,1,0,2],/Reaching cap 4\/9. Final success 4\/27. Mean attempts 19\/9/ ]
]);

test("9709 S1 7.4 touch changes clocks, updates a tail and merges both terminal paths",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1GeometricDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1GeometricDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-binomial-report]");
  await visit(1);
  await expect(svg.locator("[data-outcome=F]")).toHaveCount(3);
  await tap("Change counter");
  await expect(svg.locator("[data-recorded]")).toHaveText("3");
  await visit(6);
  await tap("Next condition");
  await expect(report).toContainText("Probability 8/27.");
  await expect(svg.locator("[data-in-tail=true]")).toHaveCount(6);
  await visit(11);
  await touch(390);
  await expect(report).toContainText("Further mean 4. Total mean 9.");
  await visit(16);
  await tap("Move pair");
  await expect(svg.locator("[data-point='3']")).toHaveText("18/125");
  await touch(50);
  await expect(report).toContainText("Try again.");
  await visit(21);
  await expect(svg.locator("[data-cap-weight]")).toHaveCount(4);
  await tap("Merge");
  await expect(svg.locator("[data-cap-weight]")).toHaveCount(3);
  await expect(svg.locator("[data-cap-weight='12']")).toHaveCount(1);
  await touch(50);
  await expect(report).toContainText("Mean attempts 1.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1MixedBinomialDeck,"Question 1 of 12",[
  [1,[1,1,3,2],/Total probability 15\/64/],
  [6,[2,1,1,2],/Given total, P\(A = 1\) = 9\/23/],
  [11,[2,0,0,2],/Given count, P\(A\) = 27\/28. Variance 9\/8/],
  [16,[2,2,0,2],/Qualify 1\/2. P\(Y = 2\) = 3\/8/],
  [21,[1,2,0,2],/Retained 15\/16. Mean 32\/15. Variance 176\/225/ ]
]);

test("9709 S1 7.3 touch isolates allocations, redraws machines and changes the qualifying rule",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1MixedBinomialDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1MixedBinomialDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-binomial-report]");
  await visit(1);
  await expect(svg.locator("[data-route=true]")).toHaveCount(2);
  await touch(220);
  await expect(report).toContainText("59/128.");
  await visit(6);
  await tap("Select row");
  await expect(report).toContainText("P(A = 2) = 1/46.");
  await visit(11);
  await tap("Switch machine rule");
  await expect(report).toContainText("Variance 3/4.");
  await visit(16);
  await tap("Change rule");
  await expect(svg.locator("[data-qualifies=true]")).toHaveCount(1);
  await expect(report).toContainText("675/2048.");
  await visit(21);
  await tap("Switch tail");
  await expect(svg.locator("[data-kept=true]")).toHaveCount(2);
  await expect(report).toContainText("Mean 4/5.");
  await touch(50);
  await expect(report).toContainText("Variance 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1InverseBinomialDeck,"Question 1 of 12",[
  [1,[3,5,0,2],/Mean 6. Variance 21\/5. SD 2.0494/],
  [6,[6,2,0,2],/Valid. p · 1\/4. n · 8/],
  [11,[2,4,0,2],/Admissible p · 1\/5, 4\/5/],
  [16,[3,0,0,2],/At least one 7\/8. Meets target. Least n · 3/],
  [21,[6,2,1,2],/Upper tail 37\/256. Misses target. Least r · 7/ ]
]);

test("9709 S1 7.2 touch swaps counts, invalidates a model and changes strictness",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1InverseBinomialDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1InverseBinomialDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-binomial-report]");
  await visit(1);
  await tap("Swap count");
  await expect(svg.locator("[data-moment='0']")).toHaveText("Mean · 14");
  await visit(6);
  await tap("Change input");
  await expect(svg.locator("[data-valid=false]")).toHaveCount(1);
  await tap("Next mean");
  await expect(report).toContainText("n · 12.");
  await visit(11);
  await expect(svg.locator("[data-allowed=true]")).toHaveCount(2);
  await tap("Next rule");
  await expect(svg.locator("[data-allowed=true]")).toHaveCount(1);
  await visit(16);
  await tap("Next rule");
  await expect(report).toContainText("Least n · 4.");
  await tap("Next rule");
  await expect(report).toContainText("Largest n · 3.");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("Upper tail 0. Meets target.");
  await touch(50);
  await expect(report).toContainText("Upper tail 1. Misses target.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1BinomialModelsDeck,"Question 1 of 12",[
  [1,[2,1,1,2],/Next 1\/5. Dependent draws/],
  [6,[2,1,0,2],/One pattern 27\/1024. Orders 10. Count 135\/512/],
  [11,[2,2,1,2],/Last count 5. Observed 25\/256. Exact 3\/32/],
  [16,[2,1,0,2],/Selected 459\/512. Outside 53\/512/],
  [21,[1,5,3,2],/Selected 25\/32. Outside 7\/32/ ]
]);

test("9709 S1 7.1 touch changes sampling, rotates positions, reruns the Binostat and moves endpoints",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1BinomialModelsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1BinomialModelsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-binomial-report]");
  await visit(1);
  await tap("Change rule");
  await expect(svg.locator("[data-chance='1']")).toHaveText("1/3");
  await visit(6);
  await expect(svg.locator("[data-hit=true]")).toHaveCount(2);
  await tap("Rotate");
  await expect(svg.locator("[data-hit]").first()).toHaveText("F");
  await visit(11);
  await expect(svg.locator("[data-last-ball]")).toHaveAttribute("data-last-ball","5");
  await tap("Drop again");
  await expect(svg).toContainText("run 2");
  await tap("Next batch");
  await expect(svg).toContainText("2048 balls");
  await visit(16);
  await tap("Next comparison");
  await expect(report).toContainText("Selected 81/128.");
  await visit(21);
  await expect(svg.locator("[data-selected=true]")).toHaveCount(3);
  await touch(390);
  await expect(report).toContainText("Selected 0.");
  await tap("Change ends");
  await touch(50);
  await expect(report).toContainText("Selected 63/64.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1InverseApplicationsDeck,"Question 1 of 12",[
  [1,[4,0,0,2],/Mean 13\/5. Required score 4. Valid integer/],
  [6,[-2,6,0,2],/Mean −2\/5. Variance 196\/25. Distinct scores 3/],
  [11,[4,1,1,2],/Fair fee 4. Net mean 0. Loss 3\/10/],
  [16,[6,0,2,2],/A mean 0, variance 1. B mean 0, variance 12/],
  [21,[3,0,0,2],/Above mean 2. Probability 3\/10/ ]
]);

test("9709 S1 6.5 touch tests the score constraint, equal outputs, fair fees and a moving cutoff",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1InverseApplicationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1InverseApplicationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-rewards-report]");
  await visit(1);
  await tap("Next target");
  await expect(report).toContainText("Required score 6.");
  await visit(6);
  await touch(220);
  await expect(svg.locator("[data-output='6']")).toHaveCount(3);
  await expect(report).toContainText("Variance 0. Distinct scores 1.");
  await visit(11);
  await touch(50);
  await expect(report).toContainText("Net mean 27/10. Loss 0.");
  await visit(16);
  await tap("Change B");
  await expect(svg.locator("[data-game]")).toHaveCount(2);
  await expect(svg.getByText("Loss · 1/4")).toBeVisible();
  await visit(21);
  await expect(svg.locator("[data-include=true]")).toHaveCount(2);
  await touch(177.5);
  await expect(report).toContainText("Above mean 2. Probability 3/10.");
  await tap("Next condition");
  await expect(report).toContainText("At or above mean 2. Probability 4/5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1ConditionalProcessesDeck,"Question 1 of 12",[
  [1,[2,0,2,2],/11\/25. Mean 31\/25. Variance 364\/625/],
  [6,[3,2,2,2],/given 2 · 9\/11. Mean 26\/25. Variance 249\/625/],
  [11,[2,0,0,2],/Kept 7 of 10. Mean 18\/7. Variance 12\/49/],
  [16,[2,1,4,2],/Signal 12\/25. Mean 17\/12. Variance 59\/144/],
  [21,[2,3,1,2],/Retry chance 3\/5. Mean 14\/5. Variance 114\/25/ ]
]);

test("9709 S1 6.4 touch reverses a transfer, changes the condition and combines equal rewards",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1ConditionalProcessesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1ConditionalProcessesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-conditional-report]");
  await visit(1);
  await expect(svg.locator("[data-source-a]")).toHaveCount(3);
  await touch(390);
  await expect(report).toContainText("7/25.");
  await visit(6);
  await expect(svg.locator("[data-observed='2']")).toHaveCount(1);
  await tap("Next observation");
  await expect(report).toContainText("given 0 · 1/3.");
  await visit(11);
  await expect(svg.locator("[data-retain=true]")).toHaveCount(2);
  await tap("Next condition");
  await expect(report).toContainText("Mean 4/3.");
  await visit(16);
  await expect(svg.locator("[data-updated='12']")).toHaveCount(1);
  await touch(390);
  await expect(report).toContainText("Signal 39/50.");
  await visit(21);
  await tap("Next rewards");
  await expect(svg.locator("[data-score='4']")).toHaveCount(2);
  await expect(lab.getByRole("table").locator("tbody tr")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1SamplingPositionsDeck,"Question 1 of 12",[
  [1,[3,3,4,2],/Support 0 to 3. Sets 35. Mean 9\/7. Variance 24\/49/],
  [6,[4,0,0,2],/Score 5. Probability 3\/10. Mean 22\/5/],
  [11,[3,2,4,2],/1\/5. Mean 7\/3. Variance 14\/9/],
  [16,[5,3,4,2],/6\/35. Mean 6. Variance 6\/5/],
  [21,[3,3,2,2],/Kept 9 of 35. Mean 10\/3. Variance 2\/9/ ]
]);

test("9709 S1 6.3 touch explores changing support, labelled pairs and restricted stopping positions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1SamplingPositionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1SamplingPositionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-sampling-report]");
  await visit(1);
  await expect(svg.locator("[data-count='0']")).toHaveCount(3);
  await touch(50);
  await expect(report).toContainText("Support 0 to 1.");
  await visit(6);
  await expect(svg.locator("[data-card=true]")).toHaveCount(2);
  await tap("Switch score");
  await expect(report).toContainText("Score 0. Probability 1/10.");
  await touch(390);
  await expect(svg.locator("[data-same=true]")).toHaveCount(4);
  await visit(11);
  await touch(390);
  await expect(svg.getByText("Beyond the final draw")).toBeVisible();
  await visit(16);
  await touch(50);
  await expect(svg.getByText("No possible stop here")).toBeVisible();
  await visit(21);
  await expect(svg.locator("[data-kept=true]")).toHaveCount(3);
  await tap("Next range");
  await expect(report).toContainText("Kept 12 of 15.");
  await tap("Next range");
  await expect(svg.locator("[data-kept=true]")).toHaveCount(2);
  await expect(lab.getByRole("table")).toBeVisible();
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1FiniteExperimentsDeck,"Question 1 of 12",[
  [1,[4,3,4,2],/1\/4. Mean 9\/2. Variance 23\/12/],
  [6,[1,4,0,2],/3\/8. Mean 5\/4. Variance 15\/16/],
  [11,[3,4,1,2],/5\/16. Mean 25\/8. Variance 55\/64/],
  [16,[0,0,1,2],/1\/4. Mean 7\/4. Variance 41\/16/],
  [21,[2,3,4,2],/Exactly one 37\/125. Mean 9\/5. Variance 16\/25/ ]
]);

test("9709 S1 6.2 touch folds signed gaps, switches extremes and rebuilds a weighted table",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1FiniteExperimentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1FiniteExperimentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-experiment-report]");
  await visit(1);
  await expect(svg.locator("[data-hit=true]")).toHaveCount(3);
  await touch(390);
  await expect(report).toContainText("P(X = 10) 0.");
  await visit(6);
  await expect(svg.locator("[data-reflection=true]")).toHaveCount(2);
  await tap("Switch sign rule");
  await expect(svg.locator("[data-hit=true]")).toHaveCount(4);
  await visit(11);
  await tap("Swap extreme");
  await expect(report).toContainText("Mean 15/8.");
  await visit(16);
  await expect(svg.locator("[data-hit=true]")).toHaveCount(4);
  await tap("Change columns");
  await expect(svg.locator("[data-hit=true]")).toHaveCount(2);
  await visit(21);
  await expect(svg.locator("[data-path]")).toHaveCount(8);
  await expect(lab.getByRole("table")).toBeVisible();
  await touch(50);
  await expect(report).toContainText("Mean 8/5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1DistributionTablesDeck,"Question 1 of 12",[
  [1,[1,0,0,2],/Count 6 of 8. Probability 3\/4/],
  [6,[8,3,0,2],/Sum 1. Invalid entry/],
  [11,[2,3,0,2],/Mean 13\/10. Second moment 61\/10. Variance 441\/100/],
  [16,[1,4,1,2],/Match. Mean 1\/4. Variance 11\/16/],
  [21,[5,3,1,2],/Mean 8\/5. Target 8\/5. Required end probabilities 1\/2 and 1\/5/ ]
]);

test("9709 S1 6.1 touch groups tickets, checks probabilities and matches two moments",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1DistributionTablesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1DistributionTablesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-distribution-report]");
  await visit(1);
  await expect(lab.getByRole("table")).toBeVisible();
  await expect(svg.locator("[data-keep=true]")).toHaveCount(3);
  await touch(50);
  await expect(report).toContainText("Probability 1/4.");
  await visit(6);
  await expect(report).toContainText("Wrong total.");
  await touch(390);
  await expect(report).toContainText("Sum 17/10.");
  await visit(11);
  await expect(svg.locator("[data-mass]")).toHaveCount(10);
  await tap("Shift scores");
  await expect(report).toContainText("Mean 23/10.");
  await expect(report).toContainText("Variance 441/100.");
  await visit(16);
  await expect(report).toContainText("Try again.");
  await tap("Next card");
  await tap("Next card");
  await expect(svg.locator("[data-fit=true]")).toHaveCount(1);
  await tap("Change unit");
  await expect(report).toContainText("Match. Mean 0. Variance 2.");
  await visit(21);
  await tap("Next target");
  await expect(report).toContainText("Required end probabilities 2/5 and 3/10.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1ChangingSamplesDeck,"Question 1 of 12",[
  [1,[4,3,4,2],/Different. Count 24 of 42. Probability 4\/7/],
  [6,[4,5,1,2],/Exactly 1 red. Sets 40 of 84. Probability 10\/21/],
  [11,[3,1,1,2],/Return red 8\/25. Restore counts 14\/25. Return same token 1\/5/],
  [16,[3,2,2,2],/Return blue only. Red second 27\/50. Different 27\/50/],
  [21,[3,4,5,2],/Stop at 5 · 8\/35. By then 6\/7/ ]
]);

test("9709 S1 4.5 touch changes orders, transfers, replacement and the stopping position",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1ChangingSamplesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1ChangingSamplesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-sample-report]");
  await visit(1);
  await expect(svg.locator("[data-included=true]")).toHaveCount(1);
  await touch(50);
  await expect(report).toContainText("Probability 0.");
  await visit(6);
  await tap("Next count");
  await expect(report).toContainText("Sets 4 of 84.");
  await visit(11);
  await expect(svg.locator("[data-arrival=red]")).toHaveCount(1);
  await tap("Switch transfer");
  await expect(svg.locator("[data-arrival=blue]")).toHaveCount(1);
  await expect(report).toContainText("Restore counts 14/25.");
  await tap("Change bag B");
  await expect(report).toContainText("Return red 13/25.");
  await visit(16);
  await expect(svg.locator("[data-left='5']")).toHaveCount(1);
  await tap("Next rule");
  await expect(report).toContainText("Red second 27/50.");
  await tap("Next rule");
  await expect(svg.locator("[data-left='5']")).toHaveCount(2);
  await visit(21);
  await expect(svg.locator("[data-end='0']")).toHaveCount(1);
  await tap("Next position");
  await expect(report).toContainText("Stop at 3 · 8/35. By then 13/35.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1TreeMixturesDeck,"Question 1 of 12",[
  [1,[2,4,1,2],/Success 11\/25. Failure 14\/25/],
  [6,[1,9,1,2],/A given S 1\/2. A given F 1\/82/],
  [11,[3,0,0,2],/Success 45%. Target 45%. Required A share · 3\/10/],
  [16,[2,4,1,2],/Same source 7\/25. Fresh choices 121\/625. Gap 54\/625/],
  [21,[2,0,3,2],/Pass 103\/125. Retry given pass 33\/103/ ]
]);

test("9709 S1 4.4 touch reweights sources, matches rates and removes a retry",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1TreeMixturesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1TreeMixturesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-tree-report]");
  await visit(1);
  await expect(svg.locator("[data-leaf]")).toHaveCount(4);
  await touch(390);
  await expect(report).toContainText("Success 17/25.");
  await visit(6);
  await expect(svg.locator("[data-source=A]")).toHaveCount(14);
  await expect(svg.locator("[data-source=B]")).toHaveCount(8);
  await touch(50);
  await expect(report).toContainText("A given S 7/16.");
  await visit(11);
  await tap("Next target");
  await expect(report).toContainText("Required A share · 2/5.");
  await tap("Next rates");
  await tap("Next rates");
  await expect(report).toContainText("Impossible.");
  await tap("Next target");
  await expect(report).toContainText("Any share.");
  await visit(16);
  await tap("Equal rates");
  await expect(report).toContainText("Gap 0.");
  await expect(svg.locator("[data-double='400']")).toHaveCount(2);
  await visit(21);
  await expect(svg.locator("[data-pass]")).toHaveCount(4);
  for(let i=0;i<3;i++)await tap("Change retry");
  await expect(report).toContainText("Pass 14/25. Retry given pass 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1TablesConditioningDeck,"Question 1 of 12",[
  [1,[6,1,0,2],/A or B. Count 28. Probability 7\/12/],
  [6,[0,3,0,2],/Empty group. Conditional probability is not defined/],
  [11,[6,1,1,2],/Joint 1\/8. Product 1\/8. Independent/],
  [16,[8,2,2,2],/Implied P\(B\) 4\/5. Impossible table/],
  [21,[6,0,4,2],/Diagonal products 24 and 24. Required x 6. Independent/ ]
]);

test("9709 S1 4.3 touch switches the given group, checks an impossible table and solves a missing count",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1TablesConditioningDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1TablesConditioningDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-tables-report]");
  await visit(1);
  await expect(lab.getByRole("table")).toBeVisible();
  await expect(svg.locator("[data-region=true]")).toHaveCount(1);
  await tap("Next event");
  await expect(report).toContainText("Probability 3/5.");
  await visit(6);
  await expect(report).toContainText("Count 6 of 15.");
  await expect(svg.locator("[data-group=true]")).toHaveCount(2);
  await touch(390);
  await expect(report).toContainText("Count 21 of 35.");
  await visit(11);
  await touch(390);
  await expect(svg.locator("[data-rate='1/2']")).toHaveCount(3);
  await tap("Swap groups");
  await expect(svg.locator("[data-rate='2/5']")).toHaveCount(3);
  await visit(16);
  await touch(390);
  await expect(svg.locator("[data-possible=false]")).toHaveCount(1);
  await tap("Change A given B");
  await expect(report).toContainText("Impossible table.");
  await visit(21);
  await tap("Change neither");
  await expect(report).toContainText("Required x 24/5.");
  await expect(svg.locator("[data-equal=false]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1FiniteSequencesDeck,"Question 1 of 12",[
  [1,[2,0,7,2],/Adjacent successes. Probability 32\/125/],
  [6,[1,3,4,2],/Exactly one 46\/125. At least one 117\/125/],
  [11,[4,0,2,2],/A wins. Probability 4\/9/],
  [16,[3,5,1,2],/First at 3 · 16\/125. By then 61\/125/],
  [21,[3,4,4,2],/Second S 4\/5. Different 11\/25. Independent/ ]
]);

test("9709 S1 4.2 touch compares paths, conditional wins, a repeated key and an adaptive signal",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1FiniteSequencesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1FiniteSequencesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-sequences-report]");
  await visit(1);
  await expect(report).toContainText("SFS. Probability 12/125.");
  await tap("Next event");
  await expect(svg.locator("[data-selected=true]")).toHaveCount(3);
  await touch(390);
  await expect(report).toContainText("Exactly one. Probability 12/125.");
  await visit(6);
  await expect(svg.locator("[data-single]")).toHaveCount(3);
  await tap("Change third");
  await expect(report).toContainText("Exactly one 64/125.");
  await visit(11);
  await expect(svg.locator("[data-win=true]")).toHaveCount(3);
  await tap("First result");
  await expect(report).toContainText("Probability 8/9.");
  await tap("First result");
  await expect(report).toContainText("Probability 4/9.");
  await visit(16);
  await tap("Return failures");
  await expect(report).toContainText("By then 61/125.");
  await tap("Set failures aside");
  await touch(390);
  await expect(svg.getByText("Attempt never reached")).toBeVisible();
  await visit(21);
  await expect(svg.locator("[data-product]")).toHaveCount(4);
  await tap("Match rates");
  await expect(report).toContainText("Second S 4/5. Different 11/25. Independent.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1SampleSpacesDeck,"Question 1 of 12",[
  [1,[10,6,1,2],/Favourable 6 of 36. Probability 1\/6/],
  [6,[5,2,1,2],/Sixes 299 of 600. Model probability 1\/2/],
  [11,[5,2,0,2],/Exactly one. Count 10. Probability 5\/12/],
  [16,[0,3,0,2],/Intersection 0. Product 1\/4. Dependent. Mutually exclusive/],
  [21,[4,1,2,2],/Same colour. Weight 18 of 36. Probability 1\/2/]
]);

test("9709 S1 4.1 touch extends 120 rolls to 600, changes the model and checks event weights",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1SampleSpacesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1SampleSpacesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-spaces-report]");
  await visit(1);
  await expect(svg.locator("[data-sum=true]")).toHaveCount(4);
  await touch(390);
  await expect(report).toContainText("Probability 1/36.");
  await visit(6);
  await expect(report).toContainText("Sixes 27 of 120.");
  await tap("Extend to 600");
  await expect(report).toContainText("Sixes 108 of 600.");
  await tap("Change bias");
  await expect(report).toContainText("Sixes 181 of 600.");
  await tap("New sample");
  await expect(report).toContainText("Sixes 172 of 600.");
  await visit(11);
  await tap("Next event");
  await expect(report).toContainText("Both. Count 5.");
  await visit(16);
  await expect(svg.locator("[data-both=true]")).toHaveCount(1);
  await touch(50);
  await expect(report).toContainText("Mutually exclusive.");
  await visit(21);
  await expect(svg.locator("[data-spin=true]")).toHaveCount(3);
  await tap("Next event");
  await expect(report).toContainText("Probability 11/18.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1MixedCountingDeck,"Question 1 of 12",[
  [1,[4,7,1,2],/Without A 360. With A 240. Total 600/],
  [6,[5,2,1,2],/Physical probability 5\/6. Uniform patterns 3\/4/],
  [11,[4,7,1,2],/Favourable 2400. Eligible 2640. Probability 10\/11/],
  [16,[0,5,5,2],/Favourable 32. Eligible 252. Probability 8\/63/],
  [21,[2,6,2,2],/Favourable 45. Eligible 255. Probability 3\/17/]
]);

test("9709 S1 5.5 touch switches conditional events, physical counts and paired samples",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1MixedCountingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1MixedCountingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-mixed-report]");
  await visit(1);
  await tap("Next rule");
  await expect(svg.locator("[data-can=true]")).toHaveCount(2);
  await expect(report).toContainText("Total 100.");
  await visit(6);
  await touch(390);
  await expect(report).toContainText("Physical probability 4/5.");
  await visit(11);
  await tap("Next condition");
  await expect(svg.locator("[data-hit=true]")).toHaveCount(3);
  await expect(report).toContainText("Eligible 2640. Probability 1.");
  await visit(16);
  await expect(svg.locator("[data-person=true]")).toHaveCount(4);
  await touch(390);
  await expect(report).toContainText("Probability 1/21.");
  await visit(21);
  await touch(220);
  await expect(svg.locator("[data-kept=true]")).toHaveCount(6);
  await expect(report).toContainText("Probability 14/65.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1AllocationsDeck,"Question 1 of 12",[
  [1,[4,6,4,2],/Not enough people. Allocations 0/],
  [6,[2,2,3,2],/Labelled 210. Divisor 2. Divisions 105/],
  [11,[2,4,1,2],/Choices for the team of A 20. Total 40/],
  [16,[6,4,2,2],/Ordered seat pairs 12. Total 4320/],
  [21,[2,4,3,2],/Vacancy patterns 22. Total 15840/]
]);

test("9709 S1 5.4 touch changes group symmetry, labels, seating rules and vacancy patterns",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1AllocationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1AllocationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-allocations-report]");
  await visit(1);
  await expect(svg.locator("[data-group]")).toHaveCount(3);
  await tap("West places");
  await expect(report).toContainText("Unassigned 2.");
  await visit(6);
  await tap("Third size");
  await expect(report).toContainText("Divisor 2. Divisions 105.");
  await visit(11);
  await tap("Name teams");
  await expect(report).toContainText("Total 70.");
  await touch(390);
  await expect(svg.locator("[data-locked=true]")).toHaveCount(3);
  await visit(16);
  await expect(svg.locator("[data-partner=true]")).toHaveCount(2);
  await touch(50+340/3);
  await expect(report).toContainText("Total 192.");
  await visit(21);
  await expect(svg.locator("[data-empty=true]")).toHaveCount(2);
  await tap("Next rule");
  await expect(report).toContainText("Vacancy patterns 6. Total 4320.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1SelectionsDeck,"Question 1 of 12",[
  [1,[5,10,2,2],/Teams 252. Assignments per team 20. Total 5040/],
  [6,[3,5,1,2],/Choices from A 4. Choices from B 15. Teams 60/],
  [11,[2,5,6,2],/Accepted 100. Excluded 26/],
  [16,[4,4,8,2],/Accepted teams 30/],
  [21,[2,4,0,2],/Copies per selected team 4. Mixed teams 120. Constructions 420/]
]);

test("9709 S1 5.3 touch tests appointments, categories, candidate restrictions and marked pairs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1SelectionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1SelectionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-selections-report]");
  await visit(1);
  await tap("Next post rule");
  await expect(report).toContainText("Total 168.");
  await visit(6);
  await touch(390);
  await expect(report).toContainText("Teams 0.");
  await visit(11);
  await tap("Use at most");
  await expect(report).toContainText("Accepted 81.");
  await expect(svg.locator("[data-term=true]")).toHaveCount(3);
  await visit(16);
  await touch(220);
  await expect(report).toContainText("Accepted teams 55.");
  await expect(svg.locator("[data-selected=true]")).toHaveCount(2);
  await visit(21);
  await expect(svg.locator("[data-start]")).toHaveCount(3);
  await touch(186);
  await expect(report).toContainText("Copies per selected team 4.");
  await expect(svg.locator("[data-start]")).toHaveCount(4);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1RepeatedObjectsDeck,"Question 1 of 12",[
  [1,[1,2,2,2],/Too few A tiles. Count 0/],
  [6,[5,2,0,2],/Exactly one pair. Count 72/],
  [11,[2,4,1,2],/Gaps 3. Gap sets 3. Total 72/],
  [16,[3,4,2,2],/Gaps 5. Run patterns 3. Total 720/],
  [21,[3,6,2,2],/Each event 120. Both 0. At least one 240/]
]);

test("9709 S1 5.2 touch fixes repeated ends, separates runs and tests overlapping pair conditions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1RepeatedObjectsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1RepeatedObjectsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-repeated-report]");
  await visit(1);
  await expect(svg.locator("[data-tile]")).toHaveCount(7);
  await tap("Fix ends");
  await expect(report).toContainText("Visible 180.");
  await tap("Fix ends");
  await touch(50);
  await expect(report).toContainText("Too few A tiles.");
  await visit(6);
  await expect(svg.locator("[data-chosen=true]")).toHaveCount(2);
  await touch(50);
  await expect(report).toContainText("Count 84.");
  await visit(11);
  await expect(svg.locator("[data-counter]")).toHaveCount(2);
  await tap("Next rule");
  await expect(report).toContainText("Total 72.");
  await visit(16);
  await touch(390);
  await expect(report).toContainText("Total 0.");
  await visit(21);
  await tap("Change direction");
  await expect(report).toContainText("Both 24.");
  await tap("Change direction");
  await expect(report).toContainText("Both 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1DistinctArrangementsDeck,"Question 1 of 12",[
  [1,[8,4,4,2],/West 32. East 8. Total 40/],
  [6,[3,7,2,2],/Ignore order. Count 35/],
  [11,[4,6,1,2],/Ends in zero 60. Other endings 96. Total 156/],
  [16,[2,7,3,2],/Position pairs 10. Orders per pair 1. Total 1200/],
  [21,[3,6,6,2],/BCA fails. Valid orders 2. Total 120/]
]);

test("9709 S1 5.1 touch changes continuations, number length, gap and block restrictions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1DistinctArrangementsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1DistinctArrangementsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-distinct-report]");
  await visit(1);
  await expect(svg.locator("[data-option]")).toHaveCount(16);
  await touch(390);
  await expect(report).toContainText("Total 28.");
  await visit(6);
  await tap("Next rule");
  await expect(report).toContainText("Count 125.");
  await tap("Next rule");
  await expect(report).toContainText("Count 10.");
  await visit(11);
  await tap("Next rule");
  await expect(svg.locator("[data-allowed]")).toHaveCount(10);
  await expect(report).toContainText("Total 30.");
  await visit(16);
  await touch(390);
  await expect(report).toContainText("Total 0.");
  await visit(21);
  await expect(svg.locator("[data-order]")).toHaveCount(6);
  await tap("Keep together");
  await expect(report).toContainText("Total 72.");
  await touch(390);
  await expect(report).toContainText("CBA fails.");
  await visit(30);
  await expect(report).toContainText("Total 120.");
  await tap("Allow gaps");
  await expect(report).toContainText("Total 240.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1FrequencySynthesisDeck,"Question 1 of 12",[
  [1,[3,1,1,2],/Sum 43. Square-sum 275. Variance ≈ 5\.484/],
  [6,[6,2,1,2],/Count 24. Estimated mean ≈ 6\.667. Estimated variance ≈ 18\.889/],
  [11,[8,2,1,2],/Cumulative count 32. Estimated cutoff ≈ 13\.333/],
  [16,[3,2,1,2],/Midpoint variance 16. Actual variance 1/],
  [21,[3,3,2,2],/Trial pair 3 and 9. Both totals agree/]
]);

test("9709 S1 3.5 touch alters counts, tails, within-class positions and repeated readings",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1FrequencySynthesisDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1FrequencySynthesisDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-frequency-report]");
  await visit(1);
  await expect(svg.locator("[data-row]")).toHaveCount(3);
  await touch(50);
  await expect(report).toContainText("Variance ≈ 9.");
  await visit(6);
  await expect(svg.locator("[data-bar]")).toHaveCount(3);
  await tap("Change last bar");
  await expect(report).toContainText("Count 24.");
  await visit(11);
  await tap("Count above");
  await expect(report).toContainText("Cumulative count 30. Estimated cutoff ≈ 15.");
  await visit(16);
  await expect(svg.locator("[data-raw]")).toHaveCount(8);
  await tap("Next pattern");
  await touch(390);
  await expect(report).toContainText("Actual variance 1.");
  await visit(21);
  await touch(50+340*4/6);
  await expect(report).toContainText("Both totals agree.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1PooledVariationDeck,"Question 1 of 13",[
  [1,[6,1,1,2],/Count 4. Total 27. Square-sum 191/],
  [6,[12,1,1,2],/Combined mean ≈ 8. Variance ≈ 10\.667/],
  [11,[8,2,0,2],/Mean of B 12. Implied variance 10. Feasible/],
  [16,[5,2,1,2],/New variance ≈ 20. SD unchanged/],
  [21,[6,1,5,2],/Mean 12. Variance 25. Within bound/]
]);

test("9709 S1 3.4 touch changes the edit, group, SD and movement bound",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1PooledVariationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1PooledVariationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-pooled-report]");
  await visit(1);
  await tap("Next edit");
  await expect(report).toContainText("Count 4. Total 27.");
  await visit(6);
  await expect(svg.locator("[data-pool]")).toHaveCount(6);
  await tap("Reverse B");
  await expect(report).toContainText("Variance ≈ 10.667");
  await visit(11);
  await touch(50);
  await expect(report).toContainText("Impossible.");
  await visit(16);
  await expect(report).toContainText("SD unchanged.");
  await touch(220);
  await expect(report).toContainText("SD decreases.");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("Above bound.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1ReconstructionDeck,"Question 1 of 12",[
  [1,[15,2,4,2],/Minimum ≈ 16. Impossible/],
  [6,[9,1,0,2],/Squared mean 16. Means −4 and 4/],
  [11,[1,3,1,2],/One value has zero variance. Valid counts 9/],
  [16,[15,2,0,2],/Trial sum −4. Trial square-sum 20. Both match/],
  [21,[2,1,3,2],/Sum 12. Square-sum 44. Variance ≈ 2/]
]);

test("9709 S1 3.3 touch checks equality, filters roots and distinguishes either origin",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1ReconstructionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1ReconstructionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-reconstruction-report]");
  await visit(1);
  await expect(report).toContainText("All equal.");
  await touch(50);
  await expect(report).toContainText("Impossible.");
  await visit(6);
  await expect(svg.locator("[data-accepted=true]")).toHaveCount(2);
  await tap("Change sign test");
  await expect(svg.locator("[data-accepted=true]")).toHaveCount(1);
  await touch(390);
  await expect(report).toContainText("Means none.");
  await visit(11);
  await expect(svg.locator("[data-fit=true]")).toHaveCount(2);
  await touch(50);
  await expect(report).toContainText("One value has zero variance.");
  await visit(16);
  await expect(report).toContainText("Both match.");
  await tap("Change report");
  await expect(report).toContainText("Mismatch.");
  await visit(21);
  await touch(50);
  await expect(report).toContainText("Square-sum 36. Variance ≈ 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1CodedTotalsDeck,"Question 1 of 12",[
  [1,[10,1,0,2],/Coded sum 4. Square-sum 24. Variance 5/],
  [6,[4,3,1,2],/Multiplier −4. Mean 12. SD ≈ 8/],
  [11,[-2,2,0,2],/Origin 8. New sum 4. New square-sum 28/],
  [16,[10,3,2,2],/Cross term −320. Sum 24. Square-sum 208/],
  [21,[3,3,1,2],/Slope −3. Intercept 39. Output SD ≈ 6/]
]);

test("9709 S1 3.2 touch shifts an origin, cancels the cross term and reverses both calibrations",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1CodedTotalsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1CodedTotalsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-coded-report]");
  await visit(1);
  await touch(50);
  await expect(svg.locator("[data-raw]")).toHaveCount(4);
  await expect(report).toContainText("Coded sum 28. Square-sum 216. Variance 5.");
  await visit(6);
  await tap("Reverse sign");
  await expect(report).toContainText("Multiplier −3. Mean 17.");
  await visit(11);
  await touch(220);
  await expect(report).toContainText("Origin 10. New sum 4. New square-sum 24.");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("Cross term 0.");
  await visit(21);
  await expect(svg.locator("[data-slope]")).toHaveCount(2);
  await tap("Reverse sign");
  await expect(report).toContainText("Slope −4. Intercept 46.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1VariationDeck,"Question 1 of 11",[
  [1,[4,1,1,2],/Shared mean 7. SD of A 1. SD of B 4/],
  [6,[16,1,1,2],/Range 15. IQR 4/],
  [11,[8,2,1,2],/Lower quartile 2. Median 4. Upper quartile 6/],
  [16,[8,3,1,2],/Centred total ≈ 20. Variance ≈ 5/],
  [21,[5,1,1,2],/Total 44. Minimum ≈ 42. Extra ≈ 2/]
]);

test("9709 S1 3.1 touch tests robustness, repeated positions and the reference curve",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1VariationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1VariationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-variation-report]");
  await visit(1);
  await touch(50);
  await expect(svg.locator("[data-reading]")).toHaveCount(8);
  await expect(report).toContainText("SD of B 0.");
  await visit(6);
  await touch(390);
  await expect(report).toContainText("Range 15. IQR 4.");
  await visit(11);
  await expect(svg.locator("[data-half=middle]")).toHaveCount(1);
  await tap("Next sample");
  await expect(svg.locator("[data-half=middle]")).toHaveCount(0);
  await visit(16);
  await expect(svg.locator("[data-square]")).toHaveCount(4);
  await expect(report).toContainText("Variance ≈ 5.");
  await visit(21);
  await touch(220);
  await expect(report).toContainText("Total 140. Minimum ≈ 42. Extra ≈ 98.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1CorrectionsDeck,"Question 1 of 12",[
  [1,[12,1,4,2],/Sum 24. Square-sum 200. Mean 6/],
  [6,[7,2,1,2],/Count 4. Sum 20. Variance ≈ 6/],
  [11,[-6,2,14,2],/Target sum 14. Actual sum 14. Exact match/],
  [16,[2,1,3,2],/Sum 10. Square-sum 68. Both conditions met/],
  [21,[3,3,12,2],/Minimum 8. Variance 12. Within limit/]
]);

test("9709 S1 2.5 touch repairs an entry, reverses a deletion and tests two constraints",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1CorrectionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1CorrectionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-corrections-report]");
  await visit(1);
  await touch(50);
  await expect(svg.locator("[data-entry]")).toHaveCount(8);
  await expect(report).toContainText("Sum 12. Square-sum 56.");
  await visit(6);
  await tap("Remove value");
  await expect(svg.locator("[data-dot]")).toHaveCount(9);
  await expect(report).toContainText("Count 4. Sum 20.");
  await visit(11);
  await touch(50);
  await expect(report).toContainText("Short by 18.");
  await visit(16);
  await touch(220);
  await expect(report).toContainText("Both conditions met.");
  await tap("Change gap");
  await expect(report).toContainText("Try a different gap.");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("Above limit.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1CombiningDeck,"Question 1 of 12",[
  [1,[4,1,4,2],/Count 8. Total 64. Mean ≈ 8/],
  [6,[10,2,5,2],/Target 11. Difference in totals 0. On target/],
  [11,[2,1,1,2],/Sum 88. Square-sum 956/],
  [16,[8,2,2,2],/Within ≈ 4. Between ≈ 16. Variance ≈ 20/],
  [21,[15,1,1,2],/Restored sum 72. Combined mean ≈ 8\.8/]
]);

test("9709 S1 2.4 touch balances means, separates spread and changes the coding origin",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1CombiningDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1CombiningDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-combining-report]");
  await visit(1);
  await touch(50);
  await expect(svg.locator("[data-unit]")).toHaveCount(5);
  await expect(report).toContainText("Mean ≈ 5.6");
  await visit(6);
  await expect(svg.locator("[data-size]")).toHaveCount(12);
  await expect(report).toContainText("On target");
  await tap("Next target");
  await expect(report).toContainText("Below target");
  await visit(11);
  await touch(50);
  await expect(report).toContainText("Square-sum 932");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("Between ≈ 0");
  await visit(21);
  await tap("Show squares");
  await touch(390);
  await expect(report).toContainText("Coded sum for B −36. Restored sum 72");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1FrequencyDeck,"Question 1 of 11",[
  [1,[5,1,3,2],/Count 12. Sum 46/],
  [6,[4,1,2,2],/Ranks 6 and 7. Median 4/],
  [11,[5,1,0,2],/Mean estimate ≈ 9\.1. Actual ≈ 9\.1/],
  [16,[7,1,4,2],/Count 14. Sum 56. Exact match/],
  [21,[11,2,2,2],/Halfway level 13. Previous count 2. Median ≈ 12/]
]);

test("9709 S1 2.3 touch changes counts, reveals middle positions and tests an interpolation",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1FrequencyDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1FrequencyDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-frequency-report]");
  await visit(1);
  await touch(50);
  await expect(svg.locator("[data-copy]")).toHaveCount(7);
  await visit(6);
  await expect(svg.locator("[data-rank]")).toHaveCount(12);
  await touch(390);
  await expect(report).toContainText("Median 5.");
  await visit(11);
  await tap("Use SD");
  await expect(report).toContainText("SD estimate");
  await visit(16);
  await tap("Next target");
  await expect(report).toContainText("Below target");
  await visit(21);
  await expect(svg.locator("[data-cut]")).toHaveCount(1);
  await expect(report).toContainText("Median ≈ 8.5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1CodingDeck,"Question 1 of 12",[
  [1,[15,2,0,2],/Total 80. Mean 16. SD ≈ 2/],
  [6,[3,3,15,2],/Mean 18.*Variance 18/],
  [11,[3,2,18,2],/Mean 15. SD ≈ 6/],
  [16,[5,2,3,2],/Difference 15. Count 5/],
  [21,[3,2,3,2],/Pair 3, 9. Squares 90. Both totals match/]
]);

test("9709 S1 2.2 touch changes origins and checks the order of a recovered pair",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1CodingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1CodingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-code-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("Total 130. Mean 26.");
  await visit(6);
  await expect(svg.locator("[data-decoded]")).toHaveCount(5);
  await tap("Change origin");
  await expect(report).toContainText("Mean 16.");
  await visit(11);
  await touch(390);
  await expect(report).toContainText("Mean 13. SD ≈ 10.");
  await visit(16);
  await tap("Change gap");
  await expect(report).toContainText("Difference 20. Count 5.");
  await visit(21);
  await touch(288);
  await expect(report).toContainText("Reverse the pair.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1CentresDeck,"Question 1 of 11",[
  [1,[6,1,0,2],/Below 8. Above 8. Balanced/],
  [6,[7,2,6,2],/Ranks 3 and 4. Median = 6/],
  [11,[8,2,1,2],/Peak frequency 1. Modes · none/],
  [16,[6,2,10,2],/Densities 3, 3, 1\.2. Tied · A, B/],
  [21,[42,1,5,2],/Total 60. Mean ≈ 12. Median = 5/]
]);

test("9709 S1 2.1 touch balances distances and separates modes from frequencies",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1CentresDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1CentresDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-centre-report]");
  await visit(1);
  await tap("Shift group");
  await touch(198.75);
  await expect(report).toContainText("Balanced.");
  await visit(6);
  await tap("Change size");
  await expect(svg.locator("[data-central]")).toHaveCount(2);
  await visit(11);
  await expect(report).toContainText("Modes · 2, 4.");
  await tap("Change copies");
  await expect(report).toContainText("Modes · 4.");
  await visit(16);
  await touch(50);
  await expect(report).toContainText("Modal class B.");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("Mean ≈ 13.2. Median = 5.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1BoxPlotsDeck,"Question 1 of 11",[
  [1,[2,2,0,2],/Lower quartile = 12\.5 s. IQR = 9\.5/],
  [6,[10,3,0,2],/Fences 10 and 26 s. On a fence/],
  [11,[32,2,1,2],/Whisker ends 5 and 19 s. Outliers 32/],
  [16,[2,1,0,2],/A 18, B 18. B minus A = 0/],
  [21,[6,1,0,2],/A ≈ 16\.286, B ≈ 17. Same five numbers/]
]);

test("9709 S1 1.5 touch switches whiskers, crosses a fence and changes a hidden observation",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1BoxPlotsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1BoxPlotsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-box-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("Maximum = 30 s.");
  await visit(6);
  await expect(report).toContainText("On a fence.");
  await touch(390);
  await expect(report).toContainText("Outlier.");
  await visit(11);
  await expect(svg.locator("[data-outlier]")).toHaveCount(0);
  await tap("Modified whiskers");
  await expect(svg.locator("[data-outlier]")).toHaveCount(1);
  await expect(report).toContainText("Whisker ends 5 and 19 s.");
  await visit(16);
  await tap("Next measure");
  await expect(report).toContainText("IQR in seconds.");
  await visit(21);
  const boxes=svg.locator("[data-box]");
  await expect(boxes).toHaveCount(2);
  const before=await boxes.last().getAttribute("width");
  await touch(390);
  await expect(report).toContainText("B ≈ 17.");
  expect(await boxes.last().getAttribute("width")).toEqual(before);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1CumulativeDeck,"Question 1 of 12",[
  [1,[2,1,0,2],/Total so far 8. Last increase 0/],
  [6,[18,1,1,2],/At least 18 s. Estimated count 18 of 80/],
  [11,[4,1,1,2],/level 64 of 80. Estimated cut ≈ 18\.667/],
  [16,[7,2,13,2],/Model count 18. Share ≈ 30%/],
  [21,[2,1,8,2],/6\.25, 10, 17\.333. IQR ≈ 11\.083/]
]);

test("9709 S1 1.4 touch draws running totals and reverses a percentile",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1CumulativeDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1CumulativeDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-cf-report]");
  await visit(1);
  await expect(svg.locator("[data-boundary]")).toHaveCount(1);
  await touch(390);
  await expect(svg.locator("[data-boundary]")).toHaveCount(5);
  await expect(lab.locator("tbody tr").last()).toContainText("80");
  await visit(6);
  await tap("Read at least");
  await expect(report).toContainText("Estimated count 60 of 80.");
  await visit(11);
  await tap("Upper tail");
  await expect(report).toContainText("Cumulative level 28 of 80.");
  await visit(17);
  await touch(50);
  await expect(report).toContainText("Model count 48.");
  await visit(22);
  await expect(svg.locator("[data-reading]")).toHaveCount(3);
  await tap("Transfer one");
  await expect(report).toContainText("6.88,");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1HistogramsDeck,"Question 1 of 12",[
  [1,[9,3,4,2],/9\.75 ≤ x < 11\.75.*Outside/],
  [6,[10,2,12,2],/Width 10 s.*Density ≈ 2 per second/],
  [11,[4,3,5,2],/Density 12 per second. Frequency 120/],
  [16,[13,2,1,2],/Estimated count 31 of 66/],
  [21,[5,1,0,2],/Midpoints ≈ 9\.071. Actual ≈ 9\.071/]
]);

test("9709 S1 1.3 touch changes the density scale and preserves the area of a moving bar",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1HistogramsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1HistogramsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-hist-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("Outside.");
  await visit(6);
  const bar=svg.locator("[data-bar]").nth(1);
  const area=()=>bar.evaluate(el=>Number(el.getAttribute("width"))*Number(el.getAttribute("height")));
  const before=await area();
  await touch(390);
  await expect(report).toContainText("Frequency 18.");
  expect(await area()).toBeCloseTo(before,5);
  await visit(11);
  await tap("Change scale");
  await expect(report).toContainText("Frequency 24.");
  await visit(17);
  await tap("Swap sides");
  await expect(report).toContainText("Estimated count 32 of 56.");
  await visit(21);
  await touch(50);
  await expect(report).not.toContainText("Actual ≈ 9.071");
  await tap("Use SD");
  await expect(report).toContainText("SD in seconds.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1PairedStemsDeck,"Question 1 of 12",[
  [1,[5,1,1,2],/B gives 24 s/],
  [6,[4,3,0,2],/A has 4 leaves. B has 8 leaves/],
  [11,[-3,2,0,2],/Median A 24 s, B 20 s.*B IQR 14\.5 s/],
  [17,[8,2,0,2],/Trial 28.*Out of order/],
  [23,[6,1,4,2],/Size 10. Sum 189.*SD ≈ 4\.3 s/]
]);

test("9709 S1 1.2 touch reads both sides and checks the order of a proposed digit",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1PairedStemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1PairedStemsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-pair-report]");
  await visit(1);
  await tap("Switch sides");
  await expect(report).toContainText("B gives 18 s.");
  await expect(svg.locator("[data-mark]")).toHaveCount(1);
  await visit(6);
  await touch(50);
  await expect(svg.locator('[data-side="A"]')).toHaveCount(1);
  await expect(svg.locator('[data-side="B"]')).toHaveCount(8);
  await visit(11);
  await touch(390);
  await tap("Use range");
  await expect(report).toContainText("B 29.5 s. A range 23 s, B range 18 s.");
  await visit(17);
  await tap("Change target");
  await expect(report).toContainText("Total too low");
  await visit(23);
  await touch(390);
  await expect(svg.locator("[data-mean]")).toHaveCount(3);
  await expect(report).toContainText("Size 12.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1StemReadingDeck,"Question 1 of 12",[
  [1,[6,3,1,2],/Continuous.*14\.15 ≤ time < 14\.25/],
  [6,[8,1,1,2],/Rank 8 gives 4 s. Range = 3\.7 s/],
  [11,[10,1,0,2],/Inserted 22 s. 10 leaves. 1 empty/],
  [16,[3,2,8,2],/Ranks 6 and 7.*Q₃ = 26/],
  [23,[16,1,7,2],/Median = 18.*IQR = 26. Range = 28/]
]);

test("9709 S1 1.1 touch restores leaves, decimal keys and moving quartile ranks",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1StemReadingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1StemReadingDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stem-report]");
  await visit(1);
  await tap("Next variable");
  await expect(svg.locator("[data-object]")).toHaveCount(1);
  await tap("Next variable");
  await tap("Change precision");
  await expect(report).toContainText("10.65 ≤ time < 10.75");
  await visit(6);
  await tap("Switch key");
  await expect(report).toContainText("Rank 10 gives 47 s.");
  await visit(11);
  await tap("Split rows");
  await touch(390);
  await expect(svg.locator("[data-leaf]")).toHaveCount(10);
  await expect(svg.locator("[data-selected]")).toHaveCount(1);
  await visit(16);
  await tap("Change size");
  await expect(svg.locator("[data-rank]")).toHaveCount(2);
  await visit(23);
  await touch(50);
  await expect(report).toContainText("Range = 25.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1AccumulationDeck,"Question 1 of 12",[
  [1,[4,4,4,2],/Height 10.*Slope 11/],
  [6,[0,5,1,2],/B = 5.*Height 5. Slope 0/],
  [11,[2,2,5,2],/A = −2.*B = 1.*Slope 2/],
  [16,[3,4,12,2],/Trial integral 12. Every k works/],
  [21,[10,1,10,2],/Net 5. Amount 15. Gain 9. Loss 4/]
]);

test("9709 P1 8.5 touch changes one condition and tests a cancelling integral",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1AccumulationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1AccumulationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-accumulation-report]");
  await visit(1);
  await expect(svg.locator("[data-stage]")).toHaveCount(3);
  await tap("Change slope");
  await expect(report).toContainText("Height −3. Slope 3.");
  await visit(6);
  await tap("Change height");
  await expect(report).toContainText("Height 5. Slope 0.");
  await visit(11);
  await expect(svg.locator("[data-anchor]")).toHaveCount(2);
  await touch(220);
  await expect(report).toContainText("Height 1. Slope −2.");
  await visit(19);
  await tap("Change target");
  await expect(report).toContainText("Trial integral 12. No solution.");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("Net 0. Amount 10. Gain 9. Loss 9.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1RevolutionDeck,"Question 1 of 14",[
  [1,[6,2,1,0,2],/Outer 1.5.*Area\/π 2.25.*Volume\/π 9/],
  [6,[3,4,3,1,2],/Outer 1.5. Inner 0.*Volume\/π 3.33333/],
  [11,[3,1,2,2,2],/Outer 1.*Volume\/π 8/],
  [16,[8,1,5,0,2],/Outer 3. Inner 2.*Volume\/π 12/],
  [21,[8,1,0,0,2],/Volume\/π 8/]
]);

test("9709 P1 8.4 touch turns the solid, reveals a bore and moves the end plane",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1RevolutionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1RevolutionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-volume-report]");
  await visit(1);
  const orbit=svg.locator("[data-orbit]");
  const path=()=>svg.locator("[data-cut]").getAttribute("d");
  const start=await path();
  await tap("Turn right");
  await expect(orbit).toHaveAttribute("data-orbit","1");
  expect(await path()).not.toEqual(start);
  await tap("Turn left");
  await expect(svg.locator("[data-cut]")).toHaveAttribute("d",start!);
  await visit(6);
  await tap("Profile");
  await expect(svg.locator("[data-region]")).toHaveCount(1);
  await tap("Section");
  await expect(svg.locator("[data-inner]")).toHaveCount(0);
  await visit(11);
  const prior=await path();
  await tap("Turn right");
  await expect(orbit).toHaveAttribute("data-orbit","1");
  expect(await path()).not.toEqual(prior);
  await visit(16);
  await expect(svg.locator("[data-bore]")).toHaveCount(4);
  await tap("Section");
  await expect(svg.locator("[data-inner]")).toHaveCount(1);
  await expect(report).toContainText("Area/π 5. Volume/π 12.");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("Volume/π 18.");
  await touch(50);
  await expect(report).toContainText("Volume/π 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1IntegralAreasDeck,"Question 1 of 19",[
  [1,[4,1,1,2],/Lower 1.75. Upper 3.75/],
  [6,[12,4,1,2],/Signed 0. Area 5/],
  [11,[6,3,-3,2],/Area 21.33333.*second 8/],
  [16,[6,4,1,2],/Signed −1.33333. Area 4/],
  [21,[6,2,0,2],/Area 3.66667. Width 3/]
]);

test("9709 P1 8.3 touch refines rectangles, splits negative pieces and follows horizontal widths",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1IntegralAreasDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1IntegralAreasDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-area-report]");
  await visit(1);
  await touch(390);
  await expect(svg.locator("[data-strip]")).toHaveCount(16);
  await tap("Change sum");
  await expect(svg).toContainText("Upper sum");
  await visit(6);
  await tap("Show pieces");
  await expect(lab.locator("[data-split]")).toContainText("−0.5, 4.5");
  await touch(220);
  await expect(report).toContainText("Signed 0. Area 1.");
  await visit(11);
  await tap("Shift both");
  await expect(report).toContainText("Area 4.5. First minus second 2.25.");
  await visit(16);
  await expect(svg.locator("[data-piece]")).toHaveCount(2);
  await tap("Show pieces");
  await expect(lab.locator("[data-split]")).toContainText("4, −4");
  await visit(21);
  await touch(390);
  await expect(report).toContainText("Area 1.33333. Width 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1CurveRecoveryDeck,"Question 1 of 16",[
  [1,[3,1,7,2],/Trial height 7.*Exact fit/],
  [6,[-2,2,3,2],/Other branch.*separate constant/],
  [11,[4,2,5,2],/Height 2.*Change −3/],
  [16,[4,3,2,2],/Contact \(2, 2\).*Vertical normal/],
  [21,[-2,3,-2,2],/a = −14.*C = 17.*Height 30/]
]);

test("9709 P1 8.2 touch fits a point, respects disconnected branches and recovers a normal",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1CurveRecoveryDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1CurveRecoveryDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-recovery-report]");
  await visit(1);
  await tap("Fit point");
  await expect(report).toContainText("Exact fit.");
  await tap("Change height");
  await expect(report).toContainText("Lower C by 11.");
  await visit(6);
  await touch(50);
  await expect(report).toContainText("Excluded input.");
  await expect(svg.locator("[data-height]")).toHaveCount(0);
  await tap("Next case");
  await expect(report).toContainText("Other branch.");
  await visit(11);
  await tap("Change height");
  await expect(report).toContainText("Height 17. Slope 9. Change 14.");
  await visit(18);
  await tap("Change intercept");
  await expect(report).toContainText("C = −1. Vertical normal.");
  await visit(21);
  await tap("Change slope");
  await expect(report).toContainText("a = 3. C = 0. Height 4.");
  await expect(svg.locator("[data-gradient]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1PowerIntegralsDeck,"Question 1 of 23",[
  [1,[4,1,3,2],/Height 7.*Slope 4/],
  [6,[5,4,0,2],/New power 0.5.*Coefficient 10/],
  [11,[8,3,6,2],/New power −2.*Coefficient 2/],
  [16,[2,1,6,2],/From 3 to 1.*Difference −8/],
  [21,[2,4,4,2],/Partial 3.75.*Limit 4/]
]);

test("9709 P1 8.1 touch varies the constant, checks the inverse rule and moves a cutoff",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1PowerIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1PowerIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-integral-report]");
  await visit(1);
  await touch(220);
  await tap("Change constant");
  await expect(report).toContainText("Height 2. Slope −3.");
  await expect(svg.locator("[data-tangent]")).toHaveCount(1);
  await visit(6);
  await tap("Differentiate");
  await expect(svg).toContainText("Recovered factor 9");
  await visit(11);
  await tap("Next case");
  await expect(report).toContainText("New power 3. Coefficient 1.33333.");
  await visit(16);
  await tap("Move lower limit");
  await expect(report).toContainText("From −0.5 to 2. Difference 1.25.");
  await visit(21);
  await expect(svg.locator("[data-partial]")).toHaveCount(2);
  await touch(390);
  await expect(report).toContainText("Cutoff 1/65536. Partial 1.99219. Limit 2.");
  await tap("Next case");
  await expect(svg.locator("[data-limit]")).toHaveCount(0);
  await expect(report).toContainText("No finite limit.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1OptimisationDeck,"Question 1 of 14",[
  [1,[6,2,4,2],/Length 24 m.*Area 192 m²/],
  [6,[5,1,2,2],/Upper bound 70. No maximum/],
  [11,[4,6,2,2],/Cost 26.*minimum 24 at width 6/],
  [16,[0,2,-2,2],/Value 7.*max \(0, 7\)/],
  [21,[-4,2,-4,2],/p = −12, q = 12.*Value 28/]
]);

test("9709 P1 7.5 touch tests partitions, excluded peaks and reflected turning points",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1OptimisationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1OptimisationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-optimisation-report]");
  await visit(1);
  await expect(svg.locator("[data-depth]")).toHaveCount(3);
  await touch(220);
  await expect(report).toContainText("Area 108 m²");
  await tap("Next case");
  await expect(svg.locator("[data-depth]")).toHaveCount(4);
  await visit(6);
  await tap("Change ends");
  await tap("Change ends");
  await expect(svg.locator("[data-included=false]")).toHaveCount(1);
  await expect(report).toContainText("Upper bound 70. No maximum.");
  await visit(11);
  await expect(svg.locator("[data-cost]")).toHaveCount(2);
  await tap("Change price");
  await expect(report).toContainText("Cost 28.");
  await visit(17);
  await expect(report).toContainText("max (0, 7)");
  await tap("Reflect");
  await expect(report).toContainText("min (0, −1)");
  await visit(24);
  await tap("Change height");
  await expect(svg.locator("[data-turn=neither]")).toHaveCount(1);
  await expect(report).toContainText("q = 3. Value 3. Slope 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1TimeRatesDeck,"Question 1 of 18",[
  [1,[4,1,5,2],/Net area rate −3.*Length rate −1/],
  [6,[8,2,-3,2],/Input rate −1.5.*Area rate −6π/],
  [11,[1,3,0,2],/Input rate is not determined/],
  [16,[8,2,3,2],/Vertical −2.*Speed 2.5/],
  [21,[2,1,12,2],/Estimate 0.*True change 0.04/]
]);

test("9709 P1 7.4 touch reverses a rate, probes a flat tangent and compares finite changes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1TimeRatesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1TimeRatesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-time-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("Length rate 0.25 cm/s");
  await tap("Change loss");
  await expect(report).toContainText("Length rate 0 cm/s");
  await visit(6);
  await tap("Reverse");
  await expect(report).toContainText("Area rate −15π");
  await expect(svg.locator("[data-future] circle")).toHaveAttribute("r","46.25");
  await visit(14);
  await expect(report).toContainText("not determined");
  await tap("Change output");
  await expect(report).toContainText("No finite input rate works");
  await visit(16);
  await tap("Reverse");
  await expect(report).toContainText("Vertical 1.5 m/s. Speed 2.5 m/s");
  await expect(svg.locator("[data-velocity] path")).toHaveCount(1);
  await visit(21);
  await tap("Reverse");
  await expect(report).toContainText("Estimate −0.4. True change −0.3975.");
  await tap("Change step");
  await expect(report).toContainText("True minus estimate 0.0004.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1StationaryDeck,"Question 1 of 18",[
  [1,[-4,1,1,2],/Slope 9.*Positive/],
  [6,[-2,1,1,2],/Height 4.*Stationary inputs −1, 1/],
  [11,[2,4,2,2],/Second 0.*Neither/],
  [16,[4,1,1,2],/Height 4.*Stationary inputs 2/],
  [21,[2,9,2,2],/Range \[3, 12\)/]
]);

test("9709 P1 7.3 touch checks derivative signs, flat points, excluded inputs and attainable heights",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1StationaryDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1StationaryDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-stationary-report]");
  await visit(1);
  await expect(svg.locator("[data-sign]")).toHaveCount(3);
  await touch(220);
  await expect(report).toContainText("Slope −3. Negative.");
  await tap("Show curve");
  await expect(svg.locator("[data-root]")).toHaveCount(2);
  await visit(6);
  await tap("Raise curve");
  await expect(report).toContainText("Height 4. Slope 0.");
  await visit(14);
  await tap("Shrink gap");
  await expect(report).toContainText("Signs + to +. Neither.");
  await visit(16);
  await expect(report).toContainText("Excluded input.");
  await tap("Change branch");
  await expect(svg.locator("[data-root]")).toHaveCount(1);
  await visit(21);
  await tap("Change ends");
  await tap("Change ends");
  await expect(svg.locator("[data-open=true]")).toHaveCount(1);
  await expect(report).toContainText("Range [3, 12).");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1TangentLinesDeck,"Question 1 of 16",[
  [1,[3,1,1,2],/Intercept −4.*Gap 1.*Parallel shift/],
  [6,[2,1,0,2],/Tangent 0.*Normal vertical/],
  [11,[9,2,2,2],/Match.*Inputs −2, 2/],
  [16,[0,1,-2,2],/Miss.*Inputs −1, 3/],
  [21,[2,1,3,2],/Height 7.*Gradient 6.*Match/]
]);

test("9709 P1 7.2 touch tests an offset, a right angle, distinct contacts and simultaneous conditions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1TangentLinesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1TangentLinesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-contact-report]");
  await visit(2);
  await expect(svg.locator("[data-gap]")).toHaveCount(1);
  await tap("Remove shift");
  await expect(report).toContainText("Gap 0. Contact.");
  await visit(9);
  await expect(svg.locator("[data-angle]")).toHaveCount(1);
  await tap("Next direction");
  await expect(report).toContainText("Wrong direction.");
  await visit(11);
  await touch(50);
  await expect(report).toContainText("No input.");
  await visit(17);
  await tap("Next height");
  await expect(report).toContainText("Inputs −0.73205081, 2.73205081.");
  await visit(21);
  await touch(305);
  await expect(report).toContainText("Match. One pair.");
  await tap("Next constant");
  await expect(report).toContainText("Miss. One pair.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1DerivativesDeck,"Question 1 of 33",[
  [1,[6,1,1,2],/Step −0.01.*Chord 4.99.*Limit 5/],
  [6,[2,1,1,2],/First 16.*Second 18.*Displayed slope 18/],
  [11,[-8,5,0,2],/Value 12.*Gradient −1/],
  [16,[1,1,1,2],/Gradient 96.*alone fails/],
  [21,[0,4,0,2],/Corner/]
]);

test("9709 P1 7.1 touch shrinks the chord, switches derivatives and restores the inner factor",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1DerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1DerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-derivative-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("Chord 5.01.");
  await tap("Switch side");
  await expect(report).toContainText("Chord 4.99.");
  await visit(6);
  await tap("Plot derivative");
  await expect(report).toContainText("Displayed slope 6.");
  await visit(11);
  await tap("Flip sign");
  await expect(report).toContainText("Gradient −1.5.");
  await visit(16);
  await expect(report).toContainText("alone fails here.");
  await tap("Restore factor");
  await expect(report).toContainText("Gradient 96.");
  await expect(report).not.toContainText("alone fails");
  await visit(24);
  await expect(report).toContainText("Corner.");
  await tap("Lift inside");
  await expect(report).toContainText("Gradient 0. Finite slope.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1BinomialApproximationsDeck,"Question 1 of 13",[
  [1,[3,1,2,2],/Base 1.06.*Estimate 1.336/],
  [6,[3,6,-10,2],/Estimate 0.656.*Remainder 0.0001/],
  [11,[10,6,2,2],/Remainder 0.0041.*Bound 0.0041/],
  [16,[-5,6,2,2],/Rounded 0.82 and 0.81.*Differ/],
  [21,[2,1,1,2],/Quadratic 6.*Allowed.*Range \(-2, 6\]/]
]);

test("9709 P1 6.10 touch moves a finite cut, checks rounding and compares the linked ranges",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1BinomialApproximationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1BinomialApproximationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-approximation-report]");
  await visit(1);
  await touch(271);
  await expect(report).toContainText("Base 1.06.");
  await visit(6);
  await expect(svg.locator("[data-kept=true]")).toHaveCount(2);
  await tap("Reverse input");
  await expect(report).toContainText("Estimate 0.66.");
  await visit(11);
  await expect(svg.locator("[data-side]")).toHaveAttribute("data-side","-1");
  await tap("Keep next term");
  await expect(report).toContainText("Remainder 0.0001.");
  await visit(16);
  await expect(report).toContainText("Differ.");
  await tap("More precision");
  await expect(report).toContainText("Rounded 0.815 and 0.815. Agree.");
  await visit(23);
  await expect(svg.locator("[data-open=true]")).toHaveCount(2);
  await expect(report).toContainText("Excluded.");
  await tap("Multiply squares");
  await expect(report).toContainText("Range (-2, 6].");
  await touch(239);
  await expect(report).toContainText("Quadratic 6. Allowed.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1BinomialParametersDeck,"Question 1 of 13",[
  [1,[3,1,1,2],/Coefficient 96.*Target 96.*Match/],
  [6,[-2,1,1,2],/Coefficient 60.*Excluded by condition.*Grid matches 1/],
  [11,[0,1,1,2],/Excluded by condition.*Grid matches 1/],
  [16,[6,2,1,2],/Coefficient 60.*Linear -12.*Match/],
  [21,[-2,1,-3,2],/Linear 96.*Quadratic 216.*Grid matches 2/]
]);

test("9709 P1 6.9 touch tests sign restrictions, the zero branch and the two paired conditions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1BinomialParametersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1BinomialParametersDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-parameter-report]");
  await visit(1);
  await touch(93);
  await expect(report).toContainText("Coefficient -96. Target -96.");
  await tap("Flip target");
  await expect(report).toContainText("No match.");
  await visit(6);
  await expect(svg.locator("[data-match]")).toHaveCount(2);
  await tap("Next rule");
  await expect(svg.locator("[data-match]")).toHaveCount(1);
  await tap("Next rule");
  await expect(report).toContainText("Excluded by condition.");
  await visit(11);
  await tap("Rule out zero");
  await expect(report).toContainText("Excluded by condition.");
  await visit(18);
  await tap("Flip inner sign");
  await expect(report).toContainText("Linear 15. Match.");
  await visit(21);
  await expect(svg.locator("[data-pair=true]")).toHaveCount(2);
  await tap("Flip a");
  await expect(report).toContainText("Linear -96.");
  await tap("Flip b");
  await expect(report).toContainText("Linear 96. Quadratic 216. Match.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1BinomialProductsDeck,"Question 1 of 15",[
  [1,[3,1,1,2],/Pairs 2.*Coefficient 50/],
  [6,[3,1,2,2],/Included 16.*Omitted 1.*Coefficient 17/],
  [11,[4,1,1,2],/Pairs 2.*Coefficient 25/],
  [16,[2,1,1,2],/Left 15.*Right 15.*Difference 0/],
  [21,[3,1,4,2],/Included 55.*Omitted 0.*Required right power 4/]
]);

test("9709 P1 6.8 touch tests product pairs, cancellations, parity and expansion depth",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1BinomialProductsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1BinomialProductsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-products-report]");
  await visit(1);
  await tap("Flip sign");
  await expect(report).toContainText("Coefficient 50.");
  await touch(390);
  await expect(report).toContainText("No matching pair.");
  await visit(8);
  await expect(svg.locator("[data-skipped]")).toHaveCount(1);
  await tap("Raise limit");
  await expect(report).toContainText("Included 61. Omitted 0.");
  await expect(svg.locator("[data-skipped]")).toHaveCount(0);
  await visit(12);
  await expect(report).toContainText("Exact cancellation.");
  await tap("Flip sign");
  await expect(report).toContainText("Coefficient 20.");
  await visit(17);
  await tap("Add rows");
  await expect(report).toContainText("Sum 0.");
  await visit(21);
  await expect(report).toContainText("Included 40. Omitted 1.");
  await tap("Raise limit");
  await expect(report).toContainText("Included 55. Omitted 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1GeneralTermDeck,"Question 1 of 16",[
  [1,[2,1,1,2],/Term 2.*Exponent 5.*Coefficient -12/],
  [6,[9,3,0,2],/Fractional index.*3\/2.*No term/],
  [11,[6,1,1,2],/Index 3.*Exponent 0.*Coefficient 160/],
  [16,[-2,4,0,2],/Index 3.*Coefficient -40/],
  [21,[0,3,2,2],/Excluded input.*reciprocal/]
]);

test("9709 P1 6.7 touch reverses the bracket, tests an index and guards the original domain",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1GeneralTermDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1GeneralTermDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-power-report]");
  await visit(1);
  await touch(88);
  await tap("Swap entries");
  await expect(report).toContainText("Coefficient -12.");
  await touch(390);
  await expect(svg.locator("[data-position]")).toHaveCount(0);
  await expect(report).toContainText("No term.");
  await visit(8);
  await expect(report).toContainText("r = 3/2.");
  await tap("Swap entries");
  await expect(report).toContainText("r = 5/2.");
  await visit(11);
  await expect(svg.locator("[data-equal]")).toHaveCount(1);
  await tap("Change sign");
  await expect(report).toContainText("Coefficient 160.");
  await touch(50);
  await expect(svg.locator("[data-equal]")).toHaveCount(0);
  await visit(17);
  await tap("Change sign");
  await expect(report).toContainText("Coefficient -160.");
  await visit(23);
  await expect(report).toContainText("Excluded input.");
  await touch(390);
  await expect(report).toContainText("Value 15.");
  await tap("Next index");
  await expect(report).toContainText("Value -20/27.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1BinomialDeck,"Question 1 of 14",[
  [1,[2,6,1,2],/Ways 15.*Selection bbaaaa/],
  [6,[1,1,1,2],/Coefficient 32.*Term 32x/],
  [11,[3,1,1,2],/Term 32x⁶/],
  [16,[3,1,1,2],/Used 12.*Exact 16/],
  [21,[2,1,1,2],/bracket gives 1.*Row gives 65.*Difference 64/]
]);

test("9709 P1 6.6 touch changes selections, signed powers and the cut used in a substitution",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1BinomialDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1BinomialDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-binomial-report]");
  await visit(1);
  await expect(svg.locator("[data-letter=b]")).toHaveCount(2);
  await tap("Last selection");
  await expect(report).toContainText("Selection bbaaaa");
  await touch(390);
  await expect(svg.locator("[data-cell]")).toHaveCount(0);
  await expect(report).toContainText("No term.");
  await visit(6);
  await expect(report).toContainText("Coefficient -32");
  await tap("Reverse sign");
  await expect(report).toContainText("Coefficient 32");
  await visit(11);
  await tap("Show choices");
  await expect(report).toContainText("Term 24x⁴.");
  await visit(18);
  await expect(svg.locator("[data-included=false]")).toHaveCount(1);
  await tap("Use all terms");
  await expect(report).toContainText("Used 11. Exact 11.");
  await visit(26);
  await expect(report).toContainText("Difference 1/8.");
  await tap("Correct row");
  await expect(report).toContainText("Difference 0.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1SeriesModelsDeck,"Question 1 of 12",[
  [1,[3,1,0,2],/A · 120.*B · 125/],
  [6,[4,1,1,2],/97000.*98600.*range · 4/],
  [11,[3,1,1,2],/Growth periods 3, 2, 1.*Balance 364\.1/],
  [16,[2,1,1,2],/Travel 18.*Remaining 6/],
  [21,[2,1,1,2],/New terms 2, 4, 8.*ratio 2.*trials · 2/]
]);

test("9709 P1 6.5 touch compares leads, moves deposits, stops at a peak and restricts the original AP",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1SeriesModelsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1SeriesModelsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-series-models-report]");
  await visit(5);
  await touch(390);
  await expect(report).toContainText("outside stock model");
  await expect(svg.locator("[data-plan-a]")).toHaveCount(5);
  await visit(6);
  await expect(report).toContainText("First B lead in range · 3.");
  await tap("Show totals");
  await expect(report).toContainText("First B lead in range · 4.");
  await visit(11);
  await expect(svg.locator("[data-time]").first()).toHaveAttribute("data-time","1");
  await tap("Pay at start");
  await expect(svg.locator("[data-time]").first()).toHaveAttribute("data-time","0");
  await expect(report).toContainText("Balance 364.1.");
  await visit(16);
  await expect(svg.locator("[data-flight]")).toHaveCount(2);
  await tap("Stop at peak");
  await expect(svg.locator("[data-stop]")).toHaveAttribute("data-stop","peak");
  await expect(report).toContainText("Travel 18.");
  await visit(21);
  await expect(svg.locator("[data-valid=true]")).toHaveCount(2);
  await tap("Next restriction");
  await expect(report).toContainText("trials · 2.");
  await tap("Next restriction");
  await expect(report).toContainText("trials · -2.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1GpConditionsDeck,"Question 1 of 18",[
  [1,[-3,1,1,2],/Valid GP.*First product -6.*Second product 9/],
  [6,[4,1,1,2],/Valid GP.*Ratio 2.*trials · 4/],
  [11,[2,1,1,2],/Matching trials · π\/6, 5π\/6, 7π\/6, 11π\/6/],
  [16,[3,1,0,2],/Valid GP.*45°, 135°, 225°, 315°/],
  [21,[4,1,1,2],/Middle -4.*Sum at 4 is 5.*Limit 16\/3/]
]);

test("9709 P1 6.4 touch distinguishes a square match from a GP and compares the two limiting totals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1GpConditionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1GpConditionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-gp-conditions-report]");
  await visit(3);
  await expect(svg.locator("[data-product=false]")).toHaveCount(1);
  await tap("Next case");
  await touch(390);
  await expect(report).toContainText("Any real ratio");
  await visit(7);
  await expect(report).toContainText("Square test only");
  await expect(svg.locator("[data-accept=false]")).toHaveCount(1);
  await tap("Next case");
  await tap("Next filter");
  await tap("Next filter");
  await expect(report).toContainText("Matching trials · 2.");
  await visit(11);
  await tap("Radians");
  await expect(report).toContainText("π/6, 5π/6, 7π/6, 11π/6");
  await visit(16);
  await expect(report).toContainText("Original denominator is zero.");
  await expect(svg.locator("[data-hole]")).toHaveCount(2);
  await tap("Next case");
  await expect(svg.locator("[data-accept=true]")).toHaveCount(22);
  await tap("Require convergence");
  await expect(svg.locator("[data-accept=true]")).toHaveCount(10);
  await visit(21);
  await expect(report).toContainText("Limit 16.");
  await tap("Switch sign");
  await expect(report).toContainText("Limit 16/3.");
  await tap("Next case");
  await expect(svg.locator("[data-limit]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1ApConditionsDeck,"Question 1 of 11",[
  [1,[3,1,1,2],/Accepted AP.*Gaps 7, 7, 7/],
  [6,[0,1,1,2],/AP excluded by filter.*trials · 3/],
  [11,[2,1,1,2],/Matching samples · π\/6, 5π\/6/],
  [16,[8,1,0,2],/A gives 38 and B gives 38.*Equal/],
  [21,[9,1,0,2],/A gives 180 and B gives 180.*Equal/]
]);

test("9709 P1 6.3 touch checks the fourth gap, filters a quadratic root and links distinct indices",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1ApConditionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1ApConditionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-ap-conditions-report]");
  await visit(3);
  await expect(report).toContainText("Accepted AP.");
  await tap("Include fourth");
  await expect(report).toContainText("Unequal gaps. Gaps 4, 4, 5.");
  await expect(svg.locator("[data-value]")).toHaveCount(4);
  await visit(7);
  await expect(svg.locator("[data-allowed]")).toHaveCount(2);
  await tap("Next filter");
  await tap("Next filter");
  await expect(svg.locator("[data-filtered]")).toHaveCount(1);
  await expect(report).toContainText("AP excluded by filter");
  await visit(11);
  await tap("Radians");
  await expect(report).toContainText("π/6, 5π/6");
  await tap("Next case");
  await expect(svg.locator("[data-allowed]")).toHaveCount(24);
  await visit(16);
  await expect(svg.locator("[data-match]")).toHaveCount(1);
  await tap("Switch index");
  await expect(svg.locator("[data-match]")).toHaveCount(0);
  await visit(21);
  await expect(svg.locator("[data-match]")).toHaveCount(1);
  await tap("Switch length");
  await touch(390);
  await expect(report).toContainText("At n = 12, m = 13.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1GeometricDeck,"Question 1 of 13",[
  [1,[7,1,1,2],/Term 7 is 320.*sum 215/],
  [6,[6,1,1,2],/First -3.*Both observations fit/],
  [11,[8,1,1,2],/Extra term 768.*Sum 765/],
  [16,[4,1,-4,2],/sum is 0.*No finite limit/],
  [21,[3,1,1,2],/Signed remainder -1.*Absolute error 1/]
]);

test("9709 P1 6.2 touch tests both signs, cancels overlaps and distinguishes an error from a correction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1GeometricDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1GeometricDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-geometric-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("Term 10 is -2560.");
  await tap("Show totals");
  await expect(svg).toContainText("S(10) = -1705");
  await visit(6);
  await expect(svg.locator("[data-clue]")).toHaveCount(2);
  await tap("Switch sign");
  await expect(report).toContainText("First -3.");
  await tap("Next case");
  await expect(report).toContainText("Both observations fit.");
  await tap("Switch sign");
  await expect(report).toContainText("Second observation fails.");
  await visit(11);
  await tap("Cancel pairs");
  await expect(svg.locator("[data-cancelled]")).toHaveCount(7);
  await touch(50);
  await expect(svg.locator("[data-cancelled]")).toHaveCount(0);
  await visit(16);
  await expect(svg.locator("[data-limit]")).toHaveCount(1);
  await tap("Change ratio");
  await expect(report).toContainText("Converges to 36/5");
  await visit(21);
  await expect(svg).toContainText("Signed remainder = -1");
  await tap("Absolute error");
  await expect(svg).toContainText("Absolute error = 1");
  await touch(390);
  await expect(svg.locator("[data-gap]")).toHaveAttribute("data-gap","1/128");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1ArithmeticDeck,"Question 1 of 16",[
  [1,[14,1,0,2],/13 jumps.*Term 41/],
  [6,[3,1,0,2],/First 22.*Both points match/],
  [11,[12,1,1,2],/Pair total 58.*Sum 348/],
  [16,[7,1,2,2],/Difference 62.*Last term 34/],
  [21,[10,1,2,2],/valid indices are 10\..*Pass/]
]);

test("9709 P1 6.1 touch pivots an AP, reverses its bars, isolates a block and tests a strict inequality",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1ArithmeticDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1ArithmeticDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-arithmetic-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("Term 49.");
  await tap("Change difference");
  await expect(report).toContainText("Term 64.");
  await visit(6);
  await expect(svg.locator("[data-fixed]")).toHaveCount(2);
  await expect(report).toContainText("Miss by 4");
  await tap("Pivot line");
  await expect(report).toContainText("Both points match.");
  await visit(11);
  await expect(svg.locator("[data-twin]")).toHaveCount(0);
  await tap("Reverse copy");
  await expect(svg.locator("[data-twin]")).toHaveCount(12);
  await touch(50);
  await expect(svg.locator("[data-twin]")).toHaveCount(1);
  await expect(report).toContainText("Sum 7.");
  await visit(16);
  await expect(report).toContainText("Difference 34.");
  await tap("Change block");
  await expect(report).toContainText("Difference 62.");
  await visit(21);
  await expect(svg.locator("[data-hit]")).toHaveCount(6);
  await expect(report).toContainText("Fail.");
  await tap("Change comparison");
  await expect(svg.locator("[data-hit]")).toHaveCount(1);
  await expect(report).toContainText("Pass.");
  await tap("Change comparison");
  await expect(svg.locator("[data-hit]")).toHaveCount(7);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1TrigQuadraticsDeck,"Question 1 of 18",[
  [1,[-1,4,2,2],/Angles 4.*63\.43°/],
  [6,[3,0,1,2],/Angles 4.*π\/3, 2π\/3, 4π\/3, 5π\/3/],
  [11,[1,1,1,2],/Angles 3.*60°, 180°, 300°/],
  [16,[0,3,0,2],/Angles 5.*10°, 50°, 90°, 130°, 170°/],
  [21,[1,0,1,2],/Rejected · −0\.5.*30°, 150°/]
]);

test("9709 P1 5.5 touch distinguishes algebraic levels, valid angles and excluded candidates",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1TrigQuadraticsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1TrigQuadraticsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-trig-quadratics-report]");
  await visit(1);
  await expect(svg.locator("[data-reject]")).toHaveCount(1);
  await tap("Change function");
  await expect(svg.locator("[data-reject]")).toHaveCount(0);
  await expect(report).toContainText("Angles 4");
  await visit(6);
  await tap("Radians");
  await expect(report).toContainText("π/3, 2π/3, 4π/3, 5π/3");
  await visit(11);
  await tap("Show polynomial");
  await expect(svg.locator("[data-keep]")).toHaveCount(2);
  await visit(16);
  await expect(report).toContainText("15°, 75°, 135°");
  await tap("Change multiplier");
  await expect(svg.locator("[data-solution=true]")).toHaveCount(5);
  await visit(21);
  await expect(svg.locator("[data-solution=false]")).toHaveCount(2);
  await expect(report).toContainText("210°, 330°");
  await tap("Check sign");
  await expect(report).toContainText("30°, 150°");
  await expect(svg.locator("[data-solution=true]")).toHaveCount(2);
  await tap("Check denominator");
  await touch(220);
  await expect(report).toContainText("Angles 0");
  await expect(svg.locator("[data-solution=false]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1IntervalsDeck,"Question 1 of 16",[
  [1,[7,0,2,2],/4 solutions.*44\.43°/],
  [5,[0,0,3,2],/1 solution.*180°.*Dropped endpoints/],
  [9,[-2,1,1,2],/2 solutions.*−5π\/12.*7π\/12/],
  [13,[1,2,3,2],/4 solutions.*−5π\/6.*5π\/6/],
  [17,[2,1,1,2],/−330°, 210°\].*−15°, 45°, 165°/],
  [22,[1,0,1,2],/Full set is 0°, 60°, 180°, 300°/]
]);

test("9709 P1 5.4 touch toggles endpoints, reverses bounds and recovers missing solutions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1IntervalsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1IntervalsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-intervals-report]");
  await visit(1);
  await touch(390);
  await expect(report).toContainText("0 solutions");
  await visit(5);
  await expect(svg.locator("[data-root]")).toHaveCount(3);
  await tap("Change endpoints");
  await expect(svg.locator("[data-rejected]")).toHaveCount(1);
  await expect(svg.locator("[data-root]")).toHaveCount(2);
  await visit(9);
  await tap("Radians");
  await expect(report).toContainText("−2π/3");
  await expect(svg.locator("[data-asymptote]")).toHaveCount(2);
  await visit(13);
  await tap("Change multiplier");
  await expect(svg.locator("[data-x]")).toHaveCount(4);
  await expect(report).toContainText("10°, 50°, 130°, 170°");
  await visit(17);
  await expect(report).toContainText("(−330°, 210°]");
  await tap("Change multiplier");
  await expect(report).toContainText("(−150°, 120°]");
  await visit(22);
  await expect(svg.locator("[data-extra]")).toHaveCount(2);
  await tap("Second only");
  await expect(svg.locator("[data-extra]")).toHaveCount(0);
  await tap("Both factors");
  await expect(svg.locator("[data-extra]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1IdentitiesDeck,"Question 1 of 14",[
  [1,[3,4,0,2],/Horizontal square ≈ 8.*Total 16/],
  [6,[2,1,1,2],/Squared length ≈ 4/],
  [11,[3,3,0,2],/Original has no value.*1\.414/],
  [16,[2,0,1,2],/Denominator ≈ 0\.75.*Result ≈ −1\.333/],
  [21,[12,3,1,2],/Counterexample.*cosine needs a square/]
]);

test("9709 P1 5.3 touch rescales a radius, restores domain holes and finds a counterexample",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1IdentitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1IdentitiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-identities-report]");
  await visit(1);
  await tap("Unit radius");
  await expect(report).toContainText("Total 1.");
  await expect(svg.locator("[data-leg]")).toHaveCount(2);
  await visit(6);
  await expect(svg.locator("[data-meet]")).toHaveCount(0);
  await tap("Divide by sine");
  await expect(svg.locator("[data-meet]")).toHaveCount(1);
  await visit(11);
  await expect(svg.locator("[data-hole]")).toHaveCount(3);
  await tap("Simpler graph");
  await expect(svg.locator("[data-hole]")).toHaveCount(0);
  await tap("Next formula");
  await tap("Keep exclusions");
  await expect(svg.locator("[data-hole]")).toHaveCount(1);
  await expect(report).toContainText("Simpler formula ≈ 2");
  await visit(16);
  await tap("Subtract");
  await touch(135);
  await expect(report).toContainText("Excluded");
  await visit(21);
  await expect(report).toContainText("Match here");
  await touch(220);
  await expect(report).toContainText("Counterexample");
  await tap("Next claim");
  await expect(svg.locator("[data-fail]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1TrigGraphsDeck,"Question 1 of 22",[
  [1,[6,1,1,2],/Angle π\/2.*Cosine ≈ 0.*Sine ≈ 1/],
  [5,[-3,2,1,2],/Amplitude 3.*Range \[-1, 5\]/],
  [9,[3,0,1,2],/Period 4π\/3/],
  [13,[-6,3,0,2],/Shift 30° right.*Period 120°/],
  [17,[1,3,1,2],/At x = 15°, tangent is not defined/],
  [22,[4,2,3,2],/Period 8 h.*depth ≈ 9 m/]
]);

test("9709 P1 5.2 touch projects a rotation, changes period and probes both sides of a pole",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1TrigGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1TrigGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-trig-graphs-report]");
  await visit(1);
  await tap("Radians");
  await touch(135);
  await expect(report).toContainText("Angle π/2");
  await tap("Trace cosine");
  await expect(svg).toHaveAccessibleName(/cos = 0/);
  await visit(5);
  await touch(220);
  await expect(report).toContainText("No least positive period");
  await visit(9);
  await tap("Change function");
  await expect(report).toContainText("Period 45°");
  await expect(svg.locator("[data-pole]")).toHaveCount(8);
  await visit(13);
  await tap("Change multiplier");
  await expect(report).toContainText("Shift 60° left");
  await visit(17);
  await expect(svg.locator("[data-gap]")).toHaveCount(1);
  await expect(svg.locator("[data-curve]")).toHaveCount(5);
  await touch(220);
  await expect(report).toContainText("y ≈ 0");
  await visit(22);
  await touch(135);
  await expect(report).toContainText("At 6 h, depth ≈ 10 m");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1ExactRatiosDeck,"Question 1 of 18",[
  [1,[3,1,1,2],/Hypotenuse 3√2.*Tangent 1/],
  [6,[13,1,1,2],/Quadrant IV.*Sine −√3\/2/],
  [11,[0,-5,1,2],/OP = 5.*Tangent not defined/],
  [16,[-4,1,1,2],/Principal angle = 5π\/6 rad/],
  [21,[9,2,0,2],/Tangent is not defined here/]
]);

test("9709 P1 5.1 touch compares projections and returns to the principal branch",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1ExactRatiosDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1ExactRatiosDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-exact-ratios-report]");
  await visit(1);
  await expect(svg.locator("[data-whole]")).toHaveCount(1);
  await tap("Change angle");
  await expect(report).toContainText("Hypotenuse 4√2");
  await tap("Right triangle");
  await expect(svg.locator("[data-whole]")).toHaveCount(0);
  await visit(6);
  await expect(svg.locator("[data-mark]")).toHaveCount(16);
  await tap("Change turns");
  await expect(svg).toHaveAccessibleName(/510°/);
  await expect(report).toContainText("Cosine −√3/2");
  await visit(11);
  await tap("Unit circle");
  await expect(svg.locator("[data-unit]")).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("Tangent not defined");
  await visit(16);
  await tap("Radians");
  await expect(report).toContainText("-π/6 rad");
  await touch(390);
  await expect(report).toContainText("No real angle");
  await tap("Change function");
  await tap("Change function");
  await expect(report).toContainText("π/3 rad");
  await expect(svg.locator("[data-open=true]")).toHaveCount(2);
  await visit(21);
  await expect(report).toContainText("30°");
  await tap("Change function");
  await expect(report).toContainText("150°");
  await visit(24);
  await expect(svg.locator("[data-principal]")).toHaveCount(0);
  await touch(220);
  await expect(svg.locator("[data-principal]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1CompositesDeck,"Question 1 of 12",[
  [1,[13,5,1,2],/Straight 26 m.*Area ≈ 208\.5398/],
  [6,[24,8,4,2],/Straight 0 m.*Curved 40π/],
  [11,[12,5,1,2],/Union ≈ 134\.7149/],
  [16,[6,8,6,2],/Lens area ≈ 36\.8988/],
  [21,[2,5,4,2],/Tangents total 48 m.*π\/2 rad/]
]);

test("9709 P1 4.5 touch separates joins, closes a ring and switches between the lens and union",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1CompositesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1CompositesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-composites-report]");
  await visit(1);
  await tap("Split track");
  await expect(svg.locator("[data-seam]")).toHaveCount(2);
  await tap("Join pieces");
  await expect(svg.locator("[data-seam]")).toHaveCount(0);
  await visit(6);
  await expect(svg.locator("[data-end]")).toHaveCount(2);
  await touch(390);
  await expect(svg.locator("[data-end]")).toHaveCount(0);
  await expect(report).toContainText("Straight 0 m");
  await visit(11);
  await expect(svg.locator("[data-piece]")).toHaveCount(2);
  await tap("Show union");
  await expect(report).toContainText("Union");
  await touch(50);
  await expect(svg.locator("[data-coincident]")).toHaveCount(1);
  await touch(390);
  await expect(report).toContainText("Separate discs");
  await tap("Show lens");
  await expect(report).toContainText("Overlap ≈ 0 m²");
  await visit(16);
  await expect(report).toContainText("13 and 15 m");
  await tap("Move left centre");
  await expect(report).toContainText("13.4164 and 15 m");
  await visit(21);
  await tap("Add post");
  await expect(svg.locator("[data-tangent]")).toHaveCount(4);
  await expect(svg.locator("[data-contact]")).toHaveCount(4);
  await touch(220);
  await expect(report).toContainText("Tangents total 44 m");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1SegmentsDeck,"Question 1 of 15",[
  [1,[8,10,1,2],/AB ≈ 17\.3205 cm.*OM ≈ 5 cm/],
  [6,[20,9,1,2],/Impossible chord.*18 cm/],
  [11,[2,12,1,2],/Triangle ≈ 36 cm².*150°/],
  [16,[1,12,2,2],/Segment ≈ 0\.2146 cm²/],
  [21,[-6,5,1,2],/Area ≈ 67\.3574 cm².*30\.143 cm/]
]);

test("9709 P1 4.4 touch bisects a chord, switches arcs and traces both pieces",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1SegmentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1SegmentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-segments-report]");
  await visit(1);
  await tap("Show midpoint");
  await expect(svg.getByText("M",{exact:true})).toBeVisible();
  await expect(report).toContainText("Half chord 7 cm");
  await visit(6);
  await tap("Long arc");
  await expect(report).toContainText("49.9618 cm");
  await touch(390);
  await expect(svg.locator("[data-too-long]")).toHaveCount(1);
  await visit(11);
  await tap("Compare angles");
  await expect(svg.locator("[data-compare]")).toHaveCount(2);
  await expect(report).toContainText("Maximum area");
  await visit(16);
  await tap("Lift triangle");
  await expect(svg.locator("[data-remove]")).toHaveCount(1);
  await tap("Keep segment");
  await expect(svg.locator("[data-segment]")).toHaveCount(1);
  await visit(21);
  await tap("Trace boundary");
  await touch(50);
  await expect(svg).toHaveAccessibleName(/Major segment/);
  await touch(220);
  await expect(svg).toHaveAccessibleName(/Semicircle/);
  await touch(390);
  await expect(svg).toHaveAccessibleName(/Minor segment/);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1SectorAreaDeck,"Question 1 of 16",[
  [1,[7,12,1,2],/Disc fraction 7\/24.*Area 42π/],
  [6,[6,6,2,2],/Areas 27 cm² and 108 cm²/],
  [11,[15,8,2,2],/Sector 60 cm².*Angle 15\/8/],
  [16,[5,5,1,2],/Area 18\.75 cm².*Too large/],
  [21,[3,20,0,2],/Angle exceeds a full turn.*17 cm is valid/]
]);

test("9709 P1 4.3 touch doubles a fan, matches a target and tests both perimeter roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1SectorAreaDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1SectorAreaDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-sector-area-report]");
  await visit(1);
  await tap("Swap units");
  await expect(report).toContainText("Area 9π cm²");
  await visit(6);
  await tap("Change factor");
  await expect(report).toContainText("Area factor 4");
  await visit(15);
  await expect(svg.locator("[data-piece]")).toHaveCount(4);
  await tap("Double pieces");
  await expect(svg.locator("[data-piece]")).toHaveCount(8);
  await visit(16);
  await expect(report).toContainText("Exact fit");
  await tap("Hide target");
  await touch(50);
  await expect(report).toContainText("Too small");
  await visit(21);
  await expect(svg.locator("[data-sector]")).toHaveCount(2);
  await tap("Area graph");
  await expect(svg.locator("[data-partner]")).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("Maximum area");
  await touch(50);
  await expect(svg.locator("[data-excluded]")).toHaveCount(1);
  await expect(report).toContainText("Angle exceeds a full turn");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1ArcsDeck,"Question 1 of 17",[
  [1,[5,8,2,2],/Straight 5 cm, still curved 5 cm/],
  [5,[15,8,1,2],/Turn fraction 5\/8.*Arc 10π/],
  [10,[6,12,12,2],/Angles 2 rad and 1 rad/],
  [15,[7,12,2,2],/Whole perimeter 45 cm/],
  [20,[8,9,1,2],/Arc 12π.*18 \+ 12π/],
  [24,[16,9,0,2],/Distance 24π.*revolutions: 1/]
]);

test("9709 P1 4.2 touch straightens a tape, completes a boundary and rolls two full turns",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1ArcsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1ArcsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-arcs-report]");
  await visit(3);
  await tap("Pull tape");
  await tap("Pull tape");
  await expect(report).toContainText("Straight 10 cm, still curved 0 cm");
  await expect(svg.locator("[data-curved]")).toHaveCount(0);
  await visit(5);
  await tap("Swap units");
  await expect(report).toContainText("Arc 7π cm");
  await visit(10);
  await touch(50);
  await expect(report).toContainText("First angle larger");
  await expect(svg.locator("[data-arc]")).toHaveCount(2);
  await visit(15);
  await tap("Arc only");
  await expect(report).toContainText("Walked 15 cm");
  await tap("Add radius");
  await tap("Add radius");
  await expect(svg.locator("[data-side]")).toHaveCount(2);
  await visit(20);
  await tap("Minor arc");
  await expect(report).toContainText("Arc 5π cm");
  await visit(27);
  await touch(390);
  await expect(report).toContainText("Distance 28π cm");
  await expect(svg.locator("[data-revolution=true]")).toHaveCount(3);
  await touch(50);
  await expect(report).toContainText("Distance 0 cm");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1RadiansDeck,"Question 1 of 16",[
  [1,[7,3,3,2],/Angle 7\/3 rad.*3 cm left/],
  [6,[5,6,1,2],/Signed turns -5\/6.*-300°/],
  [11,[5,3,1,2],/Degrees 75°.*Radians 5π\/12/],
  [17,[12,1,1,2],/12° is about 0\.20944 rad/],
  [22,[-6,2,1,2],/Representative π rad.*= -2/]
]);

test("9709 P1 4.1 touch unrolls an arc, switches units and keeps signed boundary rays",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1RadiansDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1RadiansDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-radians-report]");
  await visit(1);
  await expect(report).toContainText("Angle 1 rad");
  await tap("Scale both");
  await expect(report).toContainText("Angle 1 rad");
  await touch(390);
  await expect(svg.locator("[data-straight]")).toHaveCount(3);
  await expect(svg.locator("[data-bent]")).toHaveCount(3);
  await visit(6);
  await tap("Reverse direction");
  await expect(report).toContainText("-45°");
  await visit(11);
  const before=await svg.locator("[data-ray]").getAttribute("cx");
  await tap("Swap units");
  await expect(svg.locator("[data-ray]")).toHaveAttribute("cx",before!);
  await visit(17);
  await tap("Swap settings");
  await expect(report).toContainText("0.01745 rad");
  await visit(26);
  await expect(svg.locator("[data-lap]")).toHaveCount(2);
  await touch(220);
  await expect(report).toContainText("Representative 0 rad");
  await visit(24);
  await expect(report).toContainText("Representative -π/3 rad");
  await tap("Change interval");
  await expect(report).toContainText("Representative 5π/3 rad");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1CrossingsDeck,"Question 1 of 16",[
  [1,[1,4,1,2],/Curve above.*Gap 0\.5.*No intersection/],
  [6,[3,3,1,2],/Minimum gap 0 at x = -1\/2.*Tangent/],
  [12,[-6,2,0,2],/Tangent.*Discriminant 0/],
  [18,[2,3,1,2],/Maximum gap 0 at x = 2/],
  [23,[2,4,0,2],/0 on the segment.*1 on the full line/]
]);

test("9709 P1 3.6 touch moves a gap, tilts a line and toggles an excluded endpoint",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1CrossingsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1CrossingsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-crossings-report]");
  await visit(1);
  await expect(report).toContainText("Gap -6");
  await tap("Difference graph");
  await expect(svg.locator("[data-difference=true]")).toHaveCount(1);
  await touch(356);
  await expect(report).toContainText("Equal heights");
  await visit(6);
  await expect(report).toContainText("Tangent");
  await touch(50);
  await expect(report).toContainText("No intersection");
  await touch(390);
  await expect(report).toContainText("Two intersections");
  await visit(12);
  await touch(220);
  await expect(report).toContainText("No intersection");
  await visit(18);
  await touch(262);
  await expect(report).toContainText("Tangent");
  await visit(23);
  await expect(svg.locator("[data-active=true]")).toHaveCount(1);
  await tap("Include end");
  await expect(svg.locator("[data-active=true]")).toHaveCount(2);
  await expect(report).toContainText("2 on the segment");
  await tap("Exclude end");
  await expect(report).toContainText("1 on the segment");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1ChordsDeck,"Question 1 of 17",[
  [1,[-6,2,0,2],/Tangent/],
  [5,[8,4,2,2],/No intersection/],
  [10,[-10,5,2,2],/Tangent.*Discriminant 0/],
  [15,[3,3,3,2],/Midpoint \(-1\/2, 9\/2\).*Chord length squared 34/],
  [20,[4,1,0,2],/Midpoint \(12\/5, 16\/5\)/],
  [24,[0,2,1,2],/Only the chosen endpoint/]
]);

test("9709 P1 3.5 touch follows a secant to contact and checks when a triangle disappears",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1ChordsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1ChordsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-chords-report]");
  const intersections=svg.locator("[data-intersection]");
  await visit(1);
  await expect(intersections).toHaveCount(2);
  await touch(390);
  await expect(intersections).toHaveCount(0);
  await visit(5);
  await tap("Change gradient");
  await expect(report).toContainText("Two intersections");
  await visit(12);
  await expect(intersections).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("Discriminant 400");
  await visit(15);
  await expect(svg.locator("[data-corner]")).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("Chord length squared 100");
  await expect(svg.locator("[data-corner]")).toHaveCount(0);
  await visit(20);
  await expect(report).toContainText("Contact (3, 4)");
  await tap("Next direction");
  await expect(report).toContainText("Contact (4, -3)");
  await visit(24);
  await expect(svg.locator("[data-triangle]")).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("No third point");
  await tap("Next diameter");
  await expect(report).toContainText("Tangent");
  await expect(svg.locator("[data-triangle]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1CirclesDeck,"Question 1 of 18",[
  [1,[-2,3,4,2],/Squared radius 16.*Horizontal range -6 to 2/],
  [5,[1,2,4,2],/Opposite point \(-5, 0\)/],
  [10,[-3,4,5,2],/Constant 0.*On the circle/],
  [15,[7,2,1,2],/No real points.*Minimum of left side: 2/],
  [20,[-2,1,1,2],/CA² = 34.*CB² = 18.*inside/],
  [24,[6,4,1,2],/Tangent: x\+4=0/]
]);

test("9709 P1 3.4 touch tests a diameter, a collapsing circle, a chord and two tangents",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1CirclesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1CirclesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-circles-report]");
  await visit(1);
  await touch(220);
  await expect(report).toContainText("Centre (0, -2)");
  await tap("Change radius");
  await expect(svg.locator("[data-circle]")).toHaveAttribute("data-circle","1");
  await visit(7);
  await expect(svg.locator("[data-point=opposite]")).toHaveCount(1);
  await touch(220);
  await expect(svg.locator("[data-point=opposite]")).toHaveCount(0);
  await expect(report).toContainText("Inside");
  await visit(12);
  await expect(report).toContainText("Constant 0");
  await tap("Change radius");
  await expect(report).toContainText("Outside");
  await visit(17);
  await expect(report).toContainText("One point");
  await expect(svg.locator("[data-circle]")).toHaveCount(0);
  await touch(50);
  await expect(svg.locator("[data-circle]")).toHaveAttribute("data-circle","15");
  await touch(390);
  await expect(report).toContainText("No real points");
  await visit(20);
  await touch(390);
  await expect(report).toContainText("Both points");
  await tap("Change offset");
  await expect(report).toContainText("B lies inside");
  await visit(24);
  await touch(50);
  await expect(svg.locator("[data-tangent]")).toHaveAttribute("data-tangent","x-3=0");
  await expect(svg.locator("[data-corner]")).toHaveCount(1);
  await touch(390);
  await expect(report).toContainText("Tangent: 4x-3y-14=0");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1DirectionsDeck,"Question 1 of 14",[
  [1,[1,3,3,2],/Coincident\. Gradients: 2\/3 and 2\/3/],
  [6,[0,4,1,2],/Horizontal turns to vertical/],
  [11,[1,2,2,0,2],/Coincident.*Through P: 2x\+y-4=0/],
  [17,[-3,3,1,2],/Coincident.*no finite gradient/],
  [22,[4,4,2,2],/Bisector: 2x\+y-5=0/]
]);

test("9709 P1 3.3 touch tests right angles, zero run and a missing bisector",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1DirectionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1DirectionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-directions-report]");
  await visit(1);
  await expect(report).toContainText("Parallel and distinct");
  await tap("Second slope");
  await expect(svg.locator("[data-corner]")).toHaveCount(1);
  await visit(6);
  await touch(220);
  await expect(report).toContainText("Horizontal turns to vertical");
  await tap("Reverse turn");
  await expect(svg.locator("[data-step]")).toHaveCount(2);
  await visit(11);
  await tap("Perpendicular");
  await expect(report).toContainText("Through P: 3x+2y=0");
  await tap("Same direction");
  await expect(report).toContainText("Parallel and distinct");
  await visit(17);
  await tap("Swap axis");
  await expect(report).toContainText("Parallel and distinct");
  await visit(22);
  await touch(50);
  await expect(report).toContainText("Bisector: y+1=0");
  await visit(29);
  for(let i=0;i<4;i++)await tap("Change B height");
  await expect(report).toContainText("no unique bisector");
  await expect(svg.locator("[data-direction]")).toHaveCount(0);
  await touch(390);
  await expect(report).toContainText("Bisector: x=0");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1DistancesDeck,"Question 1 of 16",[
  [1,[3,1,-3,2],/Squared length 52\. Gradient -2\/3/],
  [6,[4,1,-2,2],/Midpoint \(0\.5, -0\.5\)/],
  [9,[1,5,2,2],/B \(1, 0\)/],
  [12,[1,4,3,2],/1 possible point.*Exact match/],
  [17,[-2,2,4,2],/Equal distances/],
  [23,[4,3,2,2],/Centre \(2\.5, 1\.5\)\. Inside/]
]);

test("9709 P1 3.2 touch follows a midpoint, a tangent and the angle on a diameter",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1DistancesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1DistancesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-distances-report]");
  await visit(1);
  await expect(report).toContainText("Squared length 25");
  await touch(50);
  await expect(report).toContainText("Squared length 13");
  await visit(6);
  await touch(220);
  await expect(svg.locator("[data-midpoint]")).toHaveAttribute("data-midpoint","-1.5,-0.5");
  await visit(9);
  await tap("Change M height");
  await expect(report).toContainText("B (-5, 6)");
  await visit(12);
  await expect(svg.locator("[data-target]")).toHaveCount(2);
  await tap("Change B height");
  await tap("Change B height");
  await expect(svg.locator("[data-target]")).toHaveCount(1);
  await tap("Change radius");
  await expect(svg.locator("[data-target]")).toHaveCount(0);
  await visit(18);
  await expect(report).toContainText("Equal distances");
  await touch(390);
  await expect(report).toContainText("B is nearer");
  await visit(27);
  await expect(svg.locator("[data-right-angle]")).toHaveCount(1);
  await touch(390);
  await expect(svg.locator("[data-right-angle]")).toHaveCount(0);
  await expect(report).toContainText("P is an endpoint");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1StraightsDeck,"Question 1 of 16",[
  [1,[-2,1,4,2],/Gradient: Vertical\. Line: x\+2=0/],
  [6,[2,3,-1,2],/Gradient: 3\. Line: 3x-y-7=0/],
  [12,[2,4,3,2],/At x = 2 · Every y/],
  [17,[-6,3,-2,2],/x-intercept: 2\. y-intercept: -3/],
  [23,[2,2,-1,2],/Coincident/]
]);

test("9709 P1 3.1 touch tests zero run, rotates a line, swaps forms and separates coincident lines",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1StraightsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1StraightsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-straights-report]");
  await visit(1);
  await touch(135);
  await expect(report).toContainText("Gradient: Vertical");
  await visit(5);
  await expect(svg.locator("[data-equation]")).toHaveCount(0);
  await tap("Move B up");
  await expect(svg.locator("[data-equation]")).toHaveCount(1);
  await visit(6);
  await tap("Change slope");
  await expect(report).toContainText("Gradient: -1.");
  await visit(12);
  await tap("Change form");
  await expect(svg.locator("[data-equation]")).toHaveAttribute("data-equation","2,-3,6");
  await touch(390);
  await expect(report).toContainText("At x = 4 · y = 14/3");
  await visit(17);
  await touch(220);
  await expect(report).toContainText("x-intercept: 0. y-intercept: 0");
  await visit(26);
  await expect(report).toContainText("Coincident");
  await touch(390);
  await expect(report).toContainText("Parallel and distinct");
  await tap("Change slope");
  await expect(report).toContainText("Intersection: (-2, 4)");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1TransformationsDeck,"Question 1 of 18",[
  [1,[1,-3,2,2],/Vertex: \(-2, 0\)/],
  [7,[-1,1,1,2],/\(-1, 2\) → \(1, -2\)/],
  [11,[-2,1,0,2],/Open endpoint\. Domain: -1 ≤ x < 2/],
  [12,[2,4,3,2],/\(2, 1\) → \(6, 2\)/],
  [17,[-1,1,1,2],/\(-1, 2\) → \(2, 2\)/],
  [20,[-1,1,1,2],/\(-1, 2\) → \(0\.5, -3\)/],
  [23,[0,3,4,2],/\(0, 1\) → \(30, -1\).*Period 180°/]
]);

test("9709 P1 2.5 touch tracks signs, a hollow endpoint, transform order and one period",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1TransformationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1TransformationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-transformations-report]");
  await visit(1);
  await tap("Shift right");
  await expect(report).toContainText("Vertex: (2, 1)");
  await visit(7);
  await tap("Reflect in y-axis");
  await expect(report).toContainText("(-2, -1) → (2, 1)");
  await visit(11);
  await expect(svg.locator('[data-end="open"]')).toHaveCount(2);
  await touch(390);
  await expect(report).toContainText("(1, 0) → (-1, 0)");
  await visit(12);
  await tap("Horizontal × 1");
  await expect(report).toContainText("(-1, 2) → (-2, 6)");
  await visit(17);
  await tap("Swap order");
  await expect(report).toContainText("(-1, 2) → (2, 2)");
  await visit(20);
  await tap("Remove shift");
  await expect(svg.locator("[data-target]")).toHaveAttribute("data-target","-0.5,-4");
  await visit(23);
  await expect(svg.locator("[data-period]")).toHaveAttribute("data-period","120");
  await tap("Frequency × 3");
  await expect(svg.locator("[data-period]")).toHaveAttribute("data-period","720");
  await touch(390);
  await expect(report).toContainText("(180, 0) → (360, 1)");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1MirrorsDeck,"Question 1 of 12",[
  [1,[-2,4,2,2],/Midpoint: \(1, 1\)/],
  [6,[-1,1,2,2],/Fixed point\. Inverse gradient: 0\.5/],
  [12,[-4,3,1,2],/Inverse endpoint: \(-2, -1\)/],
  [18,[4,2,2,2],/Open endpoint\. Inverse domain: 0 < t ≤ 4/],
  [23,[0,1,1,2],/Input excluded\. Inverse asymptotes: x = -2 and y = 1/]
]);

test("9709 P1 2.4 touch reflects on identical scales and transfers the open endpoint",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1MirrorsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1MirrorsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-mirrors-report]");
  await visit(1);
  await expect(svg.getByText("y = x",{exact:true})).toBeVisible();
  await expect(svg.locator("[data-image]")).toHaveCount(0);
  await tap("Join");
  await expect(svg.locator("[data-midpoint]")).toHaveAttribute("cx","150");
  await expect(svg.locator("[data-image]")).toHaveAttribute("cy","190");
  const box=await svg.locator("svg").boundingBox();
  expect(Math.abs(box!.width-box!.height)).toBeLessThan(1);
  await touch(390);
  await expect(report).toContainText("Fixed point");
  await expect(svg.locator("[data-join]")).toHaveCount(0);
  await visit(11);
  await tap("Next rule");
  await expect(report).toContainText("Inverse gradient: 2");
  await visit(12);
  await expect(report).toContainText("fails the vertical line test");
  await tap("Next rule");
  await expect(report).toContainText("Inverse endpoint: (0, 0)");
  await visit(18);
  await expect(svg.locator('[data-boundary="open"]')).toHaveCount(2);
  await expect(report).toContainText("Open endpoint");
  await touch(390);
  await expect(report).toContainText("(2, 5) → (5, 2)");
  await visit(23);
  await expect(svg.locator("[data-poles]")).toHaveCount(2);
  await expect(svg.locator("[data-image]")).toHaveCount(0);
  await touch(390);
  await expect(report).toContainText("(4, -1) → (-1, 4)");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1BranchesDeck,"Question 1 of 15",[
  [1,[3,2,1,2],/Inputs: 2\. One-one/],
  [6,[-8,3,1,2],/Inverse path: -8 → -2 → -5/],
  [11,[6,-2,-1,2],/Inputs: -4\. One-one/],
  [16,[11,1,-1,2],/Inputs: none\. One-one/],
  [17,[8,2,1,2],/Inverse domain: -1 ≤ t < 8.*Input excluded/],
  [23,[-3,2,-1,2],/Recovered input: -1/],
  [27,[1,2,0,2],/Valid round trip: 1 → 3 → 1/]
]);

test("9709 P1 2.3 touch restricts a parabola, reverses endpoints and checks each recovered source",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1BranchesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1BranchesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-branches-report]");
  await visit(1);
  await expect(svg.locator("[data-hit]")).toHaveCount(2);
  await tap("Left");
  await expect(report).toContainText("Inputs: -2. One-one");
  await tap("Right");
  await expect(report).toContainText("Inputs: 2. One-one");
  await visit(6);
  await tap("Reverse path");
  await touch(220);
  await expect(report).toContainText("0 → 0 → 2");
  await visit(11);
  await tap("Left");
  await expect(report).toContainText("Inputs: -1.");
  await visit(16);
  await touch(390);
  await expect(svg.locator("[data-hit]")).toHaveCount(0);
  await visit(18);
  await expect(report).toContainText("Input excluded");
  await tap("Change endpoints");
  await tap("Change endpoints");
  await expect(report).toContainText("Recovered input: 1");
  await visit(23);
  await expect(report).toContainText("No input produces this output");
  await tap("Move output gap");
  await expect(report).toContainText("Recovered input: 0.5");
  await visit(27);
  await expect(report).toContainText("Outside the domain");
  await tap("Switch branch");
  await expect(report).toContainText("Valid round trip: 4 → 11 → 4");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1CompositeDeck,"Question 1 of 16",[
  [1,[2,1,1,2],/g\(2\) = 6\. fg\(2\) = 11/],
  [7,[3,2,1,2],/Range: -1 ≤ u < 5\. All inputs work/],
  [12,[2,4,3,2],/Blocked\. Restriction: x ≠ -2 and x ≠ 2/],
  [18,[4,2,2,2],/Input excluded\. Range: 0 < y ≤ 16/],
  [23,[1,1,-2,2],/Undefined\. Exclude x = 1 and y = -2/]
]);

test("9709 P1 2.2 touch swaps composites, opens an endpoint and checks a cancelled hole",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1CompositeDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1CompositeDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-composite-report]");
  await visit(1);
  await tap("fg");
  await expect(report).toContainText("fg(3) = 21");
  await visit(11);
  await expect(report).toContainText("Restrict the domain");
  await tap("Open endpoint");
  await expect(report).toContainText("All inputs work");
  await tap("Change g");
  await touch(390);
  await expect(report).toContainText("Restrict the domain");
  await visit(15);
  await expect(svg.locator("[data-segment]")).toHaveCount(3);
  await touch(220);
  await expect(report).toContainText("Accepted");
  await visit(21);
  await expect(svg.locator("[data-cursor]")).toHaveCount(1);
  await touch(220);
  await expect(svg.locator("[data-cursor]")).toHaveCount(3);
  await visit(23);
  await expect(report).toContainText("Undefined");
  await tap("Move hole");
  await expect(report).toContainText("gf(-1) = -2");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1MappingsDeck,"Question 1 of 15",[
  [1,[0,3,2],/Not a function\. Outputs for 0: 0, 3/],
  [6,[-5,2,2],/f\(-5\) = 22/],
  [11,[1,5,2],/x = 1 is excluded\. Domain: x > 1/],
  [17,[4,3,2],/x = 2 is excluded\. Range: 0 ≤ y ≤ 4/],
  [23,[1,1,2],/Inputs for 1: -1, 1/],
  [26,[-1,2,2],/fg\(-1\) = -3/]
]);

test("9709 P1 2.1 touch follows a missing arrow, a forbidden input and the height of an open end",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1MappingsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1MappingsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-map-report]");
  await visit(2);
  await expect(svg.locator('[data-traced="true"]')).toHaveCount(2);
  await tap("Next example");
  await expect(svg.locator('[data-traced="true"]')).toHaveCount(0);
  await visit(7);
  await touch(390);
  await expect(report).toContainText("f(5) = 22");
  await visit(11);
  await touch(152);
  await expect(report).toContainText("x = -2 is allowed");
  await visit(19);
  await expect(svg.locator("[data-image]")).toHaveCount(0);
  await touch(50+340/6);
  await expect(report).toContainText("x = -2 gives 4");
  await visit(23);
  await expect(svg.locator('[data-traced="true"]')).toHaveCount(2);
  await visit(26);
  await expect(report).toContainText("gf(2) = 22");
  await tap("Swap rules");
  await expect(report).toContainText("fg(2) = 3");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1NormalDecisionsDeck,"Question 1 of 12",[
  [1,[2,2,1,1,2],/Single left area ≈ 0\.9000\. z ≈ 1\.282\. Cut ≈ 68\.82/],
  [6,[10,2,2],/Single left area ≈ 0\.92065/],
  [8,[10,2,2],/Too high\. Least k = 67/],
  [11,[15,1,2,2],/Fresh ≈ 0\.5100\. Shared ≈ 0\.4800/],
  [17,[11,1,2],/Target met\. First qualifying n = 11/],
  [22,[7,2,1,2],/Edge 25\.5\. Approximate risk ≈ 0\.0521/ ]
]);

test("9709 S1 8.6 touch checks inverse areas, shared sources and both neighbouring integer decisions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1NormalDecisionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1NormalDecisionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-decision-report]");
  await visit(1);
  await expect(report).toContainText("0.9000");
  await tap("Change scale");
  await expect(report).toContainText("68.82");
  await visit(6);
  await expect(svg.locator("[data-cut]")).toHaveCount(2);
  await tap("Change given limit");
  await expect(report).toContainText("0.9383");
  await visit(8);
  await expect(report).toContainText("Too high");
  await tap("One step right");
  await expect(report).toContainText("Within limit");
  await visit(14);
  await expect(report).toContainText("Fresh ≈ 0.6570. Shared ≈ 0.6000");
  await touch(390);
  await expect(report).toContainText("Fresh ≈ 0.4880. Shared ≈ 0.4880");
  await visit(18);
  await tap("One step right");
  await expect(report).toContainText("Target met");
  await expect(lab.getByRole("table")).toContainText("Yes");
  await visit(23);
  await tap("Switch tail");
  await expect(report).toContainText("Too high. Greatest k = 24");
  await tap("One step right");
  await expect(report).toContainText("Within limit. Greatest k = 24");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1BinomialNormalDeck,"Question 1 of 12",[
  [1,[25,8,2],/np = 20\. nq = 5\. Use the binomial/],
  [7,[5,4,1,2],/Y > 55\.5\. Exact ≈ 0\.1356\. Normal ≈ 0\.1357/],
  [12,[-3,5,1,2],/Y < 16\.5\. Exact ≈ 0\.1923/],
  [17,[-3,3,3,2],/28\.5 < Y < 35\.5\. Exact ≈ 0\.6183/],
  [23,[0,1,0,2],/7\.5 < Y < 8\.5\. Exact ≈ 0\.1964/]
]);

test("9709 S1 8.5 touch tests equality, each end bar and the missing area at a single point",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1BinomialNormalDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1BinomialNormalDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-count-report]"),bars=svg.locator('[data-included="true"]');
  await visit(1);
  await tap("Swap p and q");
  await expect(report).toContainText("nq = 5. Use the binomial");
  await touch(50+340*16/45);
  await expect(report).toContainText("Both exceed 5");
  await visit(7);
  await tap("Exclude k");
  await expect(report).toContainText("Y > 55.5");
  await expect(svg.locator('[data-bar="55"]')).toHaveAttribute("data-included","false");
  await visit(12);
  await tap("Exclude k");
  await expect(report).toContainText("Y < 16.5");
  await visit(17);
  await expect(bars).toHaveCount(7);
  await tap("Same count");
  await expect(bars).toHaveCount(1);
  await touch(390);
  await expect(bars).toHaveCount(10);
  await visit(23);
  await expect(svg.locator("[data-strip]")).toHaveCount(0);
  await expect(report).toContainText("Point area = 0");
  await tap("Full bar");
  await expect(svg.locator("[data-strip]")).toHaveCount(1);
  await expect(svg.locator("[data-edge]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1NormalModelsDeck,"Question 1 of 12",[
  [1,[15,2,1,2],/Conditional probability ≈ 0\.4209/],
  [6,[0,2,1,2],/Both 0\.1915\. Given 0\.6247/],
  [11,[12,1,1,2],/P\(A given a hit\) ≈ 0\.3225/],
  [17,[10,2,2,2],/At least one ≈ 0\.2922/],
  [22,[10,6,4,2],/At least two ≈ 0\.2441/]
]);

test("9709 S1 8.4 touch clips a condition, changes the source and selects independent count events",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1NormalModelsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1NormalModelsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-model-report]"),selected=svg.locator('[data-selected="true"]');
  await visit(1);
  await tap("Overlap");
  await touch(50);
  await expect(report).toContainText("Conditional probability ≈ 1.0000");
  await visit(6);
  await touch(50);
  await tap("Overlap");
  await expect(svg.locator("[data-area]")).toHaveCount(0);
  await touch(390);
  await expect(report).toContainText("Conditional probability ≈ 1.0000");
  await visit(12);
  await tap("Highlight A");
  await expect(report).toContainText("A and hit ≈ 0.0952");
  await touch(50);
  await expect(report).toContainText("P(hit) ≈ 0.5000");
  await visit(17);
  await tap("Exactly one");
  await expect(selected).toHaveCount(2);
  await tap("At least one");
  await expect(selected).toHaveCount(3);
  await visit(23);
  await tap("At least two");
  await expect(selected).toHaveCount(3);
  await tap("Change trial count");
  await expect(selected).toHaveCount(4);
  await expect(lab.getByRole("table").getByRole("row")).toHaveCount(7);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1InverseDeck,"Question 1 of 12",[
  [1,[2,1,2],/Left area = 0\.900\. z ≈ 1\.282/],
  [5,[19,2],/Cuts at ±1\.960\. Each tail = 0\.025/],
  [6,[10,4,0,2],/Cut ≈ 36\.00/],
  [11,[50,1,2],/μ = 50 · σ = 8\. All marks fit/],
  [16,[8,1,2],/μ = 46 · σ = 8\. All marks fit/],
  [21,[6,2,2],/μ = 49 · σ = 6\. All marks fit/]
]);

test("9709 S1 8.3 touch flips a percentile, widens the centre and fits two measurements",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1InverseDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1InverseDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-inverse-report]");
  await visit(1);
  await expect(report).toContainText("z ≈ 0.842");
  await tap("Opposite tail");
  await expect(report).toContainText("z ≈ -0.842");
  await visit(5);
  await touch(390);
  await expect(report).toContainText("Each tail = 0.025");
  await expect(svg.locator("[data-cut]")).toHaveCount(2);
  await visit(6);
  await tap("Change units");
  await expect(report).toContainText("Cut ≈ 48.41");
  await visit(11);
  await touch(220);
  await expect(report).toContainText("All marks fit");
  await visit(20);
  await touch(390);
  await expect(report).toContainText("All marks fit");
  await expect(lab).toContainText("Every positive spread fits");
  await visit(21);
  await touch(50+340*7/11);
  await expect(report).toContainText("μ = 40 · σ = 8. All marks fit");
  await tap("Next case");
  await expect(report).toContainText("Predicted 60, target 55");
  await tap("Decrease by 1");
  await tap("Decrease by 1");
  await expect(report).toContainText("All marks fit");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1NormalTablesDeck,"Question 1 of 12",[
  [1,[12,4,2],/P\(Z < 1\.24\) ≈ 0\.8925/],
  [6,[9,6,0,2],/P\(Z < -0\.96\) ≈ 0\.1685/],
  [12,[12,1,1,2],/P\(X > 54\) ≈ 0\.1151/],
  [17,[15,-5,2],/P\(-0\.5 < Z < 1\.5\) ≈ 0\.6247/],
  [23,[-10,20,2],/P\(Z < -1 or Z > 2\) ≈ 0\.1815/]
]);

test("9709 S1 8.2 touch traces a table cell, equal areas, changing scales and vanishing strips",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1NormalTablesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1NormalTablesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-table-report]"),shade=svg.locator("[data-area]");
  await visit(1);
  await touch(220);
  await tap("0.04");
  await expect(lab.getByRole("table").locator("mark")).toHaveText("0.8925");
  await visit(7);
  await expect(report).toContainText("0.2061");
  await tap("Reflect");
  await expect(report).toContainText("Z < -0.82");
  await tap("Switch side");
  await expect(report).toContainText("0.7939");
  await visit(12);
  await touch(305);
  await expect(report).toContainText("X < 54");
  await tap("Change scale");
  await expect(report).toContainText("P(X < 94) ≈ 0.8849");
  await visit(17);
  await touch(322);
  await expect(shade).toHaveCount(0);
  await tap("Move right");
  await expect(shade).toHaveCount(1);
  await visit(23);
  await tap("Equal distances");
  await expect(shade).toHaveCount(2);
  await expect(report).toContainText("0.1096");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1DisguisedDeck,"Question 1 of 16",[
  [1,[0,1,2],/Trial only\. 1 matching input\. 4 distinct solutions/],
  [6,[-3,2,2],/Impossible level\. 0 matching inputs/],
  [12,[-8,2,2],/Valid level\. 1 matching input\. 3 distinct solutions/],
  [17,[1,1,2],/Valid level\. 2 matching inputs\. 4 distinct solutions/],
  [23,[0,3,2],/Trial only\. 0 matching inputs\. 4 distinct solutions/]
]);

test("9709 P1 1.6 touch scans a level and checks impossible, repeated and endpoint cases",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1DisguisedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1DisguisedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const points=svg.locator("[data-input]"),report=lab.locator("[data-input-report]");
  await visit(1);
  await touch(50);
  await expect(points).toHaveCount(0);
  await tap("Root 2");
  await expect(points).toHaveCount(2);
  await visit(7);
  await expect(report).toContainText("Impossible level");
  await expect(report).toContainText("1 distinct solution in total");
  await expect(svg.locator('text[y="396"]')).toHaveText(["-3","4"]);
  await tap("Root 2");
  await expect(points).toHaveCount(1);
  await visit(13);
  await expect(points).toHaveCount(1);
  await tap("Root 2");
  await expect(points).toHaveCount(2);
  await visit(30);
  await tap("Root 2");
  await expect(points).toHaveCount(1);
  await expect(lab.getByRole("table")).toContainText("60°, 300°");
  await visit(23);
  await touch(220);
  await expect(points).toHaveCount(0);
  await touch(390);
  await expect(points).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1SimultaneousDeck,"Question 1 of 14",[
  [1,[2,1,1,2],/D = 25\. Two real pairs/],
  [6,[-1,1,0,2],/D = 9\. Two real pairs/],
  [11,[6,5,0,2],/D = 0\. One pair\. Tangent/],
  [17,[4,2,1,2],/D = 0\. One pair\. Tangent/],
  [23,[5,6,0,2],/D = -20\. No real pairs/]
]);

test("9709 P1 1.5 touch follows the same pairs through substitution and moves a line past contact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1SimultaneousDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1SimultaneousDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const dots=svg.locator("[data-meeting]"),report=lab.locator("[data-pair-report]");
  await visit(1);
  await expect(dots).toHaveCount(2);
  await tap("After substitution");
  await expect(dots).toHaveCount(2);
  await visit(7);
  await tap("Both equations");
  await expect(dots).toHaveCount(2);
  await visit(13);
  await touch(390);
  await expect(dots).toHaveCount(1);
  await tap("After substitution");
  await expect(report).toContainText("Tangent");
  await visit(17);
  await touch(220);
  await expect(dots).toHaveCount(0);
  await visit(23);
  await touch(220-340/12);
  await expect(dots).toHaveCount(1);
  await touch(50);
  await expect(dots).toHaveCount(0);
  await touch(390);
  await expect(dots).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1InequalitiesDeck,"Question 1 of 15",[
  [1,[2,1,0,0,2],/x = −4 or x = 3\/2/],
  [6,[-4,1,2,0,2],/−4 ≤ x ≤ 3\. At x = -4, f\(x\) = 0\. Included/],
  [12,[0,1,2,0,2],/2 − √3 ≤ x ≤ 2 \+ √3/],
  [17,[1,1,2,0,2],/x = 3\/2\. At x = 1/],
  [22,[-3,2,4,1,2],/−4, −3, 1, 2, 3, 4\./]
]);

test("9709 P1 1.4 touch changes endpoint inclusion and tests integers against exact zeros",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1InequalitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1InequalitiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-sign-report]");
  await visit(1);
  await touch(50+340/6);
  await expect(report).toContainText("f(x) = 0. Included.");
  await visit(6);
  await touch(305);
  await expect(report).toContainText("f(x) = 0. Excluded.");
  await tap("Choose ≤");
  await expect(report).toContainText("f(x) = 0. Included.");
  await visit(12);
  await tap("Integers");
  await expect(report).toContainText("1, 2, 3.");
  await visit(17);
  await tap("Choose <");
  await expect(report).toContainText("No real solution.");
  await tap("Choose ≥");
  await expect(report).toContainText("All real x.");
  await visit(23);
  await tap("Integers");
  await touch(390);
  await expect(report).toContainText("f(x) = 85. Excluded.");
  await tap("Real line");
  await expect(report).toContainText("f(x) = 85. Included.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1DiscriminantDeck,"Question 1 of 15",[
  [1,[2,1,0,2],/D = 0\. One repeated root at x = 1/],
  [6,[0,1,1,2],/D = 16\. Two distinct real roots/],
  [11,[-2,1,1,2],/D = -20\. No real roots/],
  [17,[4,1,0,2],/D = 0\. One repeated root at x = 1/],
  [23,[0,1,1,2],/Linear equation\. One solution/]
]);

test("9709 P1 1.3 touch tests a claim, finds a tangent and inspects holes in the D graph",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1DiscriminantDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1DiscriminantDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-disc-report]");
  await visit(1);
  await tap("D against t");
  await touch(262.5);
  await expect(report).toContainText("One repeated root at x = 1");
  await visit(7);
  await touch(50);
  await expect(report).toContainText("Two distinct real roots");
  await touch(220);
  await expect(report).toContainText("No real roots");
  await visit(11);
  await touch(156.25);
  await expect(report).toContainText("One repeated root at x = 3");
  await visit(17);
  await touch(305);
  await expect(report).toContainText("One repeated root at x = 1");
  await tap("D against t");
  await tap("Curve and line");
  await expect(report).toContainText("D = 0.");
  await visit(25);
  await expect(lab).toContainText("The squared term vanishes");
  await tap("Next family");
  await touch(198.75);
  await expect(report).toContainText("Non-zero constant");
  await tap("Next family");
  await touch(241.25);
  await tap("Equation");
  await expect(report).toContainText("Every real input is a solution");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});
