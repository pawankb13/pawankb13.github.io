# The IS-LM Model

### Module 6

Dr. Pawan Ashok Kamble \
Assistant Professor \
Faculty Cabin: F61

---
<!-- layout: agenda -->
## Topics

1. Why IS-LM matters
2. The goods market and the IS curve
3. The money market and the LM curve
4. Equilibrium in the IS-LM model
5. Monetary policy
6. Fiscal policy and crowding out
7. The policy mix
8. From IS-LM to the aggregate demand curve
9. Case: India's policy mix, 2020 to 2026

---
<!-- layout: section -->
# Why IS-LM Matters

Spending sets the interest rate. The interest rate sets spending.

---
## Why Study IS-LM?

### The core model of short-run macroeconomics

**1. Module 4 left out the interest rate**
- The Keynesian cross took investment as fixed.
- In reality, investment falls when the interest rate rises.

**2. Module 5 left out income**
- The money market took income as given.
- In reality, money demand rises when income rises.

**3. IS-LM joins the two**
- It finds the **one** interest rate and the **one** level of output that clear both markets together.

---
## What IS-LM Helps Us Answer

### Questions policymakers face every year

- How does an **RBI rate hike** reach output and jobs?
- Why does a rise in **government spending** raise output by less than the multiplier says?
- When is **monetary policy** strong, and when is it weak?
- Which mix of fiscal and monetary policy suits the economy **today**?
- Where does the **aggregate demand curve** come from?

> John Hicks set out the model in 1937 to explain Keynes's *General Theory*. Central banks and finance ministries still use its logic.

---
<!-- layout: table -->
## How We Build the Model

### One market at a time, then both together

| Step | Market | Unknowns | What we get |
|---|---|---|---|
| **1** | Goods market | $Y$ and $i$ | The **IS curve**: pairs of $i$ and $Y$ that clear the goods market |
| **2** | Money market | $Y$ and $i$ | The **LM curve**: pairs of $i$ and $Y$ that clear the money market |
| **3** | Both markets | $Y$ and $i$ | **Equilibrium**: the one pair on both curves |

> At each step, ask: **which market am I in?** This one habit makes IS-LM easy to follow.

---
## The Structure of the Model

### Two markets, two curves, one equilibrium

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- **IS curve:** the goods market clears. Investment = saving.
- **LM curve:** the money market clears. Liquidity demand = money supply.
- The **interest rate** links money to spending.
- **Income** links spending to money demand.

</div>

<img src="images/structure.svg" alt="Goods market and money market linked by the interest rate and income" style="height: 360px; width: auto; max-width: 60%; flex: none;">

</div>

---
## Key Assumptions

### What we hold fixed in this module

**1. The price level $P$ is fixed**
- Firms supply any output demanded at the given price. We relax this when we derive the AD curve.

**2. A closed economy**
- No exports or imports here. The open economy comes in a later module.

**3. Two assets: money and bonds**
- Money pays no interest. Bonds earn interest $i$.
- When the money market clears, the bond market also clears.

**4. Expected inflation is zero**
- So the nominal and real interest rates are the same.

---
<!-- layout: table -->
## Symbols in Plain Words

### Each symbol and what it means

| Symbol | Meaning |
|---|---|
| $\bar{A}$ | Autonomous spending: spending that does not depend on $Y$ or $i$ |
| $\alpha_G$ | Goods market multiplier: $1 / [1 - c(1 - t)]$ |
| $b$ | Fall in investment when $i$ rises by 1 point |
| $k$ | Rise in money demand when income rises by ₹1 |
| $h$ | Fall in money demand when $i$ rises by 1 point |
| $\gamma$ | Fiscal multiplier in IS-LM, after $i$ adjusts |

> $Y$ is in ₹ crore. $i$ is in percent: $i = 6$ means 6%. **Labels:** 0 marks the start and 1 the result. A prime ($'$) marks a curve or point after a change: $\text{IS} \rightarrow \text{IS}'$, $E \rightarrow E'$.

---
<!-- layout: section -->
# The Goods Market and the IS Curve

Where investment equals saving

---
## Investment and the Interest Rate

### The new link in the goods market

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- Planned Investment: $\boldsymbol{I = \bar{I} - bi}$
- $\bar{I}$ is autonomous investment. $b$ shows how strongly investment reacts to $i$.
- The interest rate is the **cost of borrowing** for a firm. A higher $i$ makes fewer projects profitable.
- Example: $I = 450 - 20i$.
- At $i = 10\%$, $I = 250$. At $i = 5\%$, $I = 350$.

</div>

<img src="images/investment.svg" alt="Investment schedule I = 450 − 20i" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
## Interest Rates Matter in India

### Firms and households respond to the cost of loans

- **Home loans:** a ₹50 lakh loan for 20 years. If the rate rises from **8.5% to 9.0%**, the monthly EMI rises by about **₹1,600**.
- **Firms:** compare the return on a new plant with the cost of a loan. A higher rate drops marginal projects.
- **The RBI's moves:** the repo rate fell from 6.50% to 5.25% in 2025. It rose to 5.50% in October 2026 and to **6.00%** in December 2026. Loan rates follow these moves.

> The interest rate also affects spending on durables such as cars. We include this in $b$.

---
## Aggregate Demand with the Interest Rate

### Build AD from its parts, now with $I = \bar{I} - bi$

$$
\begin{aligned}
AD &= C + I + G \\[4pt]
Y_D &= Y - tY + \overline{TR} && \text{disposable income} \\
C &= \bar{C} + cY_D && \text{households} \\
  &= \bar{C} + c\,\overline{TR} + c(1 - t)Y \\[4pt]
I &= \bar{I} - bi && \text{firms: higher } i \text{, less investment} \\
G &= \bar{G} && \text{government} \\[4pt]
AD &= \bar{C} + c\,\overline{TR} + c(1 - t)Y + \bar{I} - bi + \bar{G} \\
   &= \underbrace{(\bar{C} + c\,\overline{TR} + \bar{I} + \bar{G})}_{\bar{A}\ \text{(autonomous)}} + c(1 - t)Y - bi \\[4pt]
AD &= \bar{A} + c(1 - t)Y - bi
\end{aligned}
$$

> A **higher $i$** lowers AD at every level of income. The goods market clears when $\boldsymbol{Y = AD}$.

---
<!-- layout: activity -->
## Numerical: Aggregate Demand

### The situation

- Autonomous consumption $\bar{C} = 100$ and transfers $\overline{TR} = 50$
- Marginal propensity to consume $c = 0.8$ and tax rate $t = 0.25$
- Investment: $I = 500 - 30i$
- Government purchases: $\bar{G} = 400$

1. Calculate autonomous spending $\bar{A}$.
2. Write the AD equation.
3. Calculate AD when $Y = 2{,}000$ and $i = 6\%$.

---
## Numerical: Aggregate Demand (Solution)

$$
\begin{aligned}
\bar{A} &= \bar{C} + c\,\overline{TR} + \bar{I} + \bar{G} \\
&= 100 + 0.8(50) + 500 + 400 \\
&= \mathbf{1{,}040} \\[6pt]
c(1 - t) &= 0.8(1 - 0.25) = 0.6 \\[6pt]
AD &= \bar{A} + c(1 - t)Y - bi \\
&= \mathbf{1{,}040 + 0.6Y - 30i} \\[6pt]
Y = 2{,}000,\ i = 6: \quad AD &= 1{,}040 + 0.6(2{,}000) - 30(6) \\
&= 1{,}040 + 1{,}200 - 180 = \mathbf{2{,}060}
\end{aligned}
$$

---
## Deriving the IS Curve Graphically

<div style="display: flex; gap: 24px; align-items: center;">

<div style="flex: 1;">

**Example:** $AD = 1{,}200 + 0.5Y - 40i$

**Top: Keynesian cross**
- At $i_1 = 10\%$: $AD = 800 + 0.5Y$. Output is $Y_1 = 1{,}600$ ($E_1$).
- At $i_2 = 5\%$: investment is higher. $AD = 1{,}000 + 0.5Y$. Output is $Y_2 = 2{,}000$ ($E_2$).

**Bottom: IS curve**
- Plot $E_1\ (1{,}600,\ 10\%)$ and $E_2\ (2{,}000,\ 5\%)$.
- Join them: the **IS curve**.

</div>

<img src="images/is-derivation.svg" alt="IS curve derived from the Keynesian cross" style="height: 500px; max-height: 500px; margin: -20px 0 0; width: auto; max-width: 50%; flex: none;">

</div>

---
## The IS Curve: Equation

### Solve $Y = AD$ for $Y$

$$
\begin{aligned}
Y &= AD && \text{goods market clears} \\
Y &= \bar{A} + c(1 - t)Y - bi \\
Y - c(1 - t)Y &= \bar{A} - bi \\
Y\,[1 - c(1 - t)] &= \bar{A} - bi \\
Y &= \frac{1}{1 - c(1 - t)}\,(\bar{A} - bi) \\[6pt]
Y &= \alpha_G(\bar{A} - bi) && \alpha_G = \frac{1}{1 - c(1 - t)}
\end{aligned}
$$

---
## The Slope of the IS Curve

### How much output responds to the interest rate

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- Along IS, a 1-point fall in $i$ raises $Y$ by $\boldsymbol{\alpha_G \times b}$.
- Example: if $\alpha_G = 2$ and $b = 40$, $Y$ rises by $2 \times 40 = \boldsymbol{80}$.
- **Flat IS:** investment reacts strongly to $i$ (large $b$), or the multiplier is large.
- **Steep IS:** small $b$ or a small multiplier.
- A higher tax rate $t$ lowers $\alpha_G$. IS gets steeper.

</div>

<img src="images/is-slope.svg" alt="A flat and a steep IS curve" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
## Shifts in the IS Curve

### A change in autonomous spending shifts IS

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- A rise in $\bar{A}$ shifts IS **right** by $\boldsymbol{\alpha_G \times \Delta\bar{A}}$ at every $i$.
- Example: IS is $Y = 2(1{,}500 - 40i) = 3{,}000 - 80i$.
- Now, if $G$ rises by 100 → ${\Delta\bar{A}}$ rises by 100
- IS moves right by $2 \times 100 = 200$.
- New IS: $Y = 2(1{,}600 - 40i) = 3{,}200 - 80i$.
- **Right shift:** higher $G$, tax cuts, higher transfers, stronger confidence.
- **Left shift:** the reverse.

</div>

<img src="images/is-shift.svg" alt="IS shifts right by the multiplier times the change in autonomous spending" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: activity -->
## Quick Check: Find the IS Curve

### A different economy

- Consumption: $C = 0.75\,Y_D$, with $t = 0.2$
- Investment: $I = 1{,}000 - 40i$
- Government purchases: $G = 600$

1. Find the multiplier $\alpha_G$.
2. Find the equation of the IS curve.
3. What is output on the IS curve when $i = 5\%$?

---
## Quick Check: Solution

### Set $Y = C + I + G$

$$
\begin{aligned}
C &= 0.75(1 - 0.2)Y = 0.6Y \\[6pt]
Y &= C + I + G \\
Y &= 0.6Y + 1{,}000 - 40i + 600 \\
Y &= 0.6Y + 1{,}600 - 40i \\
0.4Y &= 1{,}600 - 40i \\
Y &= \frac{1}{0.4}\,(1{,}600 - 40i) && \alpha_G = \frac{1}{0.4} = \mathbf{2.5} \\
Y &= 2.5(1{,}600 - 40i) \\
Y &= \mathbf{4{,}000 - 100i} && \text{IS curve} \\[6pt]
i = 5: \quad Y &= 4{,}000 - 100(5) = \mathbf{3{,}500}
\end{aligned}
$$

---
<!-- layout: section -->
# The Money Market and the LM Curve

Where money demand equals money supply

---
## The Demand for Money

### From Module 5: people hold money to spend it

$$
L = kY - hi
$$

**1. Income raises money demand ($k$)**
- More income means more spending. People hold more money for transactions.
- Example: if $k = 0.5$, each extra ₹100 of income raises money demand by ₹50.

**2. The interest rate lowers money demand ($h$)**
- Money pays no interest. Bonds do. A higher $i$ raises the **cost of holding money**.
- Example: if $h = 40$, a 1-point rise in $i$ cuts money demand by 40.

> The RBI sets the **nominal** money supply $M$. With $P$ fixed, it also sets **real** money $M/P$.

---
## Deriving the LM Curve Graphically

<img src="images/lm-derivation.svg" alt="LM curve derived from the money market" style="display: block; height: 370px; width: auto; max-width: 100%; margin: 0 auto;">

- **Example:** $L = 0.5Y - 100i$ and $M/P = 600$.
- **Left:** at $Y_1 = 1{,}600$, money demand meets $M/P = 600$ at $i_1 = 2\%$. At $Y_2 = 2{,}000$, demand is higher, so $i_2 = 4\%$.
- **Right:** plot $(1{,}600,\ 2\%)$ and $(2{,}000,\ 4\%)$. Join them: the **LM curve**.

---
## The LM Curve: Equation

### Set money demand equal to real money supply

$$
\begin{aligned}
L &= \frac{M}{P} && \text{money market clears} \\
kY - hi &= \frac{M}{P} \\
hi &= kY - \frac{M}{P} \\
i &= \frac{1}{h}\left(kY - \frac{M}{P}\right) && \text{LM curve}
\end{aligned}
$$

- The curve slopes **up**: higher income raises money demand. With fixed money, $i$ must rise to bring demand back down.

---
## The Slope of the LM Curve

### How much the interest rate responds to income

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- Along LM, a 1-point rise in $i$ goes with a rise in $Y$ of $\boldsymbol{h / k}$.
- Example: if $h = 80$ and $k = 0.4$, $Y$ rises by $80 / 0.4 = \boldsymbol{200}$.
- **Steep LM:** money demand barely reacts to $i$ (small $h$).
- **Flat LM:** money demand reacts strongly to $i$ (large $h$).
- Extremes: $h = 0$ gives a **vertical** LM. A very large $h$ gives a **horizontal** LM.

</div>

<img src="images/lm-slope.svg" alt="A flat and a steep LM curve" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
## Shifts in the LM Curve

### A change in real money shifts LM

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- A rise in $M/P$ shifts LM **right**: at the same $Y$, $i$ is lower.
- Example: $L = 0.25Y - 50i$. At $Y = 4{,}000$, a rise in $M/P$ from 800 to 900 cuts $i$ from 4% to 2%.
- **Right shift:** the RBI adds money, or the price level falls.
- **Left shift:** the RBI drains money, or the price level rises.
- The price-level effect gives us the AD curve later.

</div>

<img src="images/lm-shift.svg" alt="LM shifts right when real money rises" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: activity -->
## Quick Check: Find the LM Curve

### A different economy

- Money demand: $L = 0.2Y - 50i$
- Real money supply: $M/P = 600$

1. Find the equation of the LM curve.
2. What is the interest rate on the LM curve when $Y = 4{,}000$?
3. $M/P$ rises to 700. Find the new LM curve.

---
## Quick Check: Solution

### Set $L = M/P$

$$
\begin{aligned}
0.2Y - 50i &= 600 \\
0.2Y &= 600 + 50i \\
Y &= \frac{600 + 50i}{0.2} \\
Y &= \mathbf{3{,}000 + 250i} && \text{LM curve} \\[6pt]
Y = 4{,}000: \quad 0.2(4{,}000) - 50i &= 600 \\
800 - 50i &= 600 \\
50i &= 200 \\
i &= \mathbf{4\%} \\[6pt]
M/P = 700: \quad 0.2Y &= 700 + 50i \\
Y &= \mathbf{3{,}500 + 250i} && \text{LM shifts right by 500}
\end{aligned}
$$

---
<!-- layout: section -->
# Equilibrium in the IS-LM Model

Both markets clear together

---
## Equilibrium: IS Meets LM

### One interest rate and one level of output

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- $\boldsymbol{E}$ is the only point on both curves.
- At $E$, the goods market clears: $Y = AD$.
- At $E$, the money market clears: $L = M/P$.
- The equilibrium values are $\boldsymbol{i_0}$ and $\boldsymbol{Y_0}$.

</div>

<img src="images/equilibrium.svg" alt="IS and LM intersect at equilibrium E" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: activity -->
## Numerical: Find the Equilibrium

### The situation

- Consumption: $C = 100 + 0.5Y$
- Investment: $I = 400 - 20i$
- Government purchases: $G = 300$
- Money demand: $L = 0.5Y - 40i$
- Real money supply: $M/P = 500$

1. Find the IS curve and the LM curve.
2. Calculate the equilibrium interest rate and output.
3. Calculate investment and consumption, and check that $C + I + G = Y$.

---
## Numerical: Find the Equilibrium (Solution)

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1; min-width: 0; font-size: 0.9em;">

$$
\begin{aligned}
\text{IS:}\quad Y &= 1{,}600 - 40i \\
\text{LM:}\quad Y &= 1{,}000 + 80i \\[6pt]
1{,}600 - 40i &= 1{,}000 + 80i \\
600 &= 120i \\
i &= \mathbf{5\%} \\[6pt]
Y &= 1{,}000 + 80(5) = \mathbf{1{,}400} \\
I &= 400 - 20(5) = \mathbf{300} \\
C &= 100 + 0.5(1{,}400) = 800 \\[6pt]
C + I + G &= 1{,}400 \;\checkmark
\end{aligned}
$$

</div>

<img src="images/equilibrium-num.svg" alt="Equilibrium at i = 5% and Y = 1,400" style="height: 360px; width: auto; max-width: 42%; flex: none;">

</div>

---
## Points Off the Curves

### Every point off $E$ has excess demand or supply

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- **Above IS:** $i$ is too high, so $AD < Y$. Excess supply of goods (**ESG**).
- **Below IS:** excess demand for goods (**EDG**).
- **Above LM:** $i$ is too high, so people want less money than there is. Excess supply of money (**ESM**).
- **Below LM:** excess demand for money (**EDM**).

</div>

<img src="images/off-curves.svg" alt="Four regions around the IS and LM curves" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
## How the Economy Reaches $E$

### The money market is fast. The goods market is slow.

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- At $\boldsymbol{A}$, there is excess supply of money. People buy bonds. Bond prices rise and **$i$ falls fast** to $B$, on LM.
- At $\boldsymbol{B}$, $i$ is low. AD is above output. Firms raise output **slowly**.
- As $Y$ rises, money demand rises. $i$ rises a little.
- The economy moves **up along LM** to $E$.

</div>

<img src="images/adjustment.svg" alt="Adjustment from A down to B on LM, then along LM to E" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
## Reaching $E$ from Every Direction

### Step 1: $i$ jumps to LM. Step 2: $Y$ moves along LM to $E$.

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1; font-size: 0.9em;">

- **Start 1** (above IS and LM): excess supply of money, so $i$ **falls** to LM. There AD $> Y$, so $Y$ **rises**.
- **Start 2** (right of IS, below LM): excess demand for money, so $i$ **rises** to LM. There AD $< Y$, so $Y$ **falls**.
- **Start 3** (below IS and LM): $i$ **rises** to LM. The higher $i$ cuts investment, so AD $< Y$ and $Y$ **falls**.
- **Start 4** (left of IS, above LM): $i$ **falls** to LM. There AD $> Y$, so $Y$ **rises**.
- Every path ends at $E$.

</div>

<img src="images/adjustment-all.svg" alt="Adjustment to E from four starting points: i jumps to LM, then Y moves along LM" style="height: 440px; width: auto; max-width: 52%; flex: none;">

</div>

---
## Start 1: Above IS and LM

### ESG and ESM: $i$ falls first, then $Y$ rises

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1; font-size: 0.9em;">

- **Step 1 (fast).** People hold more money than they want (excess supply of money). They buy bonds, bond prices rise, and **$i$ falls** to LM.
- **Step 2 (slow).** On LM, the point is below IS. The low $i$ pushes AD above $Y$. Stocks fall, so firms **raise output**.
- As $Y$ rises, money demand rises and $i$ creeps up **along LM**.
- The gap between AD and $Y$ shrinks until the economy reaches $E$.

</div>

<img src="images/adjustment-start1.svg" alt="Adjustment to E from start 1, above IS and LM" style="height: 440px; width: auto; max-width: 52%; flex: none;">

</div>

---
## Start 2: Right of IS, Below LM

### ESG and EDM: $i$ rises first, then $Y$ falls

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1; font-size: 0.9em;">

- **Step 1 (fast).** People want more money than exists (excess demand for money). They sell bonds, bond prices fall, and **$i$ rises** to LM.
- **Step 2 (slow).** On LM, the point is above IS. The high $i$ holds AD below $Y$. Unsold stocks pile up, so firms **cut output**.
- As $Y$ falls, money demand falls and $i$ drifts down **along LM**.
- The economy stops at $E$, where AD $= Y$.

</div>

<img src="images/adjustment-start2.svg" alt="Adjustment to E from start 2, right of IS and below LM" style="height: 440px; width: auto; max-width: 52%; flex: none;">

</div>

---
## Start 3: Below IS and LM

### EDG and EDM: $i$ rises first, then $Y$ falls

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1; font-size: 0.9em;">

- **Step 1 (fast).** People want more money than exists. They sell bonds and **$i$ rises** to LM. $Y$ does not change yet.
- **The twist.** The start had excess demand for goods. But the higher $i$ cuts investment, so AD drops **below $Y$**.
- **Step 2 (slow).** Stocks pile up, firms **cut output**, and the economy moves **down along LM** to $E$.

</div>

<img src="images/adjustment-start3.svg" alt="Adjustment to E from start 3, below IS and LM" style="height: 440px; width: auto; max-width: 52%; flex: none;">

</div>

---
## Start 4: Left of IS, Above LM

### EDG and ESM: $i$ falls first, then $Y$ rises

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1; font-size: 0.9em;">

- **Step 1 (fast).** People hold more money than they want. They buy bonds, bond prices rise, and **$i$ falls** to LM.
- **Step 2 (slow).** On LM, the point is below IS. AD is above $Y$, so stocks fall and firms **raise output**.
- As $Y$ rises, money demand rises and $i$ creeps up **along LM**.
- The economy reaches $E$ when AD $= Y$.

</div>

<img src="images/adjustment-start4.svg" alt="Adjustment to E from start 4, left of IS and above LM" style="height: 440px; width: auto; max-width: 52%; flex: none;">

</div>

---
## Equilibrium: The General Solution

### Put the LM curve into the IS curve

**Step 1:** IS: $Y = \alpha_G(\bar{A} - bi)$

**Step 2:** LM: $i = \dfrac{1}{h}\left(kY - \dfrac{M}{P}\right)$

**Step 3:** Substitute: $Y = \alpha_G\left[\bar{A} - \dfrac{b}{h}\left(kY - \dfrac{M}{P}\right)\right]$

**Step 4:** Collect $Y$: $Y\left(1 + \dfrac{\alpha_G\, b\, k}{h}\right) = \alpha_G\bar{A} + \alpha_G\dfrac{b}{h}\dfrac{M}{P}$

**Step 5:** Solve: $Y = \gamma\bar{A} + \gamma\dfrac{b}{h}\dfrac{M}{P}$, where $\gamma = \dfrac{\alpha_G}{1 + \alpha_G\, b\, k / h}$

---
<!-- layout: activity -->
## Numerical: The Two Multipliers

### The situation

- Goods market multiplier: $\alpha_G = 2$
- Investment sensitivity: $b = 40$
- Money demand: $k = 0.5$ and $h = 80$
- Autonomous spending: $\bar{A} = 900$
- Real money supply: $M/P = 300$

1. Calculate the fiscal policy multiplier $\gamma$.
2. Calculate the monetary policy multiplier $\gamma\, b/h$.
3. Calculate equilibrium output $Y$.

---
## Numerical: The Two Multipliers (Solution)

$$
\begin{aligned}
\gamma &= \frac{\alpha_G}{1 + \alpha_G\, b\, k / h} \\
&= \frac{2}{1 + 2 \times 40 \times 0.5 / 80} \\
&= \frac{2}{1 + 0.5} = \frac{2}{1.5} = \mathbf{1.33} \\[6pt]
\gamma\,\frac{b}{h} &= 1.33 \times \frac{40}{80} = 1.33 \times 0.5 = \mathbf{0.67} \\[6pt]
Y &= \gamma\bar{A} + \gamma\,\frac{b}{h}\,\frac{M}{P} \\
&= 1.33(900) + 0.67(300) \\
&= 1{,}200 + 200 = \mathbf{1{,}400}
\end{aligned}
$$

- $\boldsymbol{\gamma}$ is the **fiscal policy multiplier**: the rise in $Y$ for ₹1 of extra $G$.
- $\boldsymbol{\gamma \times b/h}$ is the **monetary policy multiplier**: the rise in $Y$ for ₹1 of extra $M/P$.

> Here $\gamma = 1.33$ is smaller than $\alpha_G = 2$. Extra spending raises $i$, and higher $i$ holds back investment.

---
<!-- layout: section -->
# Monetary Policy

The RBI shifts the LM curve

---
## Monetary Expansion

### More money lowers $i$ and raises $Y$

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- The RBI buys government bonds. $M$ rises. With $P$ fixed, $M/P$ rises.
- LM shifts **right** to $\text{LM}'$.
- At $E$, people hold more money than they want. They buy bonds. Bond prices rise. **$i$ falls.**
- Lower $i$ raises investment and output.
- New equilibrium $E'$: **lower $i$, higher $Y$**.

</div>

<img src="images/monetary-policy.svg" alt="LM shifts right: interest rate falls and output rises" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: steps -->
## The Transmission Mechanism

### Four links from money to output

1. **Real money changes**: the RBI buys bonds and $M/P$ rises
2. **Portfolios adjust**: people buy bonds, bond prices rise and $i$ falls
3. **Spending adjusts**: lower $i$ raises investment and spending on durables
4. **Output adjusts**: higher spending raises output through the multiplier

> If $i$ does not fall (link 2), or spending does not respond to $i$ (link 3), money does not reach output.

---
## The Monetary Policy Multiplier

### How much output rises per unit of real money

$$
\frac{\Delta Y}{\Delta (M/P)} = \gamma\,\frac{b}{h}
$$

**Monetary policy is strong when**
- **$h$ is small:** a small rise in money cuts $i$ a lot (steep LM).
- **$b$ is large:** investment reacts strongly to $i$ (flat IS).
- **$\alpha_G$ is large:** extra investment has a big multiplier effect.

> Example: if $\gamma = 1.5$ and $b/h = 0.8$, then $\gamma \times b/h = \boldsymbol{1.2}$. Each extra ₹1 of real money raises output by ₹1.20.

---
<!-- layout: activity -->
## Numerical: Monetary Expansion

### The situation

- IS curve: $Y = 2{,}000 - 50i$
- Money demand: $L = 0.5Y - 50i$
- Real money supply: $M/P = 700$
- The RBI raises real money supply to $M/P = 775$.

1. Calculate the interest rate and output before the change.
2. Find the new LM curve.
3. Calculate the new interest rate and output.
4. By how much does output rise per ₹1 of extra real money?

---
## Numerical: Monetary Expansion (Solution)

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1; min-width: 0; font-size: 0.85em;">

$$
\begin{aligned}
\text{Old LM:}\quad 0.5Y - 50i = 700 \;\Rightarrow\; Y &= 1{,}400 + 100i \\
2{,}000 - 50i &= 1{,}400 + 100i \\
150i = 600 \;\Rightarrow\; i &= 4\%,\ Y = 1{,}800 \\[6pt]
\text{New LM:}\quad 0.5Y - 50i = 775 \;\Rightarrow\; Y &= \mathbf{1{,}550 + 100i} \\
2{,}000 - 50i &= 1{,}550 + 100i \\
150i = 450 \;\Rightarrow\; i &= \mathbf{3\%} \\
Y &= 2{,}000 - 50(3) = \mathbf{1{,}850} \\[6pt]
\frac{\Delta Y}{\Delta(M/P)} &= \frac{50}{75} = \mathbf{0.67}
\end{aligned}
$$

</div>

<img src="images/monetary-num.svg" alt="Worked problem: LM shifts right, i falls to 3% and Y rises to 1,850" style="height: 370px; width: auto; max-width: 46%; flex: none;">

</div>

---
## Monetary Tightening: RBI, Late 2026

### The repo rate rose from 5.25% to 6.00%

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- CPI inflation reached **6.1%** in October 2026, above the 6% upper limit.
- The MPC raised the repo rate to 5.50% in October. On **4 December 2026**, it raised it by 0.50 points to **6.00%**.
- In IS-LM, **LM shifts left**. $i$ rises from $i_0$ to $i_1$.
- Investment and output fall from $Y_0$ to $Y_1$. Demand pressure on prices eases.

</div>

<img src="images/monetary-tightening.svg" alt="LM shifts left: interest rate rises and output falls" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
## RBI Policy Rate Since 2019

<img src="images/india-repo.svg" alt="RBI repo rate from 2019 to December 2026" style="display: block; height: 370px; width: auto; max-width: 100%; margin: 0 auto;">

- **2019 to 2020:** cuts to 4.00% (slowdown, COVID-19). **2022 to 2023:** hikes to 6.50% (inflation).
- **2025:** cuts to 5.25% (low inflation). **Late 2026:** hikes to 6.00% (inflation above 6%).

---
## Does the RBI Set Money or the Interest Rate?

### A modern reading of the LM curve

- The RBI does not announce a money supply target. It sets the **repo rate**.
- It then supplies whatever liquidity keeps market rates close to the repo rate.
- So the RBI picks a point on the money demand curve. Setting $i$ or setting $M$ are two sides of the same coin.
- In IS-LM, a rate **hike** works like a **left** shift of LM. A rate **cut** works like a **right** shift.

> The conclusions do not change: a rate cut raises investment and output; a rate hike lowers them.

---
## Special Case 1: The Liquidity Trap

### Monetary policy loses its power

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- At a very low $i$, people will hold **any** extra money. LM is **flat**.
- Extra money does not lower $i$. Monetary policy has **no effect** on output.
- Fiscal policy works with **full force**: $i$ does not rise, so there is no crowding out.
- When rates are near zero, they cannot fall much further. Examples: Japan from the late 1990s; the US and Europe after 2008.

</div>

<img src="images/liquidity-trap.svg" alt="Flat LM in a liquidity trap: IS shifts and output rises by the full multiplier" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
## Special Case 2: The Classical Case

### Fiscal policy loses its power

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- Money demand does not react to $i$: $\boldsymbol{h = 0}$.
- LM is **vertical**. Output depends only on money: $M/P = kY$.
- Higher $G$ only raises $i$. Investment falls by the same amount. **Full crowding out.**
- Monetary policy has its **largest** effect on output.
- This is the quantity theory of money from Module 5.

</div>

<img src="images/classical-case.svg" alt="Vertical LM in the classical case: IS shifts and only the interest rate rises" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: section -->
# Fiscal Policy and Crowding Out

The government shifts the IS curve

---
## Fiscal Expansion

### Higher $G$ raises both $Y$ and $i$

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- $G$ rises. IS shifts **right** by $\alpha_G \times \Delta G$.
- At the old $i_0$, output would reach $\boldsymbol{E''}$: the full Module 4 multiplier.
- But higher income raises money demand. With fixed money, **$i$ rises**.
- Higher $i$ cuts investment. The economy ends at $\boldsymbol{E'}$.
- The gap from $Y_1$ to $Y''$ is **crowding out**.

</div>

<img src="images/fiscal-policy.svg" alt="IS shifts right: output and interest rate rise, with crowding out" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: steps -->
## How Crowding Out Works

### Why the multiplier is smaller in IS-LM

1. **$G$ rises**: spending and output start to rise
2. **Money demand rises**: higher income needs more money
3. **Interest rate rises**: the money supply is fixed
4. **Investment falls**: borrowing costs more
5. **Output rises by less**: part of the extra $G$ is offset

> Crowding out happens when fiscal policy **raises the interest rate** and so lowers private spending.

---
## The Fiscal Policy Multiplier

### How much output rises per rupee of extra $G$

$$
\gamma = \frac{\Delta Y}{\Delta G} = \frac{\alpha_G}{1 + \alpha_G\, b\, k / h}
$$

**Fiscal policy is strong when**
- **$h$ is large:** $i$ rises very little (flat LM). In the limit, a liquidity trap.
- **$b$ is small:** investment barely reacts to the higher $i$.
- **$k$ is small:** money demand rises little with income.

> If $b = 0$ or $h$ is very large, $\gamma = \alpha_G$. There is no crowding out. Example: $\alpha_G = 3$, $b = 20$, $k = 0.5$, $h = 60$ give $\gamma = 3 / (1 + 0.5) = 2$.

---
<!-- layout: activity -->
## Numerical: Fiscal Expansion

### The situation

- IS curve: $Y = 2(1{,}000 - 25i)$, so $\alpha_G = 2$
- LM curve: $Y = 1{,}000 + 200i$
- The government raises $G$ by 125.

1. Calculate the interest rate and output before the change.
2. Find the new IS curve.
3. Calculate the new interest rate and output.
4. How much output is crowded out?
5. Calculate the fiscal multiplier $\gamma$.

---
## Numerical: Fiscal Expansion (Solution)

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1; min-width: 0; font-size: 0.85em;">

$$
\begin{aligned}
2{,}000 - 50i &= 1{,}000 + 200i \\
250i = 1{,}000 \;\Rightarrow\; i &= 4\%,\ Y = 1{,}800 \\[6pt]
\text{New IS:}\quad Y &= 2(1{,}125 - 25i) = \mathbf{2{,}250 - 50i} \\
2{,}250 - 50i &= 1{,}000 + 200i \\
250i = 1{,}250 \;\Rightarrow\; i &= \mathbf{5\%},\ Y = \mathbf{2{,}000} \\[6pt]
\text{At } i = 4:\quad Y &= 2{,}250 - 50(4) = 2{,}050 \\
\text{Crowding out} &= 2{,}050 - 2{,}000 = \mathbf{50} \\[6pt]
\gamma = \frac{\Delta Y}{\Delta G} &= \frac{200}{125} = \mathbf{1.6}
\end{aligned}
$$

</div>

<img src="images/worked-fiscal.svg" alt="Worked problem: IS shifts from Y = 2,000 − 50i to Y = 2,250 − 50i" style="height: 370px; width: auto; max-width: 46%; flex: none;">

</div>

---
<!-- layout: table -->
## How Much Crowding Out?

### It depends on the state of the economy

| Situation | LM curve | Crowding out | Fiscal policy |
|---|---|---|---|
| Liquidity trap | Flat | None | Full multiplier $\alpha_G$ |
| Normal case | Upward sloping | Partial | Multiplier $\gamma < \alpha_G$ |
| Classical case | Vertical | Full | No effect on output |
| Full employment | (Next module) | Full, through prices | Raises prices, not output |

> With idle capacity, crowding out is **small**: output can rise without much pressure on rates. Near full capacity, it is **large**.

---
## Monetary Accommodation

### The RBI can stop the rise in interest rates

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- Fiscal expansion shifts IS right.
- The RBI raises money at the same time. LM shifts right.
- $i$ stays at $i_0$. **No crowding out.** Output rises by the full $\alpha_G \times \Delta G$.
- This is also called **monetising** the deficit.
- Risk: near full capacity, it adds to inflation.

</div>

<img src="images/accommodation.svg" alt="IS and LM both shift right so the interest rate stays the same" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: activity -->
## Numerical: Monetary Accommodation

### The situation

- IS curve: $Y = 2.5(1{,}000 - 40i)$
- Money demand: $L = 0.5Y - 100i$
- Real money supply: $M/P = 500$
- The government raises $G$ by 80. The RBI wants to keep $i$ unchanged.

1. Calculate the interest rate and output before the change.
2. Calculate output on the new IS curve at the old interest rate.
3. How much real money does the RBI need to supply?
4. By how much does output rise?

---
## Numerical: Monetary Accommodation (Solution)

$$
\begin{aligned}
\text{IS:}\quad Y &= 2{,}500 - 100i \\
\text{LM:}\quad 0.5Y - 100i = 500 \;\Rightarrow\; Y &= 1{,}000 + 200i \\
2{,}500 - 100i = 1{,}000 + 200i \;\Rightarrow\; i &= 5\%,\ Y = 2{,}000 \\[6pt]
\text{New IS at } i = 5:\quad Y &= 2.5(1{,}080 - 40 \times 5) = \mathbf{2{,}200} \\[6pt]
\frac{M}{P} &= 0.5(2{,}200) - 100(5) = 1{,}100 - 500 = \mathbf{600} \\
\Delta\frac{M}{P} &= 600 - 500 = \mathbf{100} \\[6pt]
\Delta Y &= 2{,}200 - 2{,}000 = \mathbf{200} = 2.5 \times 80 \;\checkmark
\end{aligned}
$$

---
<!-- layout: table -->
## The Composition of Output

### Policies differ in who gets the extra output

| Policy | Interest rate | Consumption | Investment | Output |
|---|---|---|---|---|
| Monetary expansion | Falls | Rises | Rises | Rises |
| Higher $G$ | Rises | Rises | Falls | Rises |
| Income tax cut | Rises | Rises | Falls | Rises |
| Investment subsidy | Rises | Rises | Rises | Rises |

> Want more **investment** for future growth? Use easy money or an investment subsidy. Want more **public goods**? Raise $G$ and accept some crowding out.

---
## The Investment Subsidy

<img src="images/investment-subsidy.svg" alt="An investment subsidy shifts the investment schedule and the IS curve right" style="display: block; height: 350px; width: auto; max-width: 100%; margin: 0 auto;">

- A subsidy pays part of each firm's investment cost. $I$ shifts to $I'$ and IS shifts right.
- $i$ rises from $i_0$ to $i_1$, but investment still rises: $\boldsymbol{I_1 > I_0}$.
- India's PLI schemes reward firms that invest and raise output in chosen sectors.

---
<!-- layout: table -->
## Summary: Monetary and Fiscal Policy

### Both raise output, but they move $i$ in opposite directions

| | Monetary expansion | Fiscal expansion |
|---|---|---|
| Curve that shifts | LM right | IS right |
| Output $Y$ | Rises | Rises |
| Interest rate $i$ | **Falls** | **Rises** |
| Investment | Rises | Falls (crowding out) |
| Strong when | $h$ small, $b$ large | $h$ large, $b$ small |
| Weak when | Liquidity trap | Classical case |

---
<!-- layout: interactive -->
## Interactive: IS-LM and Policy

@[IS-LM: policy and aggregate demand](shared/interactives/is-lm-policy.html)

---
## Using the Interactive

### Four experiments

1. **Fiscal expansion:** set $\Delta G = 150$. The green arrow shows the full multiplier. The gap to $E$ is crowding out.
2. **Monetary expansion:** set $\Delta G = 0$ and raise $\Delta M$. $i$ falls and $Y$ rises.
3. **Accommodation:** set $\Delta G = 150$ and tick **Keep i fixed**. Crowding out disappears.
4. **Policy mix:** raise $G$ and cut $M$ at the same time. Output holds up, but $i$ rises a lot.

> The **Model** box shows the IS and LM equations as you move the sliders. Switch to **Derive AD** to see how the price level traces out the AD curve.

---
<!-- layout: section -->
# The Policy Mix

Using fiscal and monetary policy together

---
## What Is the Policy Mix?

### Two routes to the same output

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- Goal: raise output from $Y_0$ to $Y^*$.
- **Route $E_1$:** fiscal expansion. $i$ rises to $i_1$. Investment is low.
- **Route $E_2$:** monetary expansion. $i$ falls to $i_2$. Investment is high.
- Same output. Different **interest rate** and **composition** of output.
- The **policy mix** is the combination of fiscal and monetary policy.

</div>

<img src="images/policy-mix.svg" alt="Fiscal route E1 with a higher interest rate and monetary route E2 with a lower interest rate" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: table -->
## The Four Policy Mixes

### What happens to $Y$ and $i$

| | **Easy money** (LM right) | **Tight money** (LM left) |
|---|---|---|
| **Easy fiscal** (IS right) | $Y$ rises a lot. $i$ is unclear. | $i$ rises a lot. $Y$ is unclear. |
| **Tight fiscal** (IS left) | $i$ falls a lot. $Y$ is unclear. | $Y$ falls a lot. $i$ is unclear. |

- When both policies push the **same way**, output moves strongly.
- When they push **against** each other, the interest rate moves strongly.

---
## Policy Mix in Action: The US, 1980 to 1984

### Tight money, then easy fiscal policy

**1. Tight money**
- Inflation was near 10%. From October 1979, the Federal Reserve under Paul Volcker cut money growth sharply.

**2. Easy fiscal policy**
- From 1981, the Reagan government cut income taxes and raised defence spending. Investment subsidies for firms also rose.

**3. The result**
- A deep recession in 1982. Unemployment rose to nearly 11% at the end of 1982.
- Inflation fell. Real interest rates rose, as the IS-LM model predicts for this mix.
- The fiscal expansion then drove a long recovery.

---
<!-- layout: table -->
## The US Mix in Numbers

### Real interest rates rose while nominal rates fell

| Per cent | 1980 | 1981 | 1982 | 1983 | 1984 |
|---|---|---|---|---|---|
| Nominal interest rate | 11.5 | 14.0 | 10.7 | 8.6 | 9.6 |
| Real interest rate | 2.0 | 4.0 | 4.5 | 4.5 | 5.2 |
| Full-employment deficit (% of GDP) | 0.4 | 0.0 | 1.1 | 2.1 | 3.0 |
| Unemployment rate | 7.0 | 7.5 | 9.5 | 9.5 | 7.4 |
| Inflation | 9.5 | 10.0 | 6.2 | 4.1 | 4.4 |

> Real interest rate = nominal rate − inflation. Rates are on 3-month Treasury bills. Inflation is the GDP deflator.

---
## Policy Mix in Action: German Unification

### Easy fiscal policy and tight money, 1990 to 1992

<div style="display: flex; gap: 36px; align-items: flex-start;">

<div style="flex: 1;">

- **Easy fiscal policy:** West Germany spent heavily to raise living standards in the East. It did not raise taxes much.
- **Tight money:** the Bundesbank feared inflation. It did not accommodate. Interest rates rose to a 10-year high.
- **Lesson:** like the US in the early 1980s, this mix gave **high interest rates**.

</div>

<div style="flex: 1;">

| Per cent | 1989 | 1990 | 1991 | 1992 |
|---|---|---|---|---|
| GDP growth | 3.8 | 4.5 | 0.9 | 1.8 |
| Inflation | 2.6 | 3.4 | 5.1 | 5.3 |
| Deficit, % of GDP | −0.2 | 1.7 | 2.8 | 3.2 |
| Interest rate | 7.1 | 8.5 | 9.2 | 9.2 |

</div>

</div>

---
<!-- layout: table -->
## India's Policy Mix Since 2020

### Four phases, four mixes

| Phase | Monetary policy | Fiscal policy | IS-LM reading |
|---|---|---|---|
| **2020-21** COVID-19 | Repo cut to 4.00%; large liquidity support | Deficit rose to 9.2% of GDP | IS and LM both right: support output |
| **2022-23** Inflation | Repo raised to 6.50% | Deficit cut from 6.7% to 6.4% | LM left, IS left: cool demand |
| **2025** Low inflation | Repo cut to 5.25% | Income tax relief, GST cuts; deficit 4.4% | LM right, IS right through taxes |
| **2026** Inflation rises | Repo raised to 6.00% (Oct and Dec) | Capex ₹12.2 lakh crore; deficit 4.3% | IS right (capex), LM left (rates) |

---
## India Today: Capex with Tight Money

### The late-2026 mix in the IS-LM diagram

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

- **IS right:** the Budget keeps capital spending high at ₹12.2 lakh crore.
- **LM left:** the RBI raised the repo rate to 6.00% by December 2026.
- Result: **$i$ rises clearly**. The effect on $Y$ is small.
- GDP grew **7.9%** in July to September 2026. Investment (fixed capital formation) grew **10.4%**.
- The mix leans on **public investment** while tight money fights inflation.

</div>

<img src="images/mix-2026.svg" alt="IS shifts right and LM shifts left: the interest rate rises" style="height: 440px; width: auto; max-width: 56%; flex: none;">

</div>

---
<!-- layout: activity -->
## Quick Check: Choose the Mix

### The government wants more private investment but the same output

1. Which way should fiscal policy move?
2. Which way should monetary policy move?
3. Show the result on an IS-LM diagram.
4. What happens to the interest rate and to the composition of output?

---
## Quick Check: Solution

### Tight fiscal policy with easy money

**1. Fiscal policy:** tighten. Cut $G$ or raise taxes. IS shifts **left**.

**2. Monetary policy:** ease. Raise $M$ or cut the repo rate. LM shifts **right**.

**3. Diagram:** choose the shifts so the new IS and LM still meet at $Y_0$.

**4. Result:**
- The interest rate falls.
- Investment rises. Government spending or consumption falls.
- Output is the same, but more of it goes to **investment**.

---
<!-- layout: section -->
# From IS-LM to Aggregate Demand

Let the price level change

---
## Why We Need the AD Curve

### IS-LM holds the price level fixed

- So far, $P$ was fixed. IS-LM gave output for **one** price level.
- But the price level changes. When $P$ changes, $\boldsymbol{M/P}$ changes.
- A change in $M/P$ shifts the LM curve. Output changes.
- The **aggregate demand curve** shows equilibrium output in IS-LM at **each** price level.

> AD: the combinations of $P$ and $Y$ at which the **goods and money markets** both clear.

---
## Deriving the AD Curve Graphically

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

**Top: IS-LM**
- At a high price level $P_1$, real money $M/P$ is low. $\text{LM}(P_1)$ meets IS at $E_1$. Output is $Y_1$.
- At a lower $P_2$, $M/P$ is higher. LM shifts right. Output rises to $Y_2$.

**Bottom: AD curve**
- Plot $(Y_1, P_1)$ and $(Y_2, P_2)$.
- Join them: the **AD curve**. It slopes **down**.

</div>

<img src="images/ad-derivation.svg" alt="AD curve derived from IS-LM" style="height: 470px; width: auto; max-width: 46%; flex: none;">

</div>

---
## The AD Curve: Equation

### Equilibrium output from IS-LM, for any $P$

$$
Y = \gamma\bar{A} + \gamma\,\frac{b}{h}\,\frac{M}{P}
$$

- $P \uparrow \;\rightarrow\; M/P \downarrow \;\rightarrow\; i \uparrow \;\rightarrow\; I \downarrow \;\rightarrow\; Y \downarrow$. So **AD slopes down**.

---
<!-- layout: activity -->
## Numerical: The AD Curve

### The situation

- Fiscal multiplier: $\gamma = 1.5$
- Monetary multiplier: $\gamma\, b/h = 1$
- Autonomous spending: $\bar{A} = 1{,}000$
- Nominal money supply: $M = 600$

1. Write the AD equation.
2. Calculate output when $P = 1$.
3. Calculate output when $P = 1.5$.
4. Does the AD curve slope down?

---
## Numerical: The AD Curve (Solution)

$$
\begin{aligned}
Y &= \gamma\bar{A} + \gamma\,\frac{b}{h}\,\frac{M}{P} \\
&= 1.5(1{,}000) + 1 \times \frac{600}{P} \\
&= \mathbf{1{,}500 + \frac{600}{P}} \\[6pt]
P = 1:\quad Y &= 1{,}500 + 600 = \mathbf{2{,}100} \\
P = 1.5:\quad Y &= 1{,}500 + 400 = \mathbf{1{,}900}
\end{aligned}
$$

- A higher $P$ gives lower $Y$, so the **AD curve slopes down**.

---
## Shifts in the AD Curve

### Any policy that shifts IS or LM shifts AD

<div style="display: flex; gap: 36px; align-items: center;">

<div style="flex: 1;">

**AD shifts right when**
- $\bar{A}$ rises: higher $G$, lower taxes, more confidence (IS right).
- The nominal money supply $M$ rises (LM right).

**AD shifts left when**
- Spending cuts, higher taxes or weaker confidence.
- The RBI tightens.

**Size of the shift:** $\gamma \times \Delta\bar{A}$ for fiscal policy; $\gamma(b/h) \times \Delta(M/P)$ for monetary policy.

</div>

<img src="images/ad-shift.svg" alt="AD shifts right by gamma times the change in autonomous spending" style="height: 440px; width: auto; max-width: 52%; flex: none;">

</div>

---
<!-- layout: takeaways -->
## Recap: From IS-LM to AD

### Three points to remember

- The AD curve shows equilibrium output in IS-LM at each price level.
- A lower $P$ raises real money, lowers $i$ and raises investment and output. So AD slopes down.
- Fiscal and monetary policy shift AD. The next module adds aggregate supply to find $P$ and $Y$ together.

---
<!-- layout: section -->
# Case: India's Policy Mix, 2020 to 2026

Relating the concepts to India's experience

---
<!-- layout: case -->
## Case: Six Years, Four Policy Mixes

### How India's fiscal and monetary policy moved together

**Situation:** Since 2020, India has faced a pandemic, a burst of inflation, a period of low inflation and, in 2026, rising inflation again. Each time, the Government and the RBI chose a different mix.

- Repo rate: 5.15% (early 2020) → 4.00% → 6.50% → 5.25% → 6.00% (December 2026).
- Centre's fiscal deficit: 9.2% of GDP (FY21) → 4.3% (FY27 budget). Capex: ₹12.2 lakh crore (FY27).

**Question:** Use IS-LM to explain each mix and its effect on output and the interest rate.

---
## Case Phase 1: COVID-19, 2020-21

### Both policies easy: IS right, LM right

**What happened**
- The RBI cut the repo rate to 4.00% and injected liquidity. It also bought government bonds.
- The fiscal deficit rose to 9.2% of GDP.

**IS-LM reading**
- IS shifted right with fiscal support. LM shifted right with easy money.
- RBI bond buying kept yields low while the Government borrowed heavily. This is **monetary accommodation**.
- Crowding out was small: private demand was weak and there was spare capacity.

---
## Case Phase 2: Inflation, 2022-23

### Tight money with fiscal consolidation: LM left, IS left

**What happened**
- CPI inflation crossed 7% in 2022. The RBI raised the repo rate from 4.00% to 6.50%.
- The Government cut the deficit from 6.7% (FY22) to 6.4% (FY23) and 5.6% (FY24).

**IS-LM reading**
- LM shifted left: higher $i$, lower interest-sensitive spending.
- IS shifted left a little: lower deficits.
- Both policies pushed the **same way**. AD shifted left and inflation came down to about 4% by 2025.

---
## Case Phases 3 and 4: 2025 and 2026

### From easy money to capex with tight money

**2025: easy money, tax relief**
- Inflation fell well below 4%. The RBI cut the repo rate from 6.50% to 5.25%. LM shifted right.
- Income tax relief and GST rate cuts raised disposable income. IS shifted right.

**2026: capex with tight money**
- Inflation rose to 6.1% in October 2026. The RBI raised the repo rate to 5.50% in October and 6.00% in December. LM shifted left.
- Capex stayed at ₹12.2 lakh crore. IS stayed to the right.
- GDP grew **7.9%** in July to September 2026, after 7.8% in April to June.

---
<!-- layout: table -->
## Case: Linking Concepts to Practice

### What each phase teaches

| Concept | Where we see it in India |
|---|---|
| Monetary transmission | Repo cuts in 2020 and 2025 lowered loan rates and raised credit |
| Crowding out | Small in 2020 (spare capacity); larger when the economy runs near capacity |
| Monetary accommodation | RBI bond buying in 2020-21 kept yields low |
| Composition of output | Capex-led budgets raise public investment; high rates hold back private borrowing |
| Policy mix | Same direction in 2022-23; opposite directions in 2026 |
| AD curve | Each phase shifted AD; prices responded with a lag |

---
<!-- layout: discussion -->
## Discussion: After the December 2026 Hike

### The next MPC meeting is on 3 to 5 February 2027

- Inflation is above 6%. Growth is near 8%. The repo rate is 6.00%.
- Show the October and December hikes on an IS-LM diagram.
- Should the RBI hike again in February, or hold?
- Should the Government slow capex to help the RBI fight inflation? What happens to private investment if it does?

---
<!-- layout: takeaways -->
## Summary

### Key points from this module

- **IS:** goods market clears. Slopes down: a lower $i$ raises investment.
- **LM:** money market clears. Slopes up: higher income raises money demand.
- **Equilibrium:** IS meets LM. One interest rate, one level of output.
- **Monetary expansion:** LM right. $i$ falls, $Y$ rises.
- **Fiscal expansion:** IS right. $i$ and $Y$ rise. Crowding out makes $\gamma$ smaller than $\alpha_G$.
- **Policy mix:** decides output, the interest rate and the share of investment.
- **AD curve:** a lower $P$ raises $M/P$, lowers $i$ and raises $Y$.

---
<!-- layout: references -->
## References

### Textbook and sources

- Dornbusch, R., Fischer, S. and Startz, R. *Macroeconomics*, 11th edition. McGraw Hill.
- Hicks, J. R. (1937). "Mr. Keynes and the 'Classics': A Suggested Interpretation". *Econometrica*, 5(2), 147-159.
- Reserve Bank of India. Monetary Policy Statements, 2020 to December 2026.
- Government of India. Union Budget 2026-27.
- National Statistics Office, MoSPI. Quarterly GDP estimates for Q2 2026-27 (30 November 2026) and CPI releases.

---
<!-- layout: end -->
# Questions?

Dr. Pawan Ashok Kamble
