#!/bin/zsh
# scratch (w-en-c1a-): compare character lines (German part) between de and en scripts
i=$1
diff <(grep -E '^[a-z][0-9]{2} [A-ZÄÖÜ]+: ' de/k$i.md | grep -v '^[epr][0-9]' | sed 's/ *$//') <(grep -E '^[a-z][0-9]{2} [A-ZÄÖÜ]+: ' en/k$i.md | grep -v '^[epr][0-9]' | sed 's/ ‖ en: .*$//; s/ *$//') && echo "chars identical"
diff <(grep -oE '^[a-z][0-9]{2}' de/k$i.md) <(grep -oE '^[a-z][0-9]{2}' en/k$i.md | uniq) && echo "ids identical"
