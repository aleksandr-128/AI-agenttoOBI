"""Длительности смежных этапов по обращениям в CSV из main.py."""
import argparse
import csv
from collections import defaultdict
from datetime import datetime
from pathlib import Path
from statistics import mean


# Сравниваем соседние этапы внутри одного обращения, чтобы не смешать разные заявки.
def transitions(rows):
    cases = defaultdict(list)
    for row in rows:
        at = datetime.fromisoformat(row['timestamp'].replace('Z', '+00:00'))
        if not row['case_id'] or not row['activity'] or at.tzinfo is None:
            raise ValueError('Нужны case_id, activity и время с часовым поясом')
        cases[row['case_id']].append((at, row['activity']))
    times = defaultdict(list)
    for events in cases.values():
        events.sort(key=lambda e: e[0])
        for (start, a), (end, b) in zip(events, events[1:]):
            times[a, b].append((end - start).total_seconds() * 1000)
    return times


def process_map(path, output):
    import pandas as pd
    import pm4py
    frame = pd.read_csv(path, encoding='utf-8-sig', dtype=str, keep_default_na=False)
    log = pm4py.format_dataframe(frame, case_id='case_id', activity_key='activity',
                                 timestamp_key='timestamp')
    graph, starts, ends = pm4py.discover_dfg(log)
    pm4py.save_vis_dfg(graph, starts, ends, str(output))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv', type=Path)
    parser.add_argument('--map', type=Path, help='PNG, нужны PM4Py и Graphviz')
    args = parser.parse_args()
    with args.csv.open(encoding='utf-8-sig', newline='') as source:
        times = transitions(csv.DictReader(source))
    if not times:
        parser.error('Нет двух событий одного обращения')
    for (a, b), values in sorted(times.items(), key=lambda item: -mean(item[1])):
        print(f'{a} → {b} | n={len(values)} | среднее {mean(values):.3f} мс | максимум {max(values):.3f} мс')
    print('Самый долгий в среднем —', ' → '.join(max(times, key=lambda k: mean(times[k]))))
    if args.map:
        process_map(args.csv, args.map)


if __name__ == '__main__':
    main()
