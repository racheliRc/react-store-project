def minSwapsCouples(row):
    n = len(row)
    pos = {x: i for i, x in enumerate(row)}
    swaps = 0
    for i in range(0, n, 2):
        x = row[i]
        y = x ^ 1  # The partner (0^1=1, 1^1=0, 2^1=3, 3^1=2, etc.)
        if row[i+1] != y:
            swaps += 1
            j = pos[y]
            # Swap row[i+1] and row[j]
            row[i+1], row[j] = row[j], row[i+1]
            # Update positions in the map
            pos[row[j]] = j
            pos[row[i+1]] = i+1
    return swaps

# Example usage:
row = [3, 1, 4, 2, 5, 0]
print(minSwapsCouples(row))  # Output: 1