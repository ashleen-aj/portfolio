#!/bin/bash
set -euo pipefail

GITHUB_USER="${GITHUB_USER:-ashleenaj}"

echo "Checking GitHub authentication..."
gh auth status

echo ""
echo "=== Pushing Student Portfolio ==="
cd "/Users/ashleen/student-portfolio"
if gh repo view "$GITHUB_USER/student-portfolio" >/dev/null 2>&1; then
  git remote remove origin 2>/dev/null || true
  git remote add origin "https://github.com/$GITHUB_USER/student-portfolio.git"
  git push -u origin main
else
  gh repo create student-portfolio --public --source=. --remote=origin --push
fi
gh api repos/"$GITHUB_USER"/student-portfolio/pages -X POST -f build_type=workflow -f source[branch]=main 2>/dev/null || true

echo ""
echo "=== Pushing Return & Refund Management System ==="
cd "/Users/ashleen/Desktop/RETURN AND REFUND MANAGEMENT SYSTEM"
if gh repo view "$GITHUB_USER/return-refund-management-system" >/dev/null 2>&1; then
  git remote remove origin 2>/dev/null || true
  git remote add origin "https://github.com/$GITHUB_USER/return-refund-management-system.git"
  git push -u origin main
else
  gh repo create return-refund-management-system --public --source=. --remote=origin --push
fi
gh api repos/"$GITHUB_USER"/return-refund-management-system/pages -X POST -f build_type=workflow -f source[branch]=main 2>/dev/null || true

echo ""
echo "Done! Your live demo links:"
echo "  Portfolio:     https://$GITHUB_USER.github.io/student-portfolio/"
echo "  Return System: https://$GITHUB_USER.github.io/return-refund-management-system/"
echo ""
echo "GitHub Actions will deploy both sites in 1-2 minutes."
echo "Check progress: https://github.com/$GITHUB_USER/student-portfolio/actions"
