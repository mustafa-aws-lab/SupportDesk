# Practice guide

## 1 · #1048, one user cannot open the intranet

Set the case to In progress. Run the portal test first. Check IP settings, gateway connectivity and both lookups. Explain why the results differ. Apply a change only after you can justify it. Test the original task again. Record the outcome in Verification and save. Reopen the case and export it.

Capture the diagnostic log and the saved case history. Crop out unrelated tabs, account names and other personal information. Review the Markdown before sharing. Keep sample events labeled.

## 2 · #1042, Ubuntu disk usage

The 98% figure is fictional. In your own Linux lab, run `df -h /` and `df -i /`. Compare disk space with inode usage. Record your actual percentages separately from the scenario. Use `du -sh ~/Downloads` for a read-only size check if the folder exists. Do not remove files for this exercise. If the problem cannot be reproduced, document the difference and next check. Leave the simulated incident open.

## 3 · #1047 and #1045, prioritizing requests

Explain which issue you would handle first and why. Draft a two-sentence update for each requester. Record who owns the next action, when you will follow up and what evidence would justify closure.

## Review checklist

- Who was affected and what was blocked?
- What did each check establish? What remains unknown?
- What changed, who authorized it in the scenario and how was success verified?
- Can another technician continue using just your notes?
- Are simulated results and actual lab observations clearly distinguished?
