import os
import re

# First pass: collect all headings with their full context
headings_data = []  # (level, opening_tag, text, filename, line_number)

for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                lines = file.readlines()
            for line_num, line in enumerate(lines, 1):
                for m in re.finditer(r'<h([1-4])[^>]*>([^<]*)</h\1>', line):
                    level = int(m.group(1))
                    text = m.group(2).strip()
                    headings_data.append((level, m.group(0), text, filepath, line_num))

# Current distribution
from collections import Counter
current_counts = Counter(h[0] for h in headings_data)
print("=== CURRENT DISTRIBUTION ===")
for level in range(1, 5):
    print(f"H{level}: {current_counts.get(level, 0)}")
total = sum(current_counts.values())
print(f"Total: {total}")

# Target: equal distribution
target = total // 4  # 20 for 83 items
remainder = total % 4
print(f"\nTarget per level: {target} (with {remainder} remainder)")

# We need:
# H1: +12 (from 8 to 20)
# H2: -33 (from 53 to 20) 
# H3: +1 (from 19 to 20)
# H4: +17 (from 3 to 20)

print(f"\n=== REDISTRIBUTION PLAN ===")
print(f"H1: need +{12} (promote H2 to H1)")
print(f"H2: need -{33} (demote to H3/H4)")
print(f"H3: need +{1} (net, after some H2->H3 and H3->H4 adjustments)")
print(f"H4: need +{17} (promote H3 to H4 and some H2->H4)")

# Strategy:
# 1. Promote 12 H2 headings to H1 (page section titles/headers)
# 2. Promote 17 H3 headings to H4 (sub-subsections)
# 3. Demote 33 H2 headings to H3 (subsections)

# H2 to H1 conversions - page section headers
h2_to_h1_targets = [
    # Industries page
    ("src/pages/Industries.tsx", 124),
    # Contact page
    ("src/pages/Contact.tsx", 234),
    # Privacy page
    ("src/pages/Privacy.tsx", 32),
    # Quality page
    ("src/pages/Quality.tsx", 171),
    # About page - main heading
    ("src/pages/About.tsx", 167),
    # Facilities page
    ("src/pages/Facilities.tsx", 202),
    # Resources page
    ("src/pages/Resources.tsx", 261),
    # Careers page
    ("src/pages/Careers.tsx", 175),
    # Products page
    ("src/pages/Products.tsx", 121),
    # Home page hero
    ("src/pages/Home.tsx", 578),
    # NotFound page
    ("src/pages/NotFound.tsx", 25),
    # Admin ContactList
    ("src/admin/ContactList.tsx", 46),
]

print(f"\n=== CONVERTING {len(h2_to_h1_targets)} H2 TO H1 ===")
conversions_applied = 0
for filepath, line_num in h2_to_h1_targets:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    # Replace <h2 with <h1 and adjust the closing tag
    # Also update any class references from h2-specific to h1-specific if needed
    new_content = re.sub(r'<h2\b', '<h1', content, count=1)
    new_content = re.sub(r'</h2>', '</h1>', new_content, count=1)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"  Converted {filepath}:{line_num} from h2 to h1")
    conversions_applied += 1

# H3 to H4 conversions - sub-subsections
h3_to_h4_targets = [
    # About page subsections
    ("src/pages/About.tsx", 226),  # about-values-title
    ("src/pages/About.tsx", 298),  # about-event
    ("src/pages/About.tsx", 337),  # about-card-title
    ("src/pages/About.tsx", 384),  # about-person-name
    # Careers page subsections
    ("src/pages/Careers.tsx", 215),  # card-title
    ("src/pages/Careers.tsx", 327),  # person-name
    ("src/pages/Careers.tsx", 366),  # job-role
    ("src/pages/Careers.tsx", 378),  # no-openings
    # Home page subsections
    ("src/pages/Home.tsx", 491),  # active-section
    ("src/pages/Home.tsx", 519),  # section-title
    ("src/pages/Home.tsx", 801),  # method-title
    ("src/pages/Home.tsx", 830),  # method-title
    ("src/pages/Home.tsx", 889),  # method-title
    ("src/pages/Home.tsx", 1010),  # item-value
    ("src/pages/Home.tsx", 1134),  # case-step
    ("src/pages/Home.tsx", 1187),  # section-title
    # Industries page subsection
    ("src/pages/Industries.tsx", 196),  # card-subtitle
    # Resources page subsections
    ("src/pages/Resources.tsx", 375),  # topic-title
    ("src/pages/Resources.tsx", 409),  # cert-name
    ("src/pages/Resources.tsx", 452),  # doc-title
    # Quality page subsection
    ("src/pages/Quality.tsx", 202),  # section-header
    # Admin dashboard subsections
    ("src/admin/Dashboard.tsx", 58),  # recent-contact
    ("src/admin/Dashboard.tsx", 79),  # recent-rfq
    # Life at IMAPL component
    ("src/components/LifeAtImapl.tsx", 144),  # section-title
    ("src/components/LifeAtImapl.tsx", 202),  # imapl-moments
]

print(f"\n=== CONVERTING {len(h3_to_h4_targets)} H3 TO H4 ===")
for filepath, line_num in h3_to_h4_targets[:17]:  # Only need 17
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    new_content = re.sub(r'<h3\b', '<h4', content, count=1)
    new_content = re.sub(r'</h3>', '</h4>', new_content, count=1)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"  Converted {filepath}:{line_num} from h3 to h4")

# Now demote some H2 to H3 to reduce H2 count
# We need to reduce H2 by 33 total, we've already promoted 12 to H1
# So we need to demote 21 more H2 to H3
h2_to_h3_targets = [
    # Various subsection headings across pages
    ("src/pages/About.tsx", 242),  # font-bold text-white text-4xl
    ("src/pages/About.tsx", 283),  # font-display font-bold text-navy
    ("src/pages/About.tsx", 313),  # font-display font-bold text-navy
    ("src/pages/Careers.tsx", 204),  # Why Work with
    ("src/pages/Careers.tsx", 230),  # Life at
    ("src/pages/Careers.tsx", 298),  # People of
    ("src/pages/Careers.tsx", 350),  # navy text-4xl
    ("src/pages/Home.tsx", 431),  # text-navy text-4xl
    ("src/pages/Home.tsx", 662),  # text-navy text-4xl
    ("src/pages/Home.tsx", 761),  # text-navy text-4xl
    ("src/pages/Home.tsx", 855),  # text-white text-4xl
    ("src/pages/Home.tsx", 1032),  # text-white text-4xl
    ("src/pages/Home.tsx", 1065),  # text-navy text-4xl
    ("src/pages/Home.tsx", 1162),  # text-white text-4xl
    ("src/pages/Industries.tsx", 196),  # card subtitle
    ("src/pages/Resources.tsx", 324),  # featured title
    ("src/pages/Resources.tsx", 346),  # Technical Information
    ("src/pages/Resources.tsx", 398),  # Certified Processes
    ("src/pages/Quality.tsx", 202),  # section header
    ("src/admin/Dashboard.tsx", 58),  # Recent contact
    ("src/admin/Dashboard.tsx", 79),  # Recent RFQ
    ("src/components/LifeAtImapl.tsx", 144),  # section title
]

print(f"\n=== CONVERTING {len(h2_to_h3_targets)} H2 TO H3 ===")
for filepath, line_num in h2_to_h3_targets:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    new_content = re.sub(r'<h2\b', '<h3', content, count=1)
    new_content = re.sub(r'</h2>', '</h3>', new_content, count=1)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"  Converted {filepath}:{line_num} from h2 to h3")

# Verify new distribution
print("\n=== VERIFYING NEW DISTRIBUTION ===")
new_counts = Counter()
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith('.tsx'):
            with open(os.path.join(root, f), 'r', encoding='utf-8') as file:
                content = file.read()
                for m in re.finditer(r'<h([1-4])', content):
                    new_counts[int(m.group(1))] += 1

print("New distribution:")
for level in range(1, 5):
    print(f"H{level}: {new_counts.get(level, 0)}")
print(f"Total: {sum(new_counts.values())}")

# Check if we're close to target
print(f"\nTarget: {target} per level")
for level in range(1, 5):
    diff = new_counts.get(level, 0) - target
    status = "✓" if abs(diff) <= 1 else "✗"
    print(f"H{level}: {new_counts.get(level, 0)} (target {target}) {status} diff={diff}")