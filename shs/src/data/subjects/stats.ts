import type { Lesson, Subject, Topic } from "../types";

export const subject: Subject = {
  id: "stats",
  name: "Statistics and Probability",
  short: "Stats & Prob",
  grade: "Grade 11",
  blurb: "From dice rolls to z-scores: uncertainty, measured properly.",
  sigil: "SP",
};

export const topics: Topic[] = [
  {
    id: "sp-random",
    subjectId: "stats",
    title: "Random Variables and Probability Distributions",
    grade: 11,
    summary:
      "A random variable turns outcomes into numbers, and its distribution says how likely each number is.",
  },
  {
    id: "sp-normal",
    subjectId: "stats",
    title: "The Normal Distribution",
    grade: 11,
    summary:
      "The bell curve, why it shows up everywhere, and how z-scores turn any normal value into a standard one.",
  },
  {
    id: "sp-sampling",
    subjectId: "stats",
    title: "Sampling and Sampling Distributions",
    grade: 11,
    summary:
      "How to choose a sample that represents the population, and how sample means behave across repeated samples.",
  },
  {
    id: "sp-estimation",
    subjectId: "stats",
    title: "Estimation and Confidence Intervals",
    grade: 11,
    summary:
      "Use one number or a range of numbers to estimate an unknown population value, with a stated level of confidence.",
  },
  {
    id: "sp-hypothesis",
    subjectId: "stats",
    title: "Hypothesis Testing",
    grade: 11,
    summary:
      "Test a claim about a population by asking how surprising the sample would be if the claim were true.",
  },
  {
    id: "sp-correlation",
    subjectId: "stats",
    title: "Correlation and Regression",
    grade: 11,
    summary:
      "Measure how strongly two numerical variables move together, then use one to predict the other.",
  },
  {
    id: "sp-probability",
    subjectId: "stats",
    title: "Probability Rules and the Binomial Distribution",
    grade: 11,
    summary:
      "Combine probabilities without double counting, update with conditionals, and count successes in repeated trials.",
  },
];

export const lessons: Lesson[] = [
  {
    id: "l-sp-random-1",
    subjectId: "stats",
    topicId: "sp-random",
    title: "From Outcomes to Random Variables",
    minutes: 14,
    objectives: [
      "Explain what a random variable is and how it differs from an event.",
      "Classify random variables as discrete or continuous.",
      "Use probability mass and density language correctly.",
    ],
    keyPoints: [
      "A random variable assigns a real number to each outcome of a random experiment, so we can compute with outcomes.",
      "We write the random variable with a capital letter (X) and a particular value with a small letter (x).",
      "A discrete random variable takes separate, countable values such as 0, 1, 2, and 3.",
      "A continuous random variable can take any value in an interval, such as time, height, or weight.",
      "For a discrete variable, P(X = x) is a probability mass, and the masses over all values add to 1.",
      "For a continuous variable, probability is area under a density curve, so P(X = x) is 0 for every single point.",
    ],
    terms: [
      {
        term: "Random variable",
        def: "A function that assigns a numerical value to each outcome of an experiment.",
      },
      {
        term: "Probability mass function",
        def: "A rule giving P(X = x) for each possible value of a discrete random variable.",
      },
      {
        term: "Probability density function",
        def: "A curve whose area over an interval gives the probability that a continuous random variable falls in that interval.",
      },
    ],
    example: {
      prompt:
        "A fair six-sided die is rolled once. Let X be the number showing. Describe X and find P(X >= 5).",
      steps: [
        "X can only be 1, 2, 3, 4, 5, or 6, so X is a discrete random variable.",
        "Because the die is fair, each value has probability 1/6.",
        "P(X >= 5) = P(X = 5) + P(X = 6) = 1/6 + 1/6 = 2/6 = 1/3.",
      ],
      answer: "X is discrete with P(X >= 5) = 1/3, about 0.333.",
    },
    mistake:
      "Treating a continuous variable as if P(X = x) could be positive; for a density curve a single point carries no area, so that probability is 0.",
  },
  {
    id: "l-sp-random-2",
    subjectId: "stats",
    topicId: "sp-random",
    title: "Mean and Variance of a Discrete Random Variable",
    minutes: 16,
    objectives: [
      "Compute the expected value (mean) of a discrete random variable.",
      "Compute variance and standard deviation from a probability distribution.",
      "Interpret the mean as a long-run average rather than a guaranteed value.",
    ],
    keyPoints: [
      "The mean or expected value is mu = sum of x times P(x) over all possible x.",
      "The mean need not be a value the variable can actually take; it is the long-run average per trial.",
      "Variance is sigma^2 = sum of (x - mu)^2 times P(x), the probability-weighted squared distance from the mean.",
      "A shortcut is sigma^2 = E(X^2) - mu^2, where E(X^2) = sum of x^2 times P(x).",
      "Standard deviation is sigma = sqrt(sigma^2) and is measured in the same units as X.",
      "A larger variance means outcomes are more spread out around the mean.",
    ],
    terms: [
      {
        term: "Expected value",
        def: "The probability-weighted average of a random variable, written E(X) or mu.",
      },
      {
        term: "Variance",
        def: "The probability-weighted average of the squared deviations from the mean, written sigma^2.",
      },
      {
        term: "Standard deviation",
        def: "The square root of the variance, giving spread in the original units of the variable.",
      },
    ],
    example: {
      prompt:
        "X takes the values 0, 1, 2, and 3 with probabilities 0.1, 0.3, 0.4, and 0.2. Find the mean, variance, and standard deviation.",
      steps: [
        "mu = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 0 + 0.3 + 0.8 + 0.6 = 1.7.",
        "E(X^2) = 0(0.1) + 1(0.3) + 4(0.4) + 9(0.2) = 0.3 + 1.6 + 1.8 = 3.7.",
        "sigma^2 = 3.7 - 1.7^2 = 3.7 - 2.89 = 0.81, so sigma = sqrt(0.81) = 0.9.",
      ],
      answer: "Mean 1.7, variance 0.81, standard deviation 0.9.",
    },
    mistake:
      "Averaging the possible values without their probabilities; each value must be weighted by how often it occurs.",
  },
  {
    id: "l-sp-normal-1",
    subjectId: "stats",
    topicId: "sp-normal",
    title: "The Bell Curve and the Empirical Rule",
    minutes: 14,
    objectives: [
      "Describe the shape and key properties of a normal distribution.",
      "Sketch a normal curve given its mean and standard deviation.",
      "Apply the empirical rule to find approximate areas.",
    ],
    keyPoints: [
      "A normal distribution is symmetric, single-peaked, and bell-shaped, and it is fixed by its mean mu and standard deviation sigma.",
      "The mean, median, and mode all sit at the center of the curve.",
      "The total area under the curve is 1, and the curve approaches but never touches the horizontal axis.",
      "The curve changes from concave down to concave up at mu - sigma and mu + sigma.",
      "The empirical rule says about 68% of values lie within 1 sigma of mu, about 95% within 2 sigma, and about 99.7% within 3 sigma.",
      "Because the distribution is continuous, probabilities are areas, and P(X = x) = 0 for any single x.",
    ],
    terms: [
      {
        term: "Normal distribution",
        def: "A continuous, symmetric, bell-shaped probability distribution determined by its mean and standard deviation.",
      },
      {
        term: "Empirical rule",
        def: "The 68-95-99.7 guideline for the percent of normal values within 1, 2, and 3 standard deviations of the mean.",
      },
      {
        term: "Inflection point",
        def: "A point where the curve changes concavity, located one standard deviation from the mean on each side.",
      },
    ],
    example: {
      prompt:
        "Exam scores are approximately normal with mean 80 and standard deviation 5. Use the empirical rule to describe the scores.",
      steps: [
        "One standard deviation from the mean gives 75 to 85, so about 68% of scores fall there.",
        "Two standard deviations give 70 to 90, so about 95% of scores fall there.",
        "Scores above 90 are in the upper tail beyond 2 standard deviations, so about (100% - 95%)/2 = 2.5% score above 90.",
      ],
      answer:
        "About 68% score between 75 and 85, about 95% between 70 and 90, and about 2.5% score above 90.",
    },
    mistake:
      "Applying the empirical rule to any data set; the 68-95-99.7 numbers describe an approximately normal distribution, not a skewed one.",
  },
  {
    id: "l-sp-normal-2",
    subjectId: "stats",
    topicId: "sp-normal",
    title: "z-Scores and Standard Normal Areas",
    minutes: 16,
    objectives: [
      "Convert a normal value to a z-score and explain what it means.",
      "Use the standard normal table to find areas to the left of a z-score.",
      "Find probabilities for intervals and for 'greater than' statements.",
    ],
    keyPoints: [
      "A z-score is the number of standard deviations a value lies from the mean: z = (x - mu) / sigma.",
      "The standard normal distribution has mean 0 and standard deviation 1, written N(0, 1).",
      "A positive z means the value is above the mean; a negative z means it is below the mean.",
      "The standard normal table usually gives the area to the left of z, that is P(Z < z).",
      "For 'greater than', subtract the table area from 1; for a between interval, subtract the smaller area from the larger.",
      "The same z-score lets you compare values from distributions with different means and spreads.",
    ],
    terms: [
      {
        term: "Standard normal distribution",
        def: "The normal distribution with mean 0 and standard deviation 1.",
      },
      {
        term: "z-score",
        def: "The signed number of standard deviations a value lies from the mean, z = (x - mu) / sigma.",
      },
      {
        term: "Standard normal table",
        def: "A table of cumulative areas to the left of z-scores under the standard normal curve.",
      },
    ],
    example: {
      prompt:
        "Scores are normally distributed with mean 50 and standard deviation 10. Find P(X < 65).",
      steps: [
        "Convert to a z-score: z = (65 - 50) / 10 = 1.5.",
        "The table gives the area to the left of z = 1.5 as 0.9332.",
        "So P(X < 65) = P(Z < 1.5) = 0.9332.",
      ],
      answer: "About 0.9332, or 93.32% of scores are below 65.",
    },
    mistake:
      "Using the table area directly for a 'greater than' probability; for P(X > 65) you must compute 1 - 0.9332 = 0.0668.",
  },
  {
    id: "l-sp-sampling-1",
    subjectId: "stats",
    topicId: "sp-sampling",
    title: "Choosing a Sample Without Fooling Yourself",
    minutes: 15,
    objectives: [
      "Distinguish population, sample, parameter, and statistic.",
      "Describe common probability sampling methods.",
      "Identify sources of bias in a sampling plan.",
    ],
    keyPoints: [
      "A population is the whole group of interest; a sample is the part we actually measure.",
      "A parameter describes the population (mu, sigma, p); a statistic describes the sample (x-bar, s, p-hat).",
      "Simple random sampling gives every individual and every group of size n the same chance of selection.",
      "Systematic sampling picks every k-th item from a list; stratified sampling samples within each subgroup; cluster sampling selects whole groups.",
      "Convenience and voluntary response samples over-represent people who are easy to reach or feel strongly, and an incomplete sampling frame causes undercoverage bias.",
      "A larger sample reduces random variation but does not remove bias built into the selection method.",
    ],
    terms: [
      {
        term: "Parameter",
        def: "A numerical summary of a population, such as the population mean mu.",
      },
      {
        term: "Statistic",
        def: "A numerical summary computed from sample data, such as the sample mean x-bar.",
      },
      {
        term: "Stratified sampling",
        def: "Dividing the population into homogeneous groups, then taking a random sample from each group.",
      },
    ],
    example: {
      prompt:
        "A school has 1200 students, and 300 of them are in Grade 11. A proportional stratified sample of 60 students is chosen. How many Grade 11 students should be in the sample?",
      steps: [
        "Find the fraction of the population in Grade 11: 300 / 1200 = 0.25.",
        "Apply that fraction to the sample size: 0.25 x 60 = 15.",
      ],
      answer: "15 Grade 11 students, so each stratum keeps its share of the population.",
    },
    mistake:
      "Believing a huge sample fixes a biased method; a million voluntary responses still over-represent people who chose to answer.",
  },
  {
    id: "l-sp-sampling-2",
    subjectId: "stats",
    topicId: "sp-sampling",
    title: "The Sampling Distribution of the Mean and the CLT",
    minutes: 18,
    objectives: [
      "Describe the sampling distribution of the sample mean.",
      "Compute and interpret the standard error of the mean.",
      "Apply the central limit theorem to find probabilities about x-bar.",
    ],
    keyPoints: [
      "The sampling distribution of x-bar is the distribution of sample means from all possible samples of size n.",
      "Its mean equals the population mean: mu_xbar = mu, so x-bar is an unbiased estimator.",
      "Its standard deviation is the standard error: sigma_xbar = sigma / sqrt(n).",
      "Standard error shrinks as n grows, but only by the square root of n: quadrupling n halves the standard error.",
      "The central limit theorem says that for large n (often n >= 30), the sampling distribution of x-bar is approximately normal regardless of the population shape.",
      "If the population is already normal, the sampling distribution of x-bar is exactly normal for every sample size.",
    ],
    terms: [
      {
        term: "Sampling distribution",
        def: "The probability distribution of a statistic over all possible samples of a fixed size.",
      },
      {
        term: "Standard error",
        def: "The standard deviation of a statistic's sampling distribution; for the mean it is sigma / sqrt(n).",
      },
      {
        term: "Central limit theorem",
        def: "The result that sample means become approximately normally distributed as the sample size grows.",
      },
    ],
    example: {
      prompt:
        "A population has mean 100 and standard deviation 15. A sample of 25 is taken. Find the standard error and P(x-bar > 106).",
      steps: [
        "Standard error: sigma_xbar = 15 / sqrt(25) = 15 / 5 = 3.",
        "Convert to a z-score: z = (106 - 100) / 3 = 2.",
        "P(Z > 2) = 1 - 0.9772 = 0.0228.",
      ],
      answer: "The standard error is 3, and P(x-bar > 106) is about 0.0228.",
    },
    mistake:
      "Dividing the standard deviation by n instead of sqrt(n); with n = 25 the standard error is 15/5 = 3, not 0.6.",
  },
  {
    id: "l-sp-estimation-1",
    subjectId: "stats",
    topicId: "sp-estimation",
    title: "Point Estimates and Margin of Error",
    minutes: 15,
    objectives: [
      "Distinguish point estimates from interval estimates.",
      "Compute a margin of error when the population standard deviation is known.",
      "Interpret a confidence interval correctly.",
    ],
    keyPoints: [
      "A point estimate is a single number, such as x-bar for mu or p-hat for p.",
      "An interval estimate adds and subtracts a margin of error from the point estimate.",
      "For a mean with known sigma, the margin of error is z_(alpha/2) times sigma / sqrt(n).",
      "Common critical values are 1.645 for 90%, 1.96 for 95%, and 2.576 for 99% confidence.",
      "Raising the confidence level makes the interval wider; increasing n makes it narrower.",
      "The confidence level describes the method: in repeated sampling, that percent of intervals built this way would capture the true parameter.",
    ],
    terms: [
      {
        term: "Point estimate",
        def: "A single sample value used to estimate an unknown population parameter.",
      },
      {
        term: "Confidence interval",
        def: "A range of values, built from sample data, that is likely to contain the population parameter.",
      },
      {
        term: "Margin of error",
        def: "The half-width of a confidence interval, showing how far the estimate may reasonably be off.",
      },
    ],
    example: {
      prompt:
        "A sample of 64 students has mean score 72. The population standard deviation is 8. Build a 95% confidence interval for the population mean.",
      steps: [
        "Standard error: 8 / sqrt(64) = 8 / 8 = 1.",
        "Margin of error: 1.96 x 1 = 1.96.",
        "Interval: 72 - 1.96 to 72 + 1.96, which is 70.04 to 73.96.",
      ],
      answer: "The 95% confidence interval is (70.04, 73.96).",
    },
    mistake:
      "Saying there is a 95% chance the true mean lies in this particular interval; the confidence is in the repeated-sampling method, not in one fixed interval.",
  },
  {
    id: "l-sp-estimation-2",
    subjectId: "stats",
    topicId: "sp-estimation",
    title: "Confidence Intervals for Means and Proportions",
    minutes: 18,
    objectives: [
      "Build a confidence interval for a mean when sigma is unknown using the t distribution.",
      "Build and interpret a confidence interval for a population proportion.",
      "Choose the sample size needed for a target margin of error.",
    ],
    keyPoints: [
      "When sigma is unknown and the sample is small, use s and the t distribution with n - 1 degrees of freedom.",
      "The t distribution is symmetric and bell-shaped but has heavier tails than the normal curve.",
      "For a proportion, the interval is p-hat plus or minus z times sqrt(p-hat(1 - p-hat) / n).",
      "The normal approximation for a proportion is reasonable when n p-hat and n(1 - p-hat) are both at least 5.",
      "The required sample size for a mean is n = (z sigma / E)^2, rounded up to the next whole number.",
      "A wider interval gives more confidence but less precision; a larger sample gives both precision and confidence.",
    ],
    terms: [
      {
        term: "t distribution",
        def: "A symmetric bell-shaped distribution with heavier tails than the normal, used when sigma is unknown.",
      },
      {
        term: "Degrees of freedom",
        def: "A number, n - 1 for a one-sample t interval, that fixes the shape of the t distribution.",
      },
      {
        term: "Sample proportion",
        def: "The fraction of successes in a sample, p-hat = x / n, used to estimate the population proportion p.",
      },
    ],
    example: {
      prompt:
        "In a sample of 200 voters, 120 support a proposal. Build a 95% confidence interval for the population proportion.",
      steps: [
        "p-hat = 120 / 200 = 0.60, and 1 - p-hat = 0.40.",
        "Standard error: sqrt(0.60 x 0.40 / 200) = sqrt(0.0012), about 0.0346.",
        "Margin of error: 1.96 x 0.0346, about 0.0679, so the interval is 0.60 plus or minus 0.0679.",
      ],
      answer: "The 95% interval is about (0.532, 0.668), or 53.2% to 66.8%.",
    },
    mistake:
      "Using z with s for a small sample; when sigma is unknown and n is small, the t distribution with n - 1 degrees of freedom is the correct choice.",
  },
  {
    id: "l-sp-hypothesis-1",
    subjectId: "stats",
    topicId: "sp-hypothesis",
    title: "Null, Alternative, and the Two Kinds of Error",
    minutes: 16,
    objectives: [
      "Write null and alternative hypotheses for a claim about a mean or proportion.",
      "Distinguish Type I and Type II errors.",
      "Interpret the level of significance and a p-value.",
    ],
    keyPoints: [
      "The null hypothesis H0 states no change or no effect and always contains an equality such as mu = 500.",
      "The alternative hypothesis Ha is the claim we hope to support and uses <, >, or not equal.",
      "A Type I error is rejecting a true H0; its probability is alpha, the level of significance.",
      "A Type II error is failing to reject a false H0; its probability is beta.",
      "The p-value is the probability of getting a result at least as extreme as the sample, assuming H0 is true.",
      "Reject H0 when p <= alpha; otherwise fail to reject H0, and never say we proved H0 true.",
    ],
    terms: [
      {
        term: "Null hypothesis",
        def: "The default claim of no effect or no change, written H0, that includes an equality.",
      },
      {
        term: "Level of significance",
        def: "The chosen probability alpha of making a Type I error, often 0.05.",
      },
      {
        term: "Type I error",
        def: "Rejecting a null hypothesis that is actually true.",
      },
    ],
    example: {
      prompt:
        "A company claims its bags contain 500 g on average. A consumer group suspects the bags are lighter. Write the hypotheses and describe a Type I error.",
      steps: [
        "The default is that the claim is correct: H0: mu = 500 g.",
        "The suspicion is that bags are lighter: Ha: mu < 500 g.",
        "A Type I error would be rejecting H0 and announcing that bags are underfilled when the true mean really is 500 g.",
      ],
      answer: "H0: mu = 500 versus Ha: mu < 500, with a Type I error being a false alarm about underfilling.",
    },
    mistake:
      "Saying 'accept H0' after a large p-value; the correct conclusion is 'fail to reject H0', because the test has not proven the null claim.",
  },
  {
    id: "l-sp-hypothesis-2",
    subjectId: "stats",
    topicId: "sp-hypothesis",
    title: "Running a z-Test or t-Test",
    minutes: 18,
    objectives: [
      "Compute a z or t test statistic for a population mean.",
      "Compare a test statistic with a critical value and make a decision.",
      "State a conclusion in the context of the problem.",
    ],
    keyPoints: [
      "The test statistic measures how many standard errors the sample mean lies from the claimed mean.",
      "Use z = (x-bar - mu0) / (sigma / sqrt(n)) when sigma is known and conditions are met.",
      "Use t = (x-bar - mu0) / (s / sqrt(n)) with n - 1 degrees of freedom when sigma is unknown.",
      "For a one-tailed test at alpha = 0.05, the critical z is about 1.645; for two-tailed it is about 1.96.",
      "Reject H0 when the test statistic falls in the rejection region beyond the critical value.",
      "The conclusion should mention the evidence and the original claim, not just the word 'reject'.",
    ],
    terms: [
      {
        term: "Test statistic",
        def: "A value computed from the sample that measures how far the sample result is from the null value in standard error units.",
      },
      {
        term: "Critical value",
        def: "The boundary that separates the rejection region from the non-rejection region.",
      },
      {
        term: "Rejection region",
        def: "The set of test statistic values for which the null hypothesis is rejected.",
      },
    ],
    example: {
      prompt:
        "Test H0: mu = 50 against Ha: mu > 50 using x-bar = 53, s = 6, and n = 16, at alpha = 0.05 with critical t = 1.753.",
      steps: [
        "Standard error: s / sqrt(n) = 6 / 4 = 1.5.",
        "Test statistic: t = (53 - 50) / 1.5 = 3 / 1.5 = 2.0.",
        "Compare: 2.0 > 1.753, so the statistic lies in the rejection region.",
      ],
      answer: "Reject H0; the sample gives significant evidence that mu is greater than 50.",
    },
    mistake:
      "Using a two-tailed critical value for a one-tailed test, or forgetting to check that the sample is random and roughly normal before trusting the test.",
  },
  {
    id: "l-sp-correlation-1",
    subjectId: "stats",
    topicId: "sp-correlation",
    title: "Scatterplots and the Pearson Correlation Coefficient",
    minutes: 15,
    objectives: [
      "Read direction, form, and strength from a scatterplot.",
      "Compute and interpret the Pearson correlation coefficient r.",
      "Explain why correlation does not prove causation.",
    ],
    keyPoints: [
      "A scatterplot puts the explanatory variable on the x-axis and the response variable on the y-axis.",
      "Pearson r measures the strength and direction of a linear relationship and always lies between -1 and 1.",
      "The sign of r gives the direction; the absolute value gives the strength, with values near 1 being strong.",
      "An r near 0 means little or no linear relationship, but a strong curved relationship can still exist.",
      "The square of r is the proportion of variation in y explained by a linear model in x.",
      "Correlation is not causation; a lurking variable can drive both variables, and outliers can pull r a lot.",
    ],
    terms: [
      {
        term: "Scatterplot",
        def: "A graph of paired numerical data that shows the relationship between two variables.",
      },
      {
        term: "Pearson correlation coefficient",
        def: "A number between -1 and 1 measuring the strength and direction of a linear relationship.",
      },
      {
        term: "Lurking variable",
        def: "A variable not measured in the study that affects both variables and can create a misleading association.",
      },
    ],
    example: {
      prompt:
        "A study finds r = -0.82 between hours of screen time and test score. Interpret r and r^2.",
      steps: [
        "The negative sign means that as screen time rises, scores tend to fall.",
        "The size 0.82 is close to 1, so the negative linear relationship is strong.",
        "r^2 = (-0.82)^2 = 0.6724, so about 67% of the variation in scores is explained by the linear model.",
      ],
      answer: "A strong negative linear relationship, with about 67% of the variation in scores explained.",
    },
    mistake:
      "Saying r = 0.9 means 90% of the variation is explained; that is r^2 = 0.81, or 81%.",
  },
  {
    id: "l-sp-correlation-2",
    subjectId: "stats",
    topicId: "sp-correlation",
    title: "The Regression Line and Making Predictions",
    minutes: 17,
    objectives: [
      "Interpret the slope and intercept of a least-squares regression line.",
      "Compute a predicted value and a predicted change.",
      "Recognize the dangers of extrapolation.",
    ],
    keyPoints: [
      "The least-squares regression line is y-hat = a + bx, where y-hat is the predicted response.",
      "The slope is b = r times (s_y / s_x) and gives the predicted change in y for a 1-unit increase in x.",
      "The intercept is a = y-bar - b(x-bar), the predicted y when x equals 0.",
      "The line always passes through the point (x-bar, y-bar).",
      "The coefficient of determination r^2 is the fraction of variation in y explained by the regression on x.",
      "Extrapolation means predicting outside the observed range of x, where the linear pattern may no longer hold.",
    ],
    terms: [
      {
        term: "Regression line",
        def: "The line that minimizes the sum of squared vertical distances from the data points, used for prediction.",
      },
      {
        term: "Slope",
        def: "The predicted change in the response variable for a one-unit increase in the explanatory variable.",
      },
      {
        term: "Coefficient of determination",
        def: "r^2, the proportion of variation in the response explained by the regression line.",
      },
    ],
    example: {
      prompt:
        "For a data set, x-bar = 10, y-bar = 50, s_x = 2, s_y = 5, and r = 0.8. Find the regression line and predict y when x = 12.",
      steps: [
        "Slope: b = r(s_y / s_x) = 0.8(5/2) = 0.8(2.5) = 2.",
        "Intercept: a = y-bar - b(x-bar) = 50 - 2(10) = 30.",
        "Prediction: y-hat = 30 + 2(12) = 54.",
      ],
      answer: "The line is y-hat = 30 + 2x, and the predicted y at x = 12 is 54.",
    },
    mistake:
      "Trusting a prediction far outside the range of x used to build the line; the straight-line pattern often breaks down there.",
  },
  {
    id: "l-sp-probability-1",
    subjectId: "stats",
    topicId: "sp-probability",
    title: "Addition, Multiplication, and Conditional Probability",
    minutes: 16,
    objectives: [
      "Apply the addition rule for unions of events.",
      "Apply the multiplication rule and compute conditional probabilities.",
      "Test whether two events are independent.",
    ],
    keyPoints: [
      "The addition rule is P(A or B) = P(A) + P(B) - P(A and B), subtracting the overlap so it is not counted twice.",
      "If A and B are mutually exclusive, they cannot occur together, so P(A and B) = 0.",
      "The complement rule says P(not A) = 1 - P(A).",
      "The conditional probability of B given A is P(B|A) = P(A and B) / P(A), provided P(A) > 0.",
      "The multiplication rule rearranges this: P(A and B) = P(A) times P(B|A).",
      "Events are independent when P(B|A) = P(B), which makes P(A and B) = P(A)P(B).",
    ],
    terms: [
      {
        term: "Mutually exclusive events",
        def: "Events that cannot happen at the same time, so their joint probability is 0.",
      },
      {
        term: "Conditional probability",
        def: "The probability of one event given that another event has occurred, written P(B|A).",
      },
      {
        term: "Independent events",
        def: "Events where the occurrence of one does not change the probability of the other.",
      },
    ],
    example: {
      prompt:
        "Suppose P(A) = 0.5, P(B) = 0.4, and P(A and B) = 0.2. Find P(A or B) and decide whether A and B are independent.",
      steps: [
        "P(A or B) = 0.5 + 0.4 - 0.2 = 0.7.",
        "P(B|A) = P(A and B) / P(A) = 0.2 / 0.5 = 0.4.",
        "Since P(B|A) = 0.4 = P(B), the events are independent.",
      ],
      answer: "P(A or B) = 0.7, and A and B are independent.",
    },
    mistake:
      "Adding P(A) + P(B) for events that can happen together, which double counts the overlap.",
  },
  {
    id: "l-sp-probability-2",
    subjectId: "stats",
    topicId: "sp-probability",
    title: "The Binomial Distribution",
    minutes: 15,
    objectives: [
      "Check whether a setting is a binomial experiment.",
      "Compute binomial probabilities with the formula.",
      "Find the mean and standard deviation of a binomial count.",
    ],
    keyPoints: [
      "A binomial experiment has a fixed number n of trials, two outcomes per trial, a constant success probability p, and independent trials.",
      "The count X of successes has P(X = k) = C(n, k) times p^k times (1 - p)^(n - k).",
      "The binomial coefficient C(n, k) = n! / (k!(n - k)!) counts the ways to arrange k successes among n trials.",
      "The mean of a binomial count is mu = np.",
      "The variance is sigma^2 = np(1 - p), so the standard deviation is sqrt(np(1 - p)).",
      "For 'at least' or 'at most' probabilities, add the probabilities of the individual counts in the range.",
    ],
    terms: [
      {
        term: "Binomial experiment",
        def: "A fixed number of independent trials with two outcomes and the same success probability each time.",
      },
      {
        term: "Binomial coefficient",
        def: "C(n, k), the number of ways to choose k successes from n trials.",
      },
      {
        term: "Binomial probability distribution",
        def: "The distribution giving P(X = k) for each possible number of successes in a binomial experiment.",
      },
    ],
    example: {
      prompt:
        "A free-throw shooter makes each shot with probability 0.2. She takes 5 independent shots. Find P(X = 2).",
      steps: [
        "Check binomial conditions: n = 5 fixed, two outcomes, p = 0.2 constant, shots independent.",
        "Use P(X = 2) = C(5, 2)(0.2)^2(0.8)^3.",
        "Compute: C(5, 2) = 10, so P(X = 2) = 10(0.04)(0.512) = 0.2048.",
      ],
      answer: "P(X = 2) = 0.2048, about 20.5%.",
    },
    mistake:
      "Using the binomial formula when trials are not independent, such as drawing cards without replacement so that p changes each time.",
  },
];
