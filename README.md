# Global reach of IOC-recognised International Federations

How widespread are the 77 International Federations recognised by the IOC, and does reach explain who is on the Olympic programme?

A short analysis delivered in the two formats a sport organisation works with: a **two-page memo** and a **five-slide presentation**.

| File | What it is |
| --- | --- |
| `memo.docx` / `memo.pdf` | Two-page memo with the findings, one chart and one table |
| `slides.pptx` | Five slides with editable charts and speaker notes |
| `data/federations.csv` | One row per federation: sport, group, member national federations, year founded |
| `analysis.py` | Reproduces every figure quoted in the memo and both charts |
| `output/summary.csv` | Summary by group |
| `tools/` | Scripts that build the memo and the slides |

## Findings

1. **The summer programme is in a different league.** Its federations have a median of 172 member national federations; recognised federations outside the programme have 98. Only chess, karate and lifesaving reach the summer median.
2. **Reach did not decide the LA28 additions.** Baseball and softball, cricket, flag football, lacrosse and squash have a median of 105 members. Ten recognised federations have at least as many as the largest of them (143).
3. **The programme is old.** The median summer federation was founded in 1924, the median recognised federation in 1959.

![Reach by group](figures/reach_by_group.png)

![LA28 additions against recognised federations](figures/la28_vs_recognised.png)

## Groups

| Group | Federations | Notes |
| --- | --- | --- |
| Summer programme | 31 | ASOIF full members plus World Boxing |
| LA28 additional sports | 5 | Proposed by the LA28 Organising Committee |
| Winter programme | 8 | Includes ski mountaineering, which joined the programme at Milano Cortina 2026 |
| Recognised, not on the programme | 33 | ARISF members that are in none of the groups above |

## Run it

```bash
pip install pandas matplotlib
python analysis.py
```

## Source and limits

- Membership tables of ASOIF, the Winter Olympic Federations and ARISF as published on Wikipedia, read in December 2026. The counts are **not yet verified** against each federation's own member list.
- Federations do not count members the same way (associate and provisional members). Where two tables disagreed, the table of the federation's own group was used.
- A member federation says the sport is organised in a country, not how many people practise it.

Next step: verify each count at the source and add the continental spread of members.

Author: Miguel Requena Micó
