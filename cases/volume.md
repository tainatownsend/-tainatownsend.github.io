# Distribution Center Order Volume

## Question
How does daily volume vary by weekday, and what would an analyst use as a baseline for shift planning?
## Method
Group orders by operational date, then compare each day with the same weekday in the previous week. Define the facility time zone and include zero-volume dates before aggregating real order records.
## Reading the output
On the seven held-out days, the same-weekday forecast had a mean absolute error of 8.43 orders/day, compared with 29.33 for the training-week average. The public output includes the Python script to reproduce both numbers. It shows how a same-weekday comparison works. Two weeks alone provide limited evidence of a recurring pattern.
## Next milestone
Extend the series and evaluate weekday baselines on a later period.
