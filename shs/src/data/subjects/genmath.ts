import type { Lesson, Subject, Topic } from "../types";

export const subject: Subject = {
  id: "genmath",
  name: "General Mathematics",
  short: "Gen Math",
  grade: "Grade 11",
  blurb: "Functions, business math, and logic — the math you actually use.",
  sigil: "GM",
};

export const topics: Topic[] = [
  {
    id: "gm-functions",
    subjectId: "genmath",
    title: "Functions and Relations",
    grade: 11,
    summary:
      "Learn what makes a relation a function, how to read f(x), and how to combine functions.",
  },
  {
    id: "gm-rational",
    subjectId: "genmath",
    title: "Rational Functions",
    grade: 11,
    summary:
      "Simplify rational expressions and solve rational equations and inequalities using asymptotes and sign charts.",
  },
  {
    id: "gm-inverse",
    subjectId: "genmath",
    title: "Inverse Functions",
    grade: 11,
    summary:
      "Decide when a function can be reversed and find inverse functions algebraically and graphically.",
  },
  {
    id: "gm-exponential",
    subjectId: "genmath",
    title: "Exponential Functions",
    grade: 11,
    summary:
      "Model growth and decay with exponential functions and solve exponential equations.",
  },
  {
    id: "gm-logarithmic",
    subjectId: "genmath",
    title: "Logarithmic Functions",
    grade: 11,
    summary:
      "Understand logarithms as exponents, apply the log laws, and solve logarithmic equations.",
  },
  {
    id: "gm-business",
    subjectId: "genmath",
    title: "Business Mathematics",
    grade: 11,
    summary:
      "Use percentages, markup, interest, annuities, stocks, and bonds to solve real money problems.",
  },
  {
    id: "gm-logic",
    subjectId: "genmath",
    title: "Logic and Reasoning",
    grade: 11,
    summary:
      "Write propositions with connectives, build truth tables, and judge whether arguments are valid.",
  },
];

export const lessons: Lesson[] = [
  {
    id: "l-gm-functions-1",
    subjectId: "genmath",
    topicId: "gm-functions",
    title: "Relations, Functions, and Function Notation",
    minutes: 15,
    objectives: [
      "Tell the difference between a relation and a function.",
      "Evaluate functions written in f(x) notation.",
      "Decide whether a set of ordered pairs, a table, or a graph represents a function.",
    ],
    keyPoints: [
      "A relation is any set of ordered pairs. A function is a relation in which every input has exactly one output.",
      "The domain is the set of allowed inputs; the range is the set of resulting outputs.",
      "f(x) is read as f of x and means the output of function f at input x. It does not mean f times x.",
      "The vertical line test: a graph is a function if no vertical line crosses it more than once.",
      "Repeated y-values are allowed. Repeated x-values with different y-values are not, because then one input would have two outputs.",
      "To evaluate f(a), replace every x in the formula with a and simplify using the order of operations.",
    ],
    terms: [
      {
        term: "Relation",
        def: "Any set of ordered pairs that pairs inputs with outputs.",
      },
      {
        term: "Function",
        def: "A relation where each input is paired with exactly one output.",
      },
      {
        term: "Domain",
        def: "The set of all inputs for which a relation or function is defined.",
      },
    ],
    example: {
      prompt: "If f(x) = 2x^2 - 3, find f(-2).",
      steps: [
        "Replace x with -2: f(-2) = 2(-2)^2 - 3.",
        "Square first: (-2)^2 = 4, so f(-2) = 2(4) - 3.",
        "Multiply and subtract: 8 - 3 = 5.",
      ],
      answer: "f(-2) = 5",
    },
    mistake:
      "Treating f(x) as multiplication, so that f(3) becomes f times 3. The symbol f(3) means the output when the input is 3.",
  },
  {
    id: "l-gm-functions-2",
    subjectId: "genmath",
    topicId: "gm-functions",
    title: "Domain, Range, and Operations on Functions",
    minutes: 18,
    objectives: [
      "Find the domain and range of a function from its equation.",
      "Add, subtract, multiply, divide, and compose functions.",
      "Evaluate a composite function from the inside out.",
    ],
    keyPoints: [
      "Start with all real numbers, then remove inputs that break the rule: values that make a denominator zero or make an even root negative.",
      "For functions f and g: (f + g)(x) = f(x) + g(x), (f - g)(x) = f(x) - g(x), (fg)(x) = f(x)g(x), and (f/g)(x) = f(x)/g(x) with g(x) not equal to 0.",
      "Composition means putting one function inside another: (f o g)(x) = f(g(x)). Work on the inner function first.",
      "Composition is not commutative in general: f(g(x)) and g(f(x)) usually give different results.",
      "The domain of a composite function must exclude inputs that the inner function cannot accept or that make the outer function undefined.",
      "For the range, ask which outputs are actually possible. For example, x^2 can never be negative, so the range of f(x) = x^2 is y >= 0.",
    ],
    terms: [
      {
        term: "Range",
        def: "The set of all outputs a function actually produces.",
      },
      {
        term: "Composite function",
        def: "A function formed by applying one function to the result of another, written f(g(x)).",
      },
      {
        term: "Rational function",
        def: "A function written as a ratio of two polynomials, such as f(x) = (x + 1)/(x - 3).",
      },
    ],
    example: {
      prompt: "If f(x) = x + 1 and g(x) = x^2, find (f o g)(3).",
      steps: [
        "Identify the inner function: g(3) = 3^2 = 9.",
        "Feed that result into f: f(9) = 9 + 1.",
        "Simplify: f(9) = 10, so (f o g)(3) = 10.",
      ],
      answer: "(f o g)(3) = 10",
    },
    mistake:
      "Computing g(f(3)) when the question asks for f(g(3)). Composition order matters, so always start with the function closest to the number.",
  },
  {
    id: "l-gm-rational-1",
    subjectId: "genmath",
    topicId: "gm-rational",
    title: "Rational Expressions and Equations",
    minutes: 16,
    objectives: [
      "Simplify rational expressions by factoring and canceling common factors.",
      "Perform the four operations on rational expressions.",
      "Solve rational equations and check for extraneous solutions.",
    ],
    keyPoints: [
      "A rational expression is a ratio of polynomials. It is undefined wherever its denominator equals zero.",
      "Factor the numerator and denominator completely, then cancel common factors. You may cancel factors, never individual terms.",
      "To multiply, factor and cancel across the numerators and denominators. To divide, multiply by the reciprocal.",
      "To add or subtract, rewrite each fraction with the least common denominator (LCD), then combine the numerators.",
      "To solve a rational equation, multiply both sides by the LCD to clear the fractions, solve the resulting equation, and check each answer in the original equation.",
      "Cross multiplication is valid only when one fraction equals another fraction, not when fractions are being added.",
    ],
    terms: [
      {
        term: "Rational expression",
        def: "A fraction whose numerator and denominator are polynomials.",
      },
      {
        term: "Least common denominator",
        def: "The smallest expression divisible by every denominator in the problem.",
      },
      {
        term: "Extraneous solution",
        def: "A value produced by solving that does not actually satisfy the original equation, often because it makes a denominator zero.",
      },
    ],
    example: {
      prompt: "Solve (x + 1)/(x - 2) = 3.",
      steps: [
        "Multiply both sides by (x - 2): x + 1 = 3(x - 2).",
        "Expand the right side: x + 1 = 3x - 6.",
        "Collect terms: 7 = 2x, so x = 3.5.",
        "Check: x = 3.5 does not make the denominator zero, so it is valid.",
      ],
      answer: "x = 3.5",
    },
    mistake:
      "Canceling terms across a plus or minus sign, such as turning (x + 3)/(x + 1) into 3/1. Only common factors of the whole numerator and denominator can be canceled.",
  },
  {
    id: "l-gm-rational-2",
    subjectId: "genmath",
    topicId: "gm-rational",
    title: "Rational Inequalities and Asymptotes",
    minutes: 18,
    objectives: [
      "Solve rational inequalities using critical values and a sign chart.",
      "Identify vertical and horizontal asymptotes of a rational function.",
      "Find intercepts and holes in the graph of a rational function.",
    ],
    keyPoints: [
      "Never multiply an inequality by an expression whose sign can change. Instead, move everything to one side and use a sign chart.",
      "Critical values come from zeros of the numerator and zeros of the denominator. They split the number line into intervals.",
      "A zero of the denominator is always excluded from the solution, so it gets an open circle even when the inequality uses <= or >=.",
      "A vertical asymptote occurs where the denominator is zero and the factor does not cancel with the numerator.",
      "For a horizontal asymptote, compare degrees: if the numerator degree is smaller, y = 0; if the degrees are equal, y is the ratio of leading coefficients; if the numerator degree is larger, there is no horizontal asymptote.",
      "If a factor cancels completely, the graph has a hole at that x-value instead of an asymptote.",
    ],
    terms: [
      {
        term: "Vertical asymptote",
        def: "A vertical line the graph approaches but never touches, usually where the denominator is zero.",
      },
      {
        term: "Horizontal asymptote",
        def: "A horizontal line that describes the end behavior of a graph as x becomes very large or very small.",
      },
      {
        term: "Sign chart",
        def: "A number line divided by critical values and labeled with the sign of the expression on each interval.",
      },
    ],
    example: {
      prompt: "Solve (x - 1)/(x + 3) <= 0.",
      steps: [
        "Critical values: numerator zero at x = 1; denominator zero at x = -3, which is excluded.",
        "Test the intervals (-inf, -3), (-3, 1), and (1, inf). The expression is positive, negative, and positive respectively.",
        "The expression is negative or zero between -3 and 1, and it equals zero at x = 1.",
      ],
      answer: "-3 < x <= 1",
    },
    mistake:
      "Including the denominator zero in the solution set. At x = -3 the expression is undefined, so -3 must always be excluded.",
  },
  {
    id: "l-gm-inverse-1",
    subjectId: "genmath",
    topicId: "gm-inverse",
    title: "One-to-One Functions",
    minutes: 14,
    objectives: [
      "Define a one-to-one function and test for it.",
      "Use the horizontal line test on a graph.",
      "Explain why only one-to-one functions have inverse functions.",
    ],
    keyPoints: [
      "A function is one-to-one if different inputs always produce different outputs. In symbols, if f(a) = f(b), then a = b.",
      "A function has an inverse function only when it is one-to-one, because reversing the pairs must still give a function.",
      "Horizontal line test: a graph represents a one-to-one function if no horizontal line crosses it more than once.",
      "The graph of y = x^2 fails the horizontal line test on all real numbers, but restricting the domain to x >= 0 makes it one-to-one.",
      "An inverse swaps the roles of input and output, so the domain of f becomes the range of its inverse and the range of f becomes the domain of its inverse.",
      "Strictly increasing or strictly decreasing functions are always one-to-one.",
    ],
    terms: [
      {
        term: "One-to-one function",
        def: "A function in which each output comes from exactly one input.",
      },
      {
        term: "Horizontal line test",
        def: "A graphical check where a function is one-to-one if no horizontal line meets its graph more than once.",
      },
      {
        term: "Inverse relation",
        def: "The relation formed by swapping the coordinates of every ordered pair in a relation.",
      },
    ],
    example: {
      prompt: "Show that f(x) = 2x + 1 is one-to-one.",
      steps: [
        "Assume f(a) = f(b).",
        "Then 2a + 1 = 2b + 1.",
        "Subtract 1 and divide by 2 to get a = b.",
      ],
      answer: "Since f(a) = f(b) forces a = b, the function is one-to-one.",
    },
    mistake:
      "Assuming every function has an inverse function. A function such as f(x) = x^2 is not one-to-one on all real numbers, so its inverse is not a function unless the domain is restricted.",
  },
  {
    id: "l-gm-inverse-2",
    subjectId: "genmath",
    topicId: "gm-inverse",
    title: "Finding and Checking Inverse Functions",
    minutes: 17,
    objectives: [
      "Find the inverse of a one-to-one function algebraically.",
      "Verify that two functions are inverses using composition.",
      "Relate the graphs of a function and its inverse.",
    ],
    keyPoints: [
      "To find an inverse, write y = f(x), swap x and y, then solve for y.",
      "The notation f^-1(x) means the inverse function of f, not the reciprocal 1/f(x).",
      "Two functions are inverses exactly when f(f^-1(x)) = x and f^-1(f(x)) = x on the appropriate domains.",
      "The graph of f^-1 is the reflection of the graph of f across the line y = x.",
      "A point (a, b) on the graph of f corresponds to the point (b, a) on the graph of f^-1.",
      "Restricting the domain of a function can make it one-to-one and therefore invertible.",
    ],
    terms: [
      {
        term: "Inverse function",
        def: "The function f^-1 that undoes f, so f(f^-1(x)) = x and f^-1(f(x)) = x.",
      },
      {
        term: "Reflection",
        def: "A mirror image of a graph; the graph of an inverse is reflected across y = x.",
      },
      {
        term: "Identity function",
        def: "The function f(x) = x, which leaves every input unchanged.",
      },
    ],
    example: {
      prompt: "Find the inverse of f(x) = (2x + 3)/5.",
      steps: [
        "Write y = (2x + 3)/5 and swap x and y: x = (2y + 3)/5.",
        "Multiply by 5: 5x = 2y + 3.",
        "Solve for y: 2y = 5x - 3, so y = (5x - 3)/2.",
      ],
      answer: "f^-1(x) = (5x - 3)/2",
    },
    mistake:
      "Solving for x but forgetting to swap the variables, which just returns the original function. Remember that the final answer must be written in terms of x.",
  },
  {
    id: "l-gm-exponential-1",
    subjectId: "genmath",
    topicId: "gm-exponential",
    title: "Exponential Growth and Decay",
    minutes: 16,
    objectives: [
      "Distinguish exponential change from linear change.",
      "Model growth and decay using f(x) = a(b)^x.",
      "Solve word problems involving doubling, halving, and percent change.",
    ],
    keyPoints: [
      "In f(x) = a(b)^x, a is the initial value and b is the growth or decay factor. The variable is in the exponent, not the base.",
      "If b > 1 the function models growth; if 0 < b < 1 it models decay.",
      "For a percent increase r, the factor is b = 1 + r. For a percent decrease r, the factor is b = 1 - r.",
      "Doubling means multiplying by 2 each period. Halving means multiplying by 1/2 each period.",
      "The graph passes through (0, a) and has the horizontal asymptote y = 0. It never crosses the x-axis.",
      "Linear change adds a constant amount each step; exponential change multiplies by a constant factor each step.",
    ],
    terms: [
      {
        term: "Exponential function",
        def: "A function of the form f(x) = a(b)^x where a is nonzero, b > 0, and b is not 1.",
      },
      {
        term: "Growth factor",
        def: "The number b in a(b)^x that tells how much the quantity is multiplied by each period.",
      },
      {
        term: "Decay",
        def: "Exponential decrease, modeled when the base b is between 0 and 1.",
      },
    ],
    example: {
      prompt:
        "A bacteria culture starts with 200 bacteria and doubles every hour. How many bacteria are there after 3 hours?",
      steps: [
        "The model is P(t) = 200(2)^t, where t is the number of hours.",
        "Substitute t = 3: P(3) = 200(2)^3.",
        "Compute 2^3 = 8, then 200 times 8 = 1600.",
      ],
      answer: "1,600 bacteria",
    },
    mistake:
      "Adding a fixed amount instead of multiplying. A 10% yearly increase is not plus 10 each year; it is multiply by 1.10 each year.",
  },
  {
    id: "l-gm-exponential-2",
    subjectId: "genmath",
    topicId: "gm-exponential",
    title: "Solving Exponential Equations",
    minutes: 15,
    objectives: [
      "Solve exponential equations by writing both sides with a common base.",
      "Apply the laws of exponents correctly.",
      "Check solutions in the original equation.",
    ],
    keyPoints: [
      "If b^u = b^v and b > 0 with b not equal to 1, then u = v. Matching bases turns an exponential equation into a simpler one.",
      "Rewrite numbers as powers of a common base: 8 = 2^3, 27 = 3^3, 16 = 2^4, and 1/25 = 5^-2.",
      "Useful laws: b^m times b^n = b^(m+n), (b^m)^n = b^(mn), b^0 = 1, and b^-n = 1/b^n.",
      "When the bases cannot be matched, take the logarithm of both sides, which is the next topic.",
      "Always substitute your answer back into the original equation to catch arithmetic errors.",
    ],
    terms: [
      {
        term: "Exponential equation",
        def: "An equation in which the unknown appears in an exponent.",
      },
      {
        term: "Common base",
        def: "A single base used to rewrite both sides of an exponential equation so the exponents can be equated.",
      },
      {
        term: "Power of a power law",
        def: "The rule (b^m)^n = b^(mn), which multiplies the exponents.",
      },
    ],
    example: {
      prompt: "Solve 4^x = 8.",
      steps: [
        "Rewrite both sides with base 2: 4^x = (2^2)^x = 2^(2x) and 8 = 2^3.",
        "Equate the exponents: 2x = 3.",
        "Divide by 2: x = 1.5.",
      ],
      answer: "x = 1.5",
    },
    mistake:
      "Writing 2^x + 2^x as 2^(2x). Adding equal powers gives 2 times 2^x = 2^(x+1); the exponents multiply only in a power of a power.",
  },
  {
    id: "l-gm-logarithmic-1",
    subjectId: "genmath",
    topicId: "gm-logarithmic",
    title: "Logarithms and Their Laws",
    minutes: 16,
    objectives: [
      "Convert between exponential and logarithmic form.",
      "Evaluate logarithms without a calculator when possible.",
      "Expand and condense logarithmic expressions using the laws of logarithms.",
    ],
    keyPoints: [
      "The definition is log_b x = y exactly when b^y = x. A logarithm is an exponent: it answers the question, what power of b gives x?",
      "The base b must be positive and not equal to 1, and the argument x must be positive. You cannot take the log of zero or a negative number.",
      "Common logarithms use base 10 and are written log x. Natural logarithms use base e and are written ln x.",
      "Product law: log_b(xy) = log_b x + log_b y. Quotient law: log_b(x/y) = log_b x - log_b y.",
      "Power law: log_b(x^n) = n log_b x. This lets you move an exponent to the front.",
      "Also, log_b 1 = 0 and log_b b = 1. Do not split a sum: log(a + b) is not log a + log b.",
    ],
    terms: [
      {
        term: "Logarithm",
        def: "The exponent to which a base must be raised to produce a given number.",
      },
      {
        term: "Common logarithm",
        def: "A logarithm with base 10, written without a base as log x.",
      },
      {
        term: "Natural logarithm",
        def: "A logarithm with base e, written ln x, where e is about 2.718.",
      },
    ],
    example: {
      prompt: "Expand log(x^3 y).",
      steps: [
        "Use the product law: log(x^3 y) = log(x^3) + log y.",
        "Use the power law on the first term: log(x^3) = 3 log x.",
        "Combine: 3 log x + log y.",
      ],
      answer: "3 log x + log y",
    },
    mistake:
      "Writing log(a + b) = log a + log b. The product law applies to multiplication inside the log, not addition.",
  },
  {
    id: "l-gm-logarithmic-2",
    subjectId: "genmath",
    topicId: "gm-logarithmic",
    title: "Solving Logarithmic Equations and Applications",
    minutes: 18,
    objectives: [
      "Solve logarithmic equations by converting to exponential form.",
      "Use logarithms to solve equations with the unknown in an exponent.",
      "Apply logarithms to real-world scales such as the Richter scale.",
    ],
    keyPoints: [
      "Rewrite log_b x = y as b^y = x. This is usually the fastest way to remove a logarithm.",
      "If an equation has several logs, combine them with the product or quotient law first, then convert.",
      "Reject any candidate solution that makes a logarithm argument zero or negative. Such values are extraneous.",
      "To solve b^x = c, take the logarithm of both sides: x = log c divided by log b.",
      "Applications include the Richter scale M = log(I/I0) for earthquake intensity and pH = -log[H+] for acidity.",
      "Check every solution in the original equation, because squaring or combining logs can introduce values that do not work.",
    ],
    terms: [
      {
        term: "Logarithmic equation",
        def: "An equation containing a logarithm of an unknown quantity.",
      },
      {
        term: "Extraneous solution",
        def: "A value that appears to solve the transformed equation but fails in the original.",
      },
      {
        term: "Magnitude",
        def: "On the Richter scale, a number describing earthquake strength using log base 10 of an intensity ratio.",
      },
    ],
    example: {
      prompt: "Solve log x + log(x - 3) = 1, where log means base 10.",
      steps: [
        "Combine the logs: log(x(x - 3)) = 1.",
        "Convert to exponential form: x(x - 3) = 10^1 = 10.",
        "Solve x^2 - 3x - 10 = 0, which factors as (x - 5)(x + 2) = 0, giving x = 5 or x = -2.",
        "Reject x = -2 because log(-2) is undefined, leaving x = 5.",
      ],
      answer: "x = 5",
    },
    mistake:
      "Keeping a negative or zero solution. Logarithms are defined only for positive arguments, so such answers must be thrown out.",
  },
  {
    id: "l-gm-business-1",
    subjectId: "genmath",
    topicId: "gm-business",
    title: "Percent, Markup, and Markdown",
    minutes: 15,
    objectives: [
      "Convert between percents and decimals.",
      "Compute markup, markdown, and selling prices.",
      "Handle successive discounts correctly.",
    ],
    keyPoints: [
      "To change a percent to a decimal, divide by 100. To change a decimal to a percent, multiply by 100.",
      "Markup is the amount added to cost: markup = selling price - cost. The markup rate is often based on cost.",
      "Markdown or discount is the amount taken off: discount = original price - sale price. The discount rate is discount divided by original price.",
      "Selling price with markup = cost times (1 + markup rate). Sale price with discount = original times (1 - discount rate).",
      "To recover the original price before a discount, divide the sale price by (1 - discount rate).",
      "Successive discounts multiply. Taking 20% off and then 10% off is 0.8 times 0.9 = 0.72, which is a 28% total discount, not 30%.",
    ],
    terms: [
      {
        term: "Markup",
        def: "The amount added to the cost of an item to set its selling price.",
      },
      {
        term: "Markdown",
        def: "A reduction from the original selling price, often called a discount.",
      },
      {
        term: "Selling price",
        def: "The price a customer actually pays after markup or discount is applied.",
      },
    ],
    example: {
      prompt: "An item costs 600 pesos. The store applies a 30% markup. What is the selling price?",
      steps: [
        "Find the markup: 30% of 600 = 0.30 times 600 = 180.",
        "Add the markup to the cost: 600 + 180 = 780.",
        "Equivalently, multiply by 1.30: 600 times 1.30 = 780.",
      ],
      answer: "780 pesos",
    },
    mistake:
      "Adding successive discount rates. A 20% discount followed by a 10% discount is not a 30% discount, because the second discount applies to the already reduced price.",
  },
  {
    id: "l-gm-business-2",
    subjectId: "genmath",
    topicId: "gm-business",
    title: "Interest, Annuities, Stocks, and Bonds",
    minutes: 18,
    objectives: [
      "Compute simple and compound interest.",
      "Explain how annuities, stocks, and bonds work.",
      "Choose the correct formula for a given financial situation.",
    ],
    keyPoints: [
      "Simple interest is I = Prt, where P is principal, r is the annual rate as a decimal, and t is time in years. The amount is A = P(1 + rt).",
      "Compound interest is A = P(1 + r/n)^(nt), where n is the number of compounding periods per year.",
      "Compounding more often gives a slightly larger amount because interest earns interest sooner.",
      "An ordinary annuity pays equal amounts at the end of each period. An annuity due pays at the beginning of each period.",
      "A stock is a share of ownership in a company. It may pay dividends, but its price can rise or fall.",
      "A bond is a loan to a company or government. The issuer pays interest and repays the face value at maturity.",
    ],
    terms: [
      {
        term: "Principal",
        def: "The original amount of money invested or borrowed.",
      },
      {
        term: "Compound interest",
        def: "Interest calculated on both the principal and previously earned interest.",
      },
      {
        term: "Annuity",
        def: "A series of equal payments made at regular intervals.",
      },
    ],
    example: {
      prompt:
        "Find the amount after 2 years if 10,000 pesos is invested at 5% compounded annually.",
      steps: [
        "Use A = P(1 + r/n)^(nt) with P = 10000, r = 0.05, n = 1, and t = 2.",
        "Substitute: A = 10000(1 + 0.05)^2 = 10000(1.05)^2.",
        "Compute (1.05)^2 = 1.1025, then multiply by 10000.",
      ],
      answer: "11,025 pesos",
    },
    mistake:
      "Using r/n as the rate but forgetting to multiply the exponent by n. For quarterly compounding over 3 years, the exponent is 4 times 3 = 12, not 3.",
  },
  {
    id: "l-gm-logic-1",
    subjectId: "genmath",
    topicId: "gm-logic",
    title: "Propositions and Connectives",
    minutes: 14,
    objectives: [
      "Identify which sentences are propositions.",
      "Translate compound statements using logical connectives.",
      "Determine the truth value of a compound statement.",
    ],
    keyPoints: [
      "A proposition is a declarative sentence that is either true or false, but not both. Questions, commands, and opinions are not propositions.",
      "The main connectives are negation (not), conjunction (and), disjunction (or), conditional (if...then), and biconditional (if and only if).",
      "A conjunction is true only when both parts are true. A disjunction is false only when both parts are false.",
      "A conditional p -> q is false only when p is true and q is false. Every other case makes it true.",
      "A biconditional p <-> q is true when p and q have the same truth value.",
      "In mathematics, or is usually inclusive: p or q is true when at least one is true, including when both are true.",
    ],
    terms: [
      {
        term: "Proposition",
        def: "A declarative statement that is either true or false, but not both.",
      },
      {
        term: "Conjunction",
        def: "A compound statement formed with and, written p and q, true only when both parts are true.",
      },
      {
        term: "Conditional",
        def: "A compound statement of the form if p, then q, written p -> q.",
      },
    ],
    example: {
      prompt: "If p is true and q is false, find the truth values of p and q, p or q, and p -> q.",
      steps: [
        "Conjunction: p and q needs both true, so it is false.",
        "Disjunction: p or q needs at least one true, so it is true.",
        "Conditional: p -> q fails because the premise is true but the conclusion is false, so it is false.",
      ],
      answer: "p and q is false; p or q is true; p -> q is false.",
    },
    mistake:
      "Thinking that or must be exclusive. In logic, p or q is true even when both p and q are true unless the problem explicitly says otherwise.",
  },
  {
    id: "l-gm-logic-2",
    subjectId: "genmath",
    topicId: "gm-logic",
    title: "Truth Tables and Valid Arguments",
    minutes: 18,
    objectives: [
      "Construct truth tables for compound statements.",
      "Recognize tautologies and contradictions.",
      "Test arguments for validity using common argument forms.",
    ],
    keyPoints: [
      "A truth table with n distinct propositions has 2^n rows. List the inputs in a fixed pattern so no combination is missed.",
      "Evaluate in this order: parentheses first, then not, then and and or, then -> and <->.",
      "A tautology is true in every row. A contradiction is false in every row.",
      "An argument is valid when the conclusion must be true whenever all the premises are true. Validity is about form, not whether the premises happen to be true.",
      "Modus ponens: p -> q and p, therefore q. Modus tollens: p -> q and not q, therefore not p. Both are valid.",
      "Affirming the consequent (p -> q and q, therefore p) and denying the antecedent (p -> q and not p, therefore not q) are invalid.",
    ],
    terms: [
      {
        term: "Truth table",
        def: "A table listing every possible combination of truth values for the statements in an expression.",
      },
      {
        term: "Tautology",
        def: "A compound statement that is true for every possible assignment of truth values.",
      },
      {
        term: "Valid argument",
        def: "An argument whose conclusion must be true whenever all of its premises are true.",
      },
    ],
    example: {
      prompt: "Show that the argument p -> q, p, therefore q is valid.",
      steps: [
        "List the rows where both premises p -> q and p are true.",
        "The premise p is true only in rows where p is true.",
        "In those rows, p -> q is true only when q is also true.",
      ],
      answer: "Every row with both premises true also has q true, so the argument is valid.",
    },
    mistake:
      "Calling an argument valid just because its conclusion is true. Validity requires that the premises force the conclusion, even in rows where the premises are false.",
  },
];
