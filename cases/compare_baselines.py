"""Run with Python 3. The fourteen daily counts are fictional."""
from statistics import mean

training_week = [120, 138, 128, 153, 165, 84, 78]
test_week = [132, 145, 121, 159, 180, 92, 74]

def mean_absolute_error(actual, predicted):
    errors = [abs(a - p) for a, p in zip(actual, predicted)]
    return mean(errors)

for label, forecast in [
    ("Previous weekday", training_week),
    ("Training week average", [mean(training_week)] * len(test_week)),
]:
    print(f"{label}: {mean_absolute_error(test_week, forecast):.2f} orders/day")
