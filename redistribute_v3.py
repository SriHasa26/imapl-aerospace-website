import os
import re

target_h1 = 34
target_h2 = 34
target_h3 = 33
target_h4 = 33

# Current distribution from last run
# H1: 23, H2: 45, H3: 34, H4: 32 (total 134)
# Target: H1=34, H2=34, H3=33, H4=33
# Changes needed:
# H1: +11 (promote 11 H2->H1)
# H2: -11 (demote 11 H2->H3) 
# H3: -1 (net, after H2->H3 and H3->H4)
# H4: +1 (promote 1 H3->H4)

print("Current: H1=23, H2=45, H3=34, H4=32")
print("Target: H1=34, H2=34, H3=33, H4=33")
print("Need: +11 H1, -11 H2, -1 H3 net, +1 H4")

# Step 1: Promote 11 H2 to H1
promoted_h2_to_h1 = 0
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
                promoted_h2_to_h1 += 1
                if promoted_h2_to_h1 >= 11:
                    break
    if promoted_h2_to_h1 >= 11:
        break

print("Promoted {} H2->H1 (target was 11)".format(promoted_h2_to_h1))

# Step 2: Demote 11 H2 to H3 (but we already promoted 11 H2 to H1, 
# so net H2 change is 0. We need to demote additional H2 to H3 for other adjustments)
# Actually, let's re-think:
# After promoting 11 H2->H1: H1=34, H2=34, H3=34, H4=32
# We need H3=33 (need +1) and H4=33 (need +1)
# So promote 1 H3->H4: H3=33, H4=33

# Step 3: Promote 1 H3 to H4
promoted_h3_to_h4 = 0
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
                promoted_h3_to_h4 += 1
                if promoted_h3_to_h4 >= 1:
                    break
    if promoted_h3_to_h4 >= 1:
        break

print("Promoted {} H3->H4 (target was 1)".format(promoted_h3_to_h4))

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