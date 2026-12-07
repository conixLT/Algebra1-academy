window.COURSE = {
 title:"Florida Algebra 1", subtitle:"A guided path through Florida Algebra 1",
 description:"Learn the skills, practice the problems, and build confidence for your Algebra 1 course and EOC review.",
 objectives:["Reason with expressions and equations","Represent and interpret linear, exponential and quadratic relationships","Solve systems and model real situations","Analyze data and explain mathematical thinking"],
 modules:[
 {id:"m1",title:"Algebra Foundations",standard:"Prerequisite skills",desc:"Build confidence with numbers, expressions, and the language of algebra.",lessons:[
 ["l1","Variables, coefficients & expressions","Identify parts of expressions and translate words into algebra."],
 ["l2","Order of operations","Evaluate expressions using grouping, exponents, and operation order."],
 ["l3","Properties of real numbers","Use commutative, associative, and distributive properties."],
 ["l4","Combining like terms","Simplify expressions by collecting matching terms."],
 ["l5","The distributive property","Expand expressions and factor out a common factor."]
 ]},
 {id:"m2",title:"Equations",standard:"MA.912.AR.2",desc:"Solve equations and justify each move using properties of equality.",lessons:[
 ["l6","One-step equations","Solve addition, subtraction, multiplication, and division equations."],
 ["l7","Two-step equations","Use inverse operations in the correct order."],
 ["l8","Multi-step equations","Simplify, distribute, combine, and isolate a variable."],
 ["l9","Variables on both sides","Collect variable terms and solve."],
 ["l10","Literal equations & formulas","Rearrange formulas to isolate a chosen variable."]
 ]},
 {id:"m3",title:"Inequalities",standard:"MA.912.AR",desc:"Represent solution sets and interpret inequalities in context.",lessons:[
 ["l11","One-step inequalities","Solve and graph simple inequalities."],
 ["l12","Multi-step inequalities","Use inverse operations and reverse the sign when dividing by a negative."],
 ["l13","Compound inequalities","Represent and solve AND/OR inequalities."],
 ["l14","Absolute value inequalities","Understand distance from zero and solution intervals."]
 ]},
 {id:"m4",title:"Relations and Functions",standard:"MA.912.F",desc:"Understand inputs, outputs, function rules, domain, and range.",lessons:[
 ["l15","Relations, domain & range","Describe sets of ordered pairs and their inputs and outputs."],
 ["l16","What makes a function?","Use mappings, tables, and the vertical line test."],
 ["l17","Function notation","Evaluate and interpret f(x)."],
 ["l18","Linear vs. nonlinear relationships","Compare patterns in tables, graphs, and equations."]
 ]},
 {id:"m5",title:"Linear Functions & Graphing",standard:"MA.912.F / MA.912.AR",desc:"Connect slope, intercepts, equations, tables, and graphs.",lessons:[
 ["l19","Coordinate plane & ordered pairs","Plot points and identify quadrants."],
 ["l20","Slope as rate of change","Calculate and interpret slope from two points."],
 ["l21","Slope-intercept form","Graph and interpret y = mx + b."],
 ["l22","Point-slope and standard form","Write equivalent linear equations."],
 ["l23","Intercepts and graph features","Find and interpret x- and y-intercepts."],
 ["l24","Write a linear model","Build an equation from a table, graph, or situation."]
 ]},
 {id:"m6",title:"Systems of Equations",standard:"MA.912.AR",desc:"Find and interpret where two linear relationships meet.",lessons:[
 ["l25","Systems by graphing","Find intersections and classify solutions."],
 ["l26","Substitution method","Replace a variable expression to solve a system."],
 ["l27","Elimination method","Add or subtract equations to eliminate a variable."],
 ["l28","Systems in real situations","Translate and interpret multi-step contexts."]
 ]},
 {id:"m7",title:"Exponents & Exponential Relationships",standard:"MA.912.AR",desc:"Use exponent properties and compare linear and exponential change.",lessons:[
 ["l29","Exponent properties","Multiply, divide, and raise powers to powers."],
 ["l30","Zero and negative exponents","Rewrite expressions using positive exponents."],
 ["l31","Scientific notation","Represent very large and very small numbers."],
 ["l32","Exponential growth and decay","Interpret growth factors and decay factors."]
 ]},
 {id:"m8",title:"Polynomials & Factoring",standard:"MA.912.AR",desc:"Operate with polynomial expressions and factor common structures.",lessons:[
 ["l33","Polynomial vocabulary","Identify terms, coefficients, degree, and classification."],
 ["l34","Add and subtract polynomials","Combine like terms carefully."],
 ["l35","Multiply polynomials","Use distribution and area models."],
 ["l36","Factoring out the GCF","Write an expression as a product."]
 ]},
 {id:"m9",title:"Quadratic Functions",standard:"MA.912.AR / MA.912.F",desc:"Explore parabolas, transformations, vertices, and key features.",lessons:[
 ["l37","Recognize quadratic patterns","Identify quadratic expressions, tables, and graphs."],
 ["l38","Graphing parabolas","Use symmetry, intercepts, and a table of values."],
 ["l39","Vertex and axis of symmetry","Find and interpret the turning point."],
 ["l40","Quadratic transformations","Describe shifts, stretches, and reflections."]
 ]},
 {id:"m10",title:"Solving Quadratic Equations",standard:"MA.912.AR",desc:"Solve quadratic equations using multiple strategies.",lessons:[
 ["l41","Solve by factoring","Use the zero-product property."],
 ["l42","Solve using square roots","Isolate a squared expression."],
 ["l43","Completing the square","Rewrite a quadratic into a perfect-square form."],
 ["l44","Quadratic formula","Use the formula and interpret the discriminant."]
 ]},
 {id:"m11",title:"Statistics & Data Analysis",standard:"Supporting course skills",desc:"Read, represent, and interpret data to make reasonable conclusions.",lessons:[
 ["l45","Center and spread","Compare mean, median, range, and variability."],
 ["l46","Scatter plots and association","Describe trends and relationships between variables."],
 ["l47","Line of best fit","Use a linear model to describe and predict."],
 ["l48","Interpret data in context","Explain what a model or statistic means."]
 ]}
 ],
 tips:["Write the same operation on both sides of an equation.","Slope is rise over run: keep subtraction order consistent.","When multiplying powers with the same base, add exponents.","A parabola's vertex is its turning point.","Check a solution by substituting it into the original problem.","Label axes and include units when graphing real-world data."]
};
window.LESSONS = {};
COURSE.modules.forEach(m=>m.lessons.forEach((x)=>{LESSONS[x[0]]={id:x[0],title:x[1],objective:x[2],module:m.title,moduleId:m.id,standard:m.standard,body:lessonContent(x[0],x[1])};}));
function lessonContent(id,title){
 const map={
 l1:["An expression is a mathematical phrase. A variable is a letter that represents a number. In 5x + 8, 5 is the coefficient, x is the variable, and 8 is a constant.","5x + 8 when x = 3","Substitute 3 for x: 5(3) + 8","Multiply: 15 + 8","Add: 23","5x + 8 = 5(3) + 8 = 23","Do not confuse a coefficient (the number multiplying a variable) with a constant (a number by itself).","coefficient"],
 l2:["Use grouping symbols first, then exponents, multiplication/division from left to right, and addition/subtraction from left to right.","Evaluate 4 + 3 × 2²","Exponent: 2² = 4","Multiply: 3 × 4 = 12","Add: 4 + 12 = 16","4 + 3 × 2² = 16","PEMDAS does not mean multiplication always comes before division; work left to right at the same level.","16"],
 l3:["Properties describe rules that keep expressions equivalent. The distributive property connects multiplication and addition: a(b + c) = ab + ac.","Simplify 3(x + 4)","Distribute 3 to both terms: 3x + 12","The expression is now expanded.","3(x + 4) = 3x + 12","Be sure to multiply every term inside the parentheses.","3x + 12"],
 l4:["Like terms have the same variable part with the same exponents. Add or subtract their coefficients, not their variable parts.","Simplify 4x + 3 + 2x − 5","Combine x terms: 4x + 2x = 6x","Combine constants: 3 − 5 = −2","6x − 2","You cannot combine x and x² because their variable parts are different.","6x - 2"],
 l5:["The distributive property says a(b + c) = ab + ac. It can also be used in reverse to factor out a greatest common factor.","Expand 2(3x − 4)","Multiply 2 by 3x: 6x","Multiply 2 by −4: −8","6x − 8","Distribute the negative sign too. A negative times a positive is negative.","6x - 8"],
 l6:["An equation says two expressions have equal values. Use inverse operations to undo the operation attached to the variable.","Solve x + 9 = 14","Subtract 9 from both sides: x = 5","Check: 5 + 9 = 14","x = 5","Keep the equation balanced by doing the same operation to both sides.","5"],
 l7:["For a two-step equation, undo addition or subtraction first, then undo multiplication or division.","Solve 3x + 4 = 19","Subtract 4: 3x = 15","Divide by 3: x = 5","Check: 3(5) + 4 = 19","x = 5","Undo operations in reverse order.","5"],
 l8:["For multi-step equations, simplify each side first. Distribute, combine like terms, and then isolate the variable.","Solve 2(x + 3) + x = 15","Distribute: 2x + 6 + x = 15","Combine: 3x + 6 = 15","Subtract 6 and divide by 3: x = 3","x = 3","Do not forget to distribute to every term in parentheses.","3"],
 l9:["When a variable appears on both sides, move variable terms to one side and constants to the other using inverse operations.","Solve 5x + 2 = 2x + 14","Subtract 2x: 3x + 2 = 14","Subtract 2: 3x = 12","Divide by 3: x = 4","x = 4","Choose one side for variable terms and keep your signs consistent.","4"],
 l10:["A literal equation contains more than one variable. Solving it for a variable means rearranging the formula to isolate that variable.","Solve A = lw for w","Divide both sides by l","w = A/l","w = A ÷ l","When dividing, assume the denominator is not zero.","A/l"],
 l11:["An inequality compares values using <, >, ≤, or ≥. Solve it like an equation unless you multiply or divide by a negative.","Solve x − 3 > 5","Add 3 to both sides","x > 8","Graph with an open circle at 8 and shade to the right.","x > 8","Open circle means the endpoint is not included; closed means it is included.","x > 8"],
 l12:["Solve multi-step inequalities by simplifying and isolating the variable. If you divide or multiply by a negative, reverse the inequality symbol.","Solve −2x + 4 ≤ 10","Subtract 4: −2x ≤ 6","Divide by −2 and flip: x ≥ −3","x ≥ −3","The sign flip is required only when multiplying or dividing by a negative number.","x >= -3"],
 l15:["A relation is a set of input-output pairs. The domain is the set of inputs (x-values); the range is the set of outputs (y-values).","For {(1, 4), (2, 5), (3, 5)}, identify domain and range.","Domain: {1, 2, 3}","Range: {4, 5}","Repeated output values are listed once in a set.","Domain {1,2,3}; range {4,5}","Domain comes from the first coordinate; range comes from the second.","{1,2,3}"],
 l16:["A function assigns exactly one output to each input. A vertical line test checks a graph: if a vertical line crosses it more than once, it is not a function.","Does {(1, 2), (1, 4), (2, 5)} represent a function?","Input 1 has two outputs: 2 and 4.","That violates the definition.","No, it is not a function.","Check repeated inputs, not repeated outputs.","no"],
 l17:["Function notation f(x) names the output of a function for input x. It does not mean f multiplied by x.","If f(x) = 2x + 3, find f(4).","Replace x with 4: 2(4) + 3","Multiply: 8 + 3","Add: 11","f(4) = 11","Substitute the input everywhere x appears.","11"],
 l20:["Slope measures the rate of change. Use the change in y divided by the change in x, keeping the point order consistent.","Find slope through (2, 3) and (4, 9).","m = (9 − 3) / (4 − 2)","m = 6 / 2","m = 3","Slope = 3","Subtract y-values in the same order as the x-values.","3"],
 l21:["Slope-intercept form is y = mx + b. The coefficient m is slope and b is the y-intercept.","Graph y = 2x + 1.","Start at y-intercept (0, 1).","Slope 2 means rise 2 and run 1.","Plot (1, 3) and draw the line.","y = 2x + 1","The y-intercept is where x = 0.","2"],
 l25:["A system is a set of equations considered together. Its solution is an ordered pair that makes every equation true.","Solve y = x + 1 and y = 5 − x.","Set expressions equal: x + 1 = 5 − x","Add x: 2x = 4, so x = 2","Then y = 3. Intersection: (2, 3).","(2, 3)","The solution is the intersection point, not just one coordinate.","2"],
 l29:["When multiplying powers with the same nonzero base, add exponents. When dividing, subtract exponents. A power raised to a power multiplies exponents.","Simplify 2³ × 2².","Same base: add exponents, 3 + 2 = 5.","2⁵ = 32.","32","Only add exponents when multiplying powers with the same base.","32"],
 l37:["A quadratic function can be written in the form y = ax² + bx + c, where a is not zero. Its graph is a parabola.","Is y = 2x² − 3x + 1 quadratic?","The highest power of x is 2.","The coefficient of x² is 2, which is not zero.","Yes, it is quadratic.","A linear function has highest power 1; a quadratic has highest power 2.","yes"],
 l39:["The vertex is the turning point of a parabola. The axis of symmetry is a vertical line through the vertex.","For y = (x − 2)² + 3, identify the vertex.","Vertex form is y = (x − h)² + k.","h = 2 and k = 3.","Vertex: (2, 3).","(2,3)","Watch the sign inside parentheses: x − 2 means h = 2.","2"],
 l44:["The quadratic formula solves ax² + bx + c = 0. Substitute a, b, and c carefully, including their signs.","Solve x² − 5x + 6 = 0.","a = 1, b = −5, c = 6.","x = (5 ± √(25 − 24)) / 2","x = (5 ± 1) / 2, so x = 3 or x = 2.","2 and 3","Use parentheses around negative values when substituting into the discriminant.","2"]
 };
 const d=map[id]||[`${title} connects an algebraic rule to a pattern you can represent with words, symbols, tables, and graphs. Work through the example and explain each step in your own words.`,`Try a short example involving ${title.toLowerCase()}.`,`Identify the information you know.`,`Choose the rule or representation that fits.`,`Work carefully and check whether the result makes sense.`,`Use the definition and check your result.`,`Write each step clearly so you can find sign or arithmetic mistakes.`,`1`];
 return {intro:d[0],example:d[1],steps:d.slice(2,5),answer:d[5],mistake:d[6],check:d[7]};
}
