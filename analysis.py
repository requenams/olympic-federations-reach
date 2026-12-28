"""Global reach of IOC-recognised International Federations.

Reads data/federations.csv, prints the figures quoted in the memo,
writes output/summary.csv and the two charts in figures/.
Run: python analysis.py
"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd

ROOT = Path(__file__).parent
ORDER = ["Summer core", "LA28 additional", "Winter", "Recognised"]
LABEL = {
    "Summer core": "Summer programme (31)",
    "LA28 additional": "LA28 additional sports (5)",
    "Winter": "Winter programme (8)",
    "Recognised": "Recognised, not on the programme (33)",
}
COLOR = {"Summer core": "#257de0", "LA28 additional": "#f47230",
         "Winter": "#00b894", "Recognised": "#f2a600"}
INK, MUTED, GRID = "#191919", "#666666", "#e6e6e6"


def load() -> pd.DataFrame:
    return pd.read_csv(ROOT / "data" / "federations.csv")


def summary(d: pd.DataFrame) -> pd.DataFrame:
    g = d.groupby("group")
    out = pd.DataFrame({
        "federations": g.size(),
        "median_members": g.members.median(),
        "min_members": g.members.min(),
        "max_members": g.members.max(),
        "median_founded": g.founded.median(),
        "share_founded_before_1950": g.apply(lambda x: (x.founded < 1950).mean()).round(2),
    }).loc[ORDER]
    return out


def headline(d: pd.DataFrame) -> dict:
    core = d[d.group == "Summer core"]
    la = d[d.group == "LA28 additional"]
    rec = d[d.group == "Recognised"]
    return {
        "smallest_core": int(core.members.min()),
        "recognised_at_or_above_smallest_core": int((rec.members >= core.members.min()).sum()),
        "largest_la28": int(la.members.max()),
        "recognised_at_or_above_largest_la28": int((rec.members >= la.members.max()).sum()),
        "recognised_at_or_above_core_median": int((rec.members >= core.members.median()).sum()),
        "core_below_karate": int((core.members < 200).sum()),
    }


def style(ax):
    for s in ("top", "right", "left"):
        ax.spines[s].set_visible(False)
    ax.spines["bottom"].set_color(GRID)
    ax.tick_params(colors=MUTED, length=0, labelsize=9)
    ax.xaxis.grid(True, color=GRID, linewidth=0.8)
    ax.set_axisbelow(True)


def fig_distribution(d: pd.DataFrame):
    fig, ax = plt.subplots(figsize=(8, 3.6), dpi=200)
    for i, grp in enumerate(ORDER):
        sub = d[d.group == grp].sort_values("members")
        y = [len(ORDER) - 1 - i] * len(sub)
        ax.scatter(sub.members, y, s=46, color=COLOR[grp], edgecolor="white", linewidth=1.2, zorder=3)
        med = sub.members.median()
        ax.plot([med, med], [y[0] - 0.28, y[0] + 0.28], color=INK, linewidth=2, zorder=4)
        ax.text(med, y[0] + 0.36, f"median {med:g}", ha="center", va="bottom", fontsize=8, color=INK)
    ax.set_yticks(range(len(ORDER)))
    ax.set_yticklabels([LABEL[g] for g in reversed(ORDER)], color=INK, fontsize=9)
    ax.set_ylim(-0.6, len(ORDER) - 0.3)
    ax.set_xlim(0, 240)
    ax.set_xlabel("Member national federations", color=MUTED, fontsize=9)
    style(ax)
    ax.set_title("One dot per federation: the summer programme sits far to the right",
                 loc="left", fontsize=11, color=INK, pad=10)
    fig.tight_layout()
    fig.savefig(ROOT / "figures" / "reach_by_group.png")
    plt.close(fig)


def fig_la28(d: pd.DataFrame):
    la = d[d.group == "LA28 additional"]
    rec = d[(d.group == "Recognised") & (d.members >= la.members.max())]
    sub = pd.concat([rec, la]).sort_values("members")
    fig, ax = plt.subplots(figsize=(8, 4.6), dpi=200)
    ax.barh(sub.sport, sub.members, color=[COLOR[g] for g in sub.group], height=0.62)
    for s, m in zip(sub.sport, sub.members):
        ax.text(m + 3, s, str(m), va="center", fontsize=8.5, color=INK)
    ax.set_xlim(0, 230)
    ax.set_xlabel("Member national federations", color=MUTED, fontsize=9)
    ax.tick_params(axis="y", labelcolor=INK)
    style(ax)
    handles = [plt.Rectangle((0, 0), 1, 1, color=COLOR[g]) for g in ("Recognised", "LA28 additional")]
    ax.legend(handles, ["Recognised, not on the programme", "LA28 additional sport"],
              frameon=False, fontsize=8.5, loc="lower right")
    ax.set_title("Ten recognised federations are at least as widespread as every LA28 addition",
                 loc="left", fontsize=11, color=INK, pad=10)
    fig.tight_layout()
    fig.savefig(ROOT / "figures" / "la28_vs_recognised.png")
    plt.close(fig)


if __name__ == "__main__":
    data = load()
    s = summary(data)
    (ROOT / "output").mkdir(exist_ok=True)
    s.to_csv(ROOT / "output" / "summary.csv")
    print(s.to_string())
    for k, v in headline(data).items():
        print(f"{k}: {v}")
    fig_distribution(data)
    fig_la28(data)
