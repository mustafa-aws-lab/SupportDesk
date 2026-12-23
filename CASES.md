# Sample incident reports

These are worked examples using fictional evidence. The interactive DNS exercise is left open for the learner.

## #1041 · External display has no signal

**Scope and impact.** One marketing workstation after a desk move. The laptop display works. The external monitor powers on and reports no signal.

**Investigation.** The monitor can draw its own menu. That confirms power and narrows the next check to the input and signal path. Inspect the HDMI connection at each end and compare the selected input with the physical port.

**Action and result.** In this example, reseating the cable and selecting the connected HDMI input restored the image. Both variables changed, so the exact cause remains uncertain.

**Verification.** The user moved a window across both displays and confirmed the image remained stable. Close as resolved. If the fault returns, test a known-good cable before replacing the monitor.

**User update.** “Both screens are working again. If the second screen goes blank, please tell us whether the monitor still shows a message and whether the laptop screen stays on.”

## #1047 · Whole office offline

**Impact and priority.** Fifty employees are unable to work across wired and wireless networks. Treat as critical and open a common incident record.

**Example evidence.** Two workstations on different access methods can reach the local gateway. Both fail to reach the approved external test endpoint by IP. A colleague at a second site can reach it.

**Interpretation.** A DNS-only problem would not explain the IP test. The shared outbound path needs investigation. The evidence does not establish an ISP outage.

**Handoff to network operations.** “Office connectivity lost at 09:10. Both wired and wireless affected. Local gateway reachable, approved external IP unreachable from two machines. Please check edge routing and uplink health. Service desk will coordinate updates.”

**Status.** In progress. Retest by IP and hostname from both access methods, verify a business application with users and record the restoration time before closure.
