export const CALC_FAQS = [
  {
    q: 'What lot size should I enter?',
    a: 'Enter the number of units in the lot being presented for inspection, one lot per inspection. If an order is split across several production runs or several factories, run the calculator for each lot separately, because a single plan cannot cover units that were not produced together.',
  },
  {
    q: 'Why does the sample size stop at 2,000 units?',
    a: 'In Table II-A the largest code letter, R, corresponds to a sample of 2,000 units, and lots above 500,000 use that same plan. The standard stops increasing the sample at that point; the acceptance number, not a larger sample, carries the added discrimination.',
  },
  {
    q: 'Can I put the Ac and Re values into a purchase order?',
    a: 'Yes, that is what the table is for. Write the standard, the inspection level, the AQL per defect class and the resulting Ac/Re pair into the contract so both sides read the same numbers. The AQL index alone is not enough, because the same index gives different Ac/Re at different sample sizes.',
  },
  {
    q: 'Does a passing result mean the lot has no defects?',
    a: 'No. Sampling estimates, it does not certify. A pass means the number of defects found in the sample did not reach Re. Defects outside the sample, and defects the inspection scope did not cover, can still reach the buyer, which is why scope and defect definitions belong in the same contract as the AQL.',
  },
]
