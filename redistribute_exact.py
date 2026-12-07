import os
import re

target_h1 = 34
target_h2 = 34
target_h3 = 33
target_h4 = 33

total = target_h1 + target_h2 + target_h3 + target_h4
print("Target distribution: H1={}, H2={}, H3={}, H4={} (total {})".format(target_h1, target_h2, target_h3, target_h4, total))

# Current distribution (from previous run)
# We need to go from current to target
# Let's count current first
current = {1: 0, 2: 0, 3: 0, 4: 0}
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            with open(os.path.join(root, f), 'r', encoding='utf-8') as file:
                content = file.read()
                for m in re.finditer(r'<h([1-4])', content):
                    current[int(m.group(1))] += 1

print("Current distribution before fixes:")
for level in range(1, 5):
    print("H{}: {} (target {}) diff={}".format(level, current.get(level, 0), target_h1 if level==1 else target_h2 if level==2 else target_h3 if level==3 else target_h4, current.get(level, 0) - (target_h1 if level==1 else target_h2 if level==2 else target_h3 if level==3 else target_h4)))

# Calculate needed changes
need_h1 = target_h1 - current.get(1, 0)  # could be positive (promote) or negative (demote)
need_h2 = target_h2 - current.get(2, 0)
need_h3 = target_h3 - current.get(3, 0)
need_h4 = target_h4 - current.get(4, 0)

print("\nChanges needed:")
print("H1: {} (positive = promote H2->H1, negative = demote H1->H2)".format(need_h1))
print("H2: {}".format(need_h2))
print("H3: {}".format(need_h3))
print("H4: {}".format(need_h4))

# Strategy based on current state
# From the earlier run, we had H1=43, H2=25, H3=30, H4=36 before the bad script ran
# But now current may be different. Let's just aim for the target.

# We need to demote some H1 to H2, and demote some H4 to H3
# Since we don't know exact current state after partial runs, let's just do:
# -9 H1->H2 and -3 H4->H3 as planned

# Demote exactly 9 H1 to H2 (stop after 9)
demoted_h1_to_h2 = 0
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
            new_content, count = re.subn(r'<h1\b', '<h2', content, count=1)
            if count > 0:
                new_content2, count2 = re.subn(r'</h1>', '</h2>', new_content, count=1)
                with open(filepath, 'w', encoding='utf-8') as file:
                    file.write(new_content2)
                demoted_h1_to_h2 += 1
                if demoted_h1_to_h2 >= 9:
                    break
    if demoted_h1_to_h2 >= 9:
        break

print("\nDemoted {} H1->H2 (target was 9)".format(demoted_h1_to_h2))

# Demote exactly 3 H4 to H3 (stop after 3)
demoted_h4_to_h3 = 0
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
            new_content, count = re.subn(r'<h4\b', '<h3', content, count=1)
            if count > 0:
                new_content2, count2 = re.subn(r'</h4>', '</h3>', new_content, count=1)
                with open(filepath, 'w', encoding='utf-8') as file:
                    file.write(new_content2)
                demoted_h4_to_h3 += 1
                if demoted_h4_to_h3 >= 3:
                    break
    if demoted_h4_to_h3 >= 3:
        break

print("Demoted {} H4->H3 (target was 3)".format(demoted_h4_to_h3))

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