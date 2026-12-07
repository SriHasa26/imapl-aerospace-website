import os
import re
from collections import Counter

h_count = Counter()
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            with open(os.path.join(root, f), 'r', encoding='utf-8') as file:
                content = file.read()
                for m in re.finditer(r'<h([1-4])', content):
                    level = int(m.group(1))
                    h_count[level] += 1

print("Heading tag distribution:")
print(f"H1: {h_count[1]}")
print(f"H2: {h_count[2]}")
print(f"H3: {h_count[3]}")
print(f"H4: {h_count[4]}")
print(f"Total: {sum(h_count.values())}")