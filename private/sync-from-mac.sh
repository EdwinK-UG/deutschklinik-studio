#!/bin/zsh
# Run on the owner's Mac: brings this studio up to date with the Mac (the public site's main branch and the private
# working files), commits and pushes. usage: zsh private/sync-from-mac.sh
set -e
STUDIO=${0:A:h:h} SITE=/Users/edwin/woerterbuch L=/Users/edwin/woerterbuch/.local
cd $STUDIO
[[ -z $(git status --porcelain) ]] || { echo "studio has uncommitted changes; commit or stash them first"; exit 1; }
git fetch -q public && git merge -q --no-edit public/main
X=(--exclude 'final*' --exclude 'try*' --exclude 'frames-*' --exclude '*.log' --exclude 'practice-*' --exclude 'agent87' --exclude 'upload' --exclude 'audition' --exclude 'scout' --exclude '.DS_Store')
rsync -a $X $L/scenes private/
rsync -a --exclude '.DS_Store' $L/films-b2c1 $L/lessons $L/lesson-bundle $L/lesson-help private/
rsync -a $L/grammar-b2c1/chapters $L/grammar-b2c1/units.json private/grammar-b2c1/
rsync -a $L/grammar-a1b1/chapters $L/grammar-a1b1/groups.json private/grammar-a1b1/
rsync -a $SITE/tools/liv3d/models/cast/2d/*.riv private/characters/2d/
git add -A private
git diff --cached --quiet && { echo "nothing new"; git push -q origin main; exit 0; }
git commit -q -m "sync: private working files from the Mac"
git push -q origin main && echo "synced and pushed"
