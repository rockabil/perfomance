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

- **Commit duration**: \_\4\7 s
- **Render duration**: \_\167\9 ms
- **Screenshot**: ![screenshot](performance-starter\screenshots\optimized\searching.png)

### Interaction C: Change year

- **Commit duration**: \_\_\_ s
- **Render duration**: \_\_\_ ms
- **Screenshot**: ![screenshot](image.png)

### Interaction D: Toggle column

- **Commit duration**: \_\_\_ s
- **Render duration**: \_\_\_ ms
- **Screenshot**: ![screenshot](image.png)

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- | ------------- | -------------- | ----------- |
| Sort countries   | \_\1473\5     | \_\_\_         | \_\_\_%     |
| Search countries | \_\134\8      | \_\_\_         | \_\_\_%     |
| Change year      | \_\81\5       | \_\_\_         | \_\_\_%     |
| Toggle column    | \_\63.9\      | \_\_\_         | \_\_\_%     |
| **Average**      | **\_\438\4**  | **\_\_\_**     | **\_\_\_%** |