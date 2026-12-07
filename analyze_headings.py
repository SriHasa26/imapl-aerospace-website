import os
import re
from collections import Counter

headings = []
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            with open(os.path.join(root, f), 'r', encoding='utf-8') as file:
                content = file.read()
                for m in re.finditer(r'<h([1-4])[^>]*>([^<]*)</h\1>', content):
                    level = int(m.group(1))
                    text = m.group(2).strip()[:60]
                    filename = os.path.join(root, f)
                    headings.append((level, text, filename))

level_counts = Counter(h[0] for h in headings)
print("Current distribution:")
for level in range(1, 5):
    print(f"H{level}: {level_counts.get(level, 0)}")

print("\nSample H2 headings:")
h2_examples = [h for h in headings if h[0] == 2][:10]
for level, text, fn in h2_examples:
    print(f"  {text} (from {os.path.basename(fn)})")

print("\nSample H1 headings:")
h1_examples = [h for h in headings if h[0] == 1][:10]
for level, text, fn in h1_examples:
    print(f"  {text} (from {os.path.basename(fn)})")

print("\nSample H3 headings:")
h3_examples = [h for h in headings if h[0] == 3][:10]
for level, text, fn in h3_examples:
    print(f"  {text} (from {os.path.basename(fn)})")

print("\nSample H4 headings:")
h4_examples = [h for h in headings if h[0] == 4][:10]
for level, text, fn in h4_examples:
    print(f"  {text} (from {os.path.basename(fn)})")