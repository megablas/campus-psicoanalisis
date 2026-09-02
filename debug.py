import re
with open('update_grades_v3.py', 'r', encoding='utf-8') as f:
    content = f.read()
data = content.split('"""')[1]
for line in data.strip().split('\n'):
    line = line.strip()
    if not line: continue
    match = re.match(r'^(.*?)\s+\d{7,9}\s+(\d{4,6})\s+(\d+)$', line)
    if match:
        print("MATCH:", line)
    if not match and line[-1].isdigit():
        print('FAILED:', repr(line))
