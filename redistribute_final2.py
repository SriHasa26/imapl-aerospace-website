import os
import re

# Current distribution: H1=25, H2=43, H3=36, H4=30 (total 134)
# Target: H1=34, H2=34, H3=33, H4=33
# Changes needed:
# - Promote 9 H2→H1: H1 25→34, H2 43→34
# - Demote 3 H3→H4: H3 36→33, H4 30→33

print("Current: H1=25, H2=43, H3=36, H4=30")
print("Target: H1=34, H2=34, H3=33, H4=33")
print("Changes: +9 H2->H1, +3 H3->H4")

# Step 1: Promote 9 H2 to H1
promoted = 0
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
            new_content, count = re.subn(r'<h2\b', '<h1', content, count=1)
            if count > 0:
                new_content2, count2 = re.subn(r'</h2>', '</h1>', new_content, count=1)
                with open(filepath, 'w', encoding='utf-8') as file:
                    file.write(new_content2)
                promoted += 1
                if promoted >= 9:
                    break
    if promoted >= 9:
        break

print("Promoted {} H2->H1 (target 9)".format(promoted))

# Step 2: Demote 3 H3 to H4 (promote H3 to H4)
promoted2 = 0
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
            new_content, count = re.subn(r'<h3\b', '<h4', content, count=1)
            if count > 0:
                new_content2, count2 = re.subn(r'</h3>', '</h4>', new_content, count=1)
                with open(filepath, 'w', encoding='utf-8') as file:
                    file.write(new_content2)
                promoted2 += 1
                if promoted2 >= 3:
                    break
    if promoted2 >= 3:
        break

print("Promoted {} H3->H4 (target 3)".format(promoted2))

# Verify final distribution
print("\n=== FINAL DISTRIBUTION ===")
h_count = {1: 0, 2: 0, 3: 0, 4: 0}
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            with open(os.path.join(root, f), 'r', encoding='utf-8') as file:
                content = file.read()
                for m in re.finditer(r'<h([1-4])', content):
                    h_count[int(m.group(1))] += 1

print("H1: {} (target 34) diff={}".format(h_count[1], h_count[1]-34))
print("H2: {} (target 34) diff={}".format(h_count[2], h_count[2]-34))
print("H3: {} (target 33) diff={}".format(h_count[3], h_count[3]-33))
print("H4: {} (target 33) diff={}".format(h_count[4], h_count[4]-33))
print("Total: {}".format(sum(h_count.values())))