# Evidence and Testing

Behavioural Economics for Managers · Module 8

How do you know an intervention worked?

Note:
**The idea in one line.** A change that looks like it worked often did not. The reliable way to know is to compare people who got the change with similar people who did not, chosen by chance.

**Why this module matters.** Modules 3 to 7 gave managers many tools: framing, reference prices, defaults, reminders, social norms and commitment devices. Each one can change behaviour. A manager must still answer a harder question: did this change work here, for our customers, enough to be worth it? Opinions, success stories and before-and-after numbers cannot answer this. A well-designed test can.

**The link to the course.** Module 2 showed that our own judgement is biased. We see what we expect and believe what we want. Testing protects decisions from those same biases.

---

<!-- layout: agenda -->
## Outline

1. Hypotheses with named mechanisms
2. Randomisation
3. Primary and guardrail metrics
4. Effect size against significance
5. Sample size intuition
6. External validity
7. Replication and shrinkage at scale

Note:
The seven topics follow the order of a real test.

**Before the test (1 to 3).** What do you expect to happen and why? How do you choose who gets the change? What will you measure, and what must you not break?

**Reading the result (4 and 5).** Is the effect real, and is it big enough to matter? Did you have enough people to detect it?

**After the test (6 and 7).** Will the result hold for other people, places and times? Why do effects often get smaller when a programme grows?

---

<!-- layout: compare -->
## Did the SMS work?
### A bank starts an SMS reminder before each EMI. On-time repayment rises from 80% to 86%.

|||

### What the bank sees

- Repayment up 6 points
- The SMS was the only new policy
- The team wants a national launch

|||

### What you should ask

- What else changed this quarter?
- Who got the SMS, and why?
- What did similar customers do with no SMS?

Note:
**The short answer: we cannot tell yet.** The rise from 80% to 86% is a **before-and-after comparison**. It shows that repayment rose, but not why.

**Other explanations for the rise.**

- **Season.** Festival bonuses or harvest income may raise repayment anyway.
- **The economy.** Higher incomes or lower inflation help everyone repay.
- **Other bank actions.** A new collections team or safer new loans would also raise repayment.
- **Regression to the mean.** If last quarter was unusually bad, the next one is likely to be better by chance.

**Who received the SMS?** If only customers with registered mobile numbers got it, they may differ from the rest in income or digital use. Any gap could be due to who they are, not to the SMS.

**What would answer the question.** Take customers due to pay in the same months and let chance decide who gets the SMS. Compare repayment in the two groups. Because chance chose the groups, they are alike in everything else. Any difference can be credited to the SMS.

---

<!-- layout: section -->
# Concepts

Seven ideas that make a good test

Note:
The seven concepts are grouped in pairs on the next slides. Each slide gives the definition and the main point a manager needs. The numbers are kept to the level needed to judge whether a test is credible.

---

<!-- layout: compare -->
## Hypotheses and randomisation
### Say what will change and why. Then let chance decide who gets it.

|||

### Hypothesis with a named mechanism

- States the change, the outcome and the size
- Names **why**: a default, a norm, loss aversion

|||

### Randomisation

- Chance decides who gets the change
- Groups are alike in everything else
- Unit: person, store or village

Note:
**A weak hypothesis:** "The new letter will raise payments."

**A strong hypothesis:** "Adding the line 'Nine out of ten people pay their tax on time' to reminder letters will raise on-time payment among late taxpayers by about 1 to 2 percentage points, because people follow a descriptive social norm."

The strong version names the change, the people, the outcome, the size and the mechanism. If the effect appears, we also learn why, and so we know where to use it next.

**Evidence.** Hallsworth, List, Metcalfe and Vlaev (2017) varied reminder letters sent to more than 200,000 late taxpayers in the UK. Within 23 days, a basic norm raised the payment rate by 1.3 percentage points and a UK-specific norm by 2.1 points. More specific norms worked better. Because they varied the message, they learned which mechanism worked.

**Why randomise.** If people choose whether to get the change, or a manager chooses for them, the groups differ in ways that also affect the outcome. Keen customers sign up for new features; good managers volunteer their stores. Chance removes this. With enough people, the two groups are alike in age, income, motivation and everything else, even things we cannot measure.

**The unit of randomisation.** Randomise at the level where the change happens. A new web page can be randomised by customer. A new store layout must be randomised by store, because all customers in a store see the same layout. If people in different groups talk to each other or share a space, randomise larger units so the control group is not affected.

---

<!-- layout: compare -->
## Metrics and effect size
### Measure what you want to move, what you must not break, and how much it moved

|||

### Primary and guardrail metrics

- **Primary:** the one outcome that decides success, fixed in advance
- **Guardrail:** outcomes that must not get worse, such as complaints, cancellations or refunds

|||

### Effect size against significance

- **Significance:** the effect is unlikely to be zero
- **Effect size:** the effect is big enough to matter
- A tiny effect can be significant in a huge sample

Note:
**Primary metric.** Choose one, before the test starts. If you look at twenty metrics after the test, one will look good by chance.

**Guardrail metrics.** A change can raise the primary metric by causing harm elsewhere. A pre-ticked "auto-renew" box may raise renewals but also complaints, refunds and regulatory risk. A pop-up may raise sign-ups but drive customers away. Guardrails catch this.

**Statistical significance.** A p-value below 0.05 says that a difference this large would be unlikely if the change had no effect. It does not say the effect is large or valuable.

**Effect size.** How large the change is, in absolute terms (percentage points) and relative terms (percent). Raising email opens from 20.0% to 20.3% is 0.3 points, or 1.5% in relative terms. With millions of emails it can be highly significant and still too small to matter.

**The manager's rule.** Ask two questions: is it real (significance), and is it worth it (effect size compared with cost)?

---

<!-- layout: callout -->
## Sample size intuition
### Small effects need large samples

> People needed in each group ≈ 16 × p × (1 − p) ÷ d²

Here p is the baseline rate and d is the smallest change you want to detect.

**Example:** baseline sign-up rate p = 0.20. Smallest change worth detecting d = 0.02.

16 × 0.20 × 0.80 = 2.56

d² = 0.02 × 0.02 = 0.0004

2.56 ÷ 0.0004 = 6,400 people in each group

Note:
**The rule.** This is a common rule of thumb for comparing two rates. It gives roughly 80% power at the 5% significance level, which are the usual standards.

**The steps for the example.**

1. Baseline rate: p = 0.20, so 1 − p = 0.80.
2. Multiply: 16 × 0.20 × 0.80 = 2.56.
3. Smallest change worth detecting: d = 0.02 (2 percentage points). Square it: 0.0004.
4. Divide: 2.56 ÷ 0.0004 = 6,400 people in each group, or 12,800 in total.

**The key insight.** The sample size depends on the square of the effect. Halve the effect you want to detect and you need **four times** as many people. To detect a 1-point change, the same test needs 25,600 per group.

**The trap of small tests.** A test on 200 customers can only detect very large effects. If it does find a large effect, be suspicious: small tests often produce large effects by chance, and these rarely survive a bigger test.

---

<!-- layout: compare -->
## External validity and shrinkage at scale
### A result from one place may not travel, and it often shrinks

|||

### External validity

- Will it hold for other people, places and times?
- It travels if the mechanism is the same

|||

### Replication and shrinkage

- Many effects shrink or vanish when repeated
- Big effects from small studies get published
- Plan for a smaller effect at scale

Note:
**External validity.** A WhatsApp reminder in Hindi that raised loan repayment in Lucknow may not work the same way in Chennai, where language, phone use and income patterns differ. Ask whether the mechanism (for example, forgetting) operates in the new setting. If customers in the new city miss payments because they lack cash rather than because they forget, a reminder will do less.

**Replication.** The Open Science Collaboration (2015) repeated 100 published psychology studies. In the original papers, 97% reported significant results. In the repeats, only about 36% did, and the average effect was about half as large.

**Why effects shrink.**

- **Publication bias:** studies with large, significant effects are more likely to be published.
- **Small samples:** small studies produce more extreme results by chance.
- **Effort and attention:** pilots are run by enthusiastic teams; national roll-outs are not.
- **Different people:** early studies often use the most responsive groups.

---

<!-- layout: stat -->
## Evidence: nudges in journals and at scale
### DellaVigna and Linos (2022), 126 trials by two US nudge units, Econometrica

|||

# 8.7 points

Average effect of nudges in academic journal studies

|||

# 1.4 points

Average effect of nudges run by government nudge units

|||

# 23 million

People in the nudge unit trials

Note:
Stefano DellaVigna and Elizabeth Linos, "RCTs to Scale: Comprehensive Evidence from Two Nudge Units", Econometrica (2022).

**The data.** All 126 randomised trials run by two large US nudge units: the Office of Evaluation Sciences in the federal government and the Behavioral Insights Team's North America office. Together they covered about 23 million people. Because the authors had every trial, not only the published ones, there was no selective reporting.

**The findings.** In academic journals, the average nudge raised take-up by 8.7 percentage points, a 33% increase. In nudge unit trials, the average was 1.4 percentage points, an 8% increase. The nudge unit effect was still real and highly significant.

**Why the gap?** Publication bias, made worse by small samples in many academic studies, explains most of it.

**Lessons for managers.** Expect real nudges to have modest effects, around 1 to 2 points at scale. Plan sample sizes for those effects. Value cheapness: a 1.4-point effect at almost no cost can still be worth a lot across millions of people.

---

<!-- layout: section -->
# Case

A/B testing at Microsoft's Bing

Note:
The case shows several concepts of the module working together in one firm.

---

<!-- layout: case -->
## Business case: A/B testing at Microsoft's Bing
### Kohavi and Thomke (2017), Harvard Business Review

**The idea:** In 2012 an engineer suggested a small change to how ad headlines were displayed. It was judged low priority and waited for months.

**The test:** When it was finally run as an A/B test, the new layout raised Bing's revenue by 12%, over USD 100 million a year in the US alone, without hurting user-experience metrics.

**The wider lesson:** Across Microsoft's tests, only about a third of ideas improved the metric they targeted. Experts could not reliably tell in advance which ones would.

Note:
Ron Kohavi and Stefan Thomke, "The Surprising Power of Online Experiments", Harvard Business Review (2017).

**The story.** An employee working on Bing suggested making ad titles longer by combining them with text from the line below. The idea was one of hundreds and waited more than six months. An engineer then built it quickly and ran an A/B test: users were randomly shown the old or the new layout. Within hours, an alert fired because revenue was "too high", which usually signals a bug. It was real. Revenue rose about 12%, over USD 100 million a year in the US.

**How the case links to the concepts.**

- **Randomisation:** users were assigned to the old or new layout by chance, so the revenue gap was caused by the layout.
- **Primary and guardrail metrics:** revenue was the primary metric. User-experience metrics, such as how quickly users found results, were guardrails, so Bing did not simply win by showing more ads.
- **Effect size:** a 12% revenue gain is both significant and large.
- **Sample size:** Bing has millions of users, so even small effects can be detected.
- **Most ideas fail:** about a third of ideas helped, a third did nothing and a third hurt. Expert judgement was a poor guide.

---

<!-- layout: discussion -->
## A branch manager tests a new loan offer on 200 customers. Sign-ups rise from 5% to 9%. She wants a national launch. What do you advise?

Note:
**Advice: do not launch nationally yet. Run a larger, randomised test first.**

**1. Was it randomised?** If the manager chose which customers got the offer, she may have picked those most likely to say yes. Without random assignment, the 4-point gap may not be caused by the offer.

**2. The sample is far too small.** Use the rule: 16 × p × (1 − p) ÷ d².

16 × 0.05 × 0.95 = 0.76

d = 0.04, so d² = 0.0016

0.76 ÷ 0.0016 = 475 per group

She would need about 475 customers in each group just to detect a 4-point effect reliably. With 200 customers in total, chance alone could easily produce a gap this large.

**3. Expect shrinkage.** Small tests that find large effects usually overstate them. A national roll-out, run by less enthusiastic staff, will likely show a smaller effect.

**4. Guardrails.** Did defaults, repayment or complaints get worse? An offer that brings in riskier borrowers can raise sign-ups but lower profit.

**5. External validity.** One branch may not represent other regions.

**Recommendation.** Run a randomised test across several branches with at least a few thousand customers, fix sign-ups as the primary metric and repayment as a guardrail, and budget for a smaller effect.

---

## Exit quiz
### Five questions on the module

| | Question |
|---|---|
| 1 | Why is a before-and-after comparison weak evidence? |
| 2 | Give one primary and one guardrail metric for a test of a pre-ticked auto-renew box. |
| 3 | A result is significant but tiny. Should you launch? Why or why not? |
| 4 | Baseline rate 0.50, smallest change 0.05. How many people are needed in each group? |
| 5 | Why do nudge effects shrink at scale? Give two reasons. |

Note:
Model answers.

**1. Before-and-after comparisons.** They mix the effect of the change with everything else that happened at the same time: season, the economy, prices, other company actions and regression to the mean. They cannot show what would have happened without the change.

**2. Auto-renew box.** Primary metric: renewal rate. Guardrail metrics: complaints, refund requests, cancellations in the following months, or customer satisfaction. A pre-ticked box may raise renewals while customers who did not notice it later complain or leave.

**3. Significant but tiny.** Not necessarily. Significance shows the effect is unlikely to be zero. The decision depends on whether the effect is large enough to cover the cost of the change and any risk. A tiny effect at almost no cost, applied to millions of customers, may be worth it. A tiny effect from an expensive change is not.

**4. Sample size.** Answer: 1,600.

16 × 0.50 × 0.50 = 4

d² = 0.05 × 0.05 = 0.0025

4 ÷ 0.0025 = 1,600 people in each group

**5. Shrinkage at scale.** Any two of: publication bias (large effects are more likely to be published); small samples produce extreme results by chance; pilots are run with more effort and attention than roll-outs; early studies use the most responsive people; the setting at scale differs from the pilot.
