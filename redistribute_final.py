import os
import re

# Step 1: Promote 3 H2 to H1
converted = 0
for root, dirs, files in os.walk('src'):
    if converted >= 3:
        break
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
                converted += 1
                print('Step 1: Promoted ' + os.path.basename(filepath) + ' H2->H1')
print('Step 1 complete: ' + str(converted) + ' H2->H1 conversions')

# Step 2: Demote 11 H2 to H3
converted = 0
for root, dirs, files in os.walk('src'):
    if converted >= 11:
        break
    for f in files:
        if f.endswith('.tsx'):
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
            new_content, count = re.subn(r'<h2\b', '<h3', content, count=1)
            if count > 0:
                new_content2, count2 = re.subn(r'</h2>', '</h3>', new_content, count=1)
                with open(filepath, 'w', encoding='utf-8') as file:
                    file.write(new_content2)
                converted += 1
                print('Step 2: Demoted ' + os.path.basename(filepath) + ' H2->H3')
print('Step 2 complete: ' + str(converted) + ' H2->H3 conversions')

# Step 3: Promote 14 H3 to H4
converted = 0
for root, dirs, files in os.walk('src'):
    if converted >= 14:
        break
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
                converted += 1
                print('Step 3: Promoted ' + os.path.basename(filepath) + ' H3->H4')
print('Step 3 complete: ' + str(converted) + ' H3->H4 conversions')

# Verify final distribution
print('\n=== VERIFYING FINAL DISTRIBUTION ===')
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