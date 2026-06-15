# Performance Optimization Report

## Baseline Measurements

### Interaction A: Sort countries

- **Commit duration**: \_\6\5 s
- **Render duration**: \_\1473\5 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\baseline\sorting.png)

### Interaction B: Search countries

- **Commit duration**: \_\3\9 s
- **Render duration**: \_\134\8 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\baseline\searching.png)

### Interaction C: Change year

- **Commit duration**: \_\8\1 s
- **Render duration**: \_\81\5 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\baseline\year.png)

### Interaction D: Toggle column

- **Commit duration**: \_\12\6 s
- **Render duration**: \_\63\9 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\baseline\toggling.png)

## Optimized Measurements

### Interaction A: Sort countries

- **Commit duration**: \_\4\0 s
- **Render duration**: \_\273\5 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\optimized\sorting.png)

### Interaction B: Search countries

- **Commit duration**: \_\4\2s
- **Render duration**: \_\117\5 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\optimized\searching.png)

### Interaction C: Change year

- **Commit duration**: \_\2\5 s
- **Render duration**: \_\71\2 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\optimized\year.png)

### Interaction D: Toggle column

- **Commit duration**: \_\1\7 s
- **Render duration**: \_\20\2 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\optimized\toggling.png)

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement  |
| ---------------- | ------------- | -------------- | -----------  |
| Sort countries   | \_\1473\5     | \_\273\5       | \_\538\7%    |
| Search countries | \_\134\8      | \_\117\5       | \_\11\4%     |
| Change year      | \_\81\5       | \_\71\2        | \_\11\4%     |
| Toggle column    | \_\63.9\      | \_\20\2        | \_\316\3_%   |
| **Average**      | **\_\438\4**  | **\_\120\6**   | **\_\363\5%**|