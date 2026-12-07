import os
import re

pages_dir = 'src/pages'
pages = [
    'About.tsx',
    'Capabilities.tsx', 
    'Careers.tsx',
    'Contact.tsx',
    'Facilities.tsx',
    'Home.tsx',
    'Industries.tsx',
    'Quality.tsx',
    'Products.tsx',
    'Privacy.tsx',
    'RequestQuote.tsx',
    'Resources.tsx',
    'Terms.tsx',
    'NotFound.tsx',
]

# Canonical URLs for each page
canonical_map = {
    'About.tsx': 'https://imapl.co.in/about',
    'Capabilities.tsx': 'https://imapl.co.in/capabilities',
    'Careers.tsx': 'https://imapl.co.in/careers',
    'Contact.tsx': 'https://imapl.co.in/contact',
    'Facilities.tsx': 'https://imapl.co.in/facilities',
    'Home.tsx': 'https://imapl.co.in/',
    'Industries.tsx': 'https://imapl.co.in/industries',
    'Quality.tsx': 'https://imapl.co.in/quality',
    'Products.tsx': 'https://imapl.co.in/products',
    'Privacy.tsx': 'https://imapl.co.in/privacy',
    'RequestQuote.tsx': 'https://imapl.co.in/quote',
    'Resources.tsx': 'https://imapl.co.in/resources',
    'Terms.tsx': 'https://imapl.co.in/terms',
    'NotFound.tsx': 'https://imapl.co.in/',
}

for page in pages:
    filepath = os.path.join(pages_dir, page)
    if not os.path.exists(filepath):
        print(f"File not found: {filepath}")
        continue
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if useEffect is already imported
    has_useEffect = 'useEffect' in content
    
    # Check if canonical tag already exists
    has_canonical = 'canonical' in content.lower()
    
    # Get the canonical URL
    canonical_url = canonical_map.get(page, 'https://imapl.co.in/')
    
    # Add useEffect import if not present
    if not has_useEffect:
        # Find a good place to add the import (after react import)
        content = re.sub(
            r'(import\s+\{[^}]*react[^}]*\})',
            lambda m: m.group(0) + '\nimport { useEffect } from "react"',
            content
        )
    
    # Add useEffect for canonical tag at the end of the component (before the closing }
    canonical_effect = f'''
  
  // Canonical tag
  useEffect(() => {{
    const canonical = document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = '{canonical_url}'
    const existing = document.querySelector('link[rel="canonical"]')
    if (existing) {{ existing.remove() }}
    document.head.appendChild(canonical)
  }}, [])'''
    
    # Find the last closing brace of the component function
    # Insert the canonical effect before the last '}'
    lines = content.split('\n')
    
    modified = False
    for i in range(len(lines) - 1, -1, -1):
        line = lines[i]
        # Check if this line is the closing brace of the component
        if line.strip() == '}' and i > 0:
            # Insert the canonical effect before this line
            lines.insert(i, canonical_effect)
            modified = True
            break
    
    if not modified:
        # Fallback: append at the very end
        lines.append(canonical_effect)
    
    new_content = '\n'.join(lines)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print(f"Modified {page}: canonical tag added for {canonical_url}")

print("\nAll pages updated with canonical tags!")