import os
import re

# Current distribution after the previous run
# We need to go back to original and do it correctly
# Target: ~34 each (134/4 = 33.5)

# Current: H1=43, H2=25, H3=30, H4=36

# We need: H1=34, H2=34, H3=33, H4=33
# Changes needed:
# -9 H1->H2
# +3 H3->H4 (but we need H3 to go from 30 to 33, so net +3, meaning we promote some H3->H4 and demote some H4->H3)
# Actually let's think:
# After -9 H1->H2: H1=34, H2=34, H3=30, H4=36
# Then we need H3=33 (need +3) and H4=33 (need -3)
# So demote 3 H4->H3: H3=33, H4=33

print("Plan:")
print("-9 H1->H2: H1 from 43 to 34, H2 from 25 to 34")
print("-3 H4->H3: H4 from 36 to 33, H3 from 30 to 33")
print("Final: H1=34, H2=34, H3=33, H4=33")

# Step 1: Demote 9 H1 to H2
demoted = 0
for root, dirs, files in os.walk('src'):
    if demoted >= 9:
        break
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
                demoted += 1
                print('Demoted ' + os.path.basename(filepath) + ' H1->H2')

print('Step 1 complete: ' + str(demoted) + ' H1->H2 conversions')

# Step 2: Demote 3 H4 to H3
demoted4 = 0
for root, dirs, files in os.walk('src'):
    if demoted4 >= 3:
        break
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
                demoted4 += 1
                print('Demoted ' + os.path.basename(filepath) + ' H4->H3')

print('Step 2 complete: ' + str(demoted4) + ' H4->H3 conversions')

# Verify final distribution
print('\n=== FINAL DISTRIBUTION ===')
h_count = {1: 0, 2: 0, 3: 0, 4: 0}
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            with open(os.path.join(root, f), 'r', encoding='utf-8') as file:
                content = file.read()
                for m in re.finditer(r'<h([1-4])', content):
                    h_count[int(m.group(1))] += 1

print('H1: ' + str(h_count[1]) + ' (target 34) diff=' + str(h_count[1]-34))
print('H2: ' + str(h_count[2]) + ' (target 34) diff=' + str(h_count[2]-34))
print('H3: ' + str(h_count[3]) + ' (target 33) diff=' + str(h_count[3]-33))
print('H4: ' + str(h_count[4]) + ' (target 33) diff=' + str(h_count[4]-33))
print('Total: ' + str(sum(h_count.values())))