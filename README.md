# SupportDesk | IT help desk lab

**[Open the live demo](https://mustafa-aws-lab.github.io/SupportDesk/)** · No setup required.

A hands-on portfolio project for practicing first-line IT support. Eight fictional tickets cover connectivity, account access, hardware, software, Linux storage and incident escalation. One interactive workstation lets you reproduce a DNS fault and collect evidence for a case report.

**[Download the lab](https://github.com/mustafa-aws-lab/SupportDesk/raw/refs/heads/main/index.html)** · [Read the case studies](CASES.md) · [Run the practice exercises](LABS.md)

## Try it in two minutes

Download [index.html](https://github.com/mustafa-aws-lab/SupportDesk/raw/refs/heads/main/index.html) and open the saved file in a modern browser. No installation, account or real network changes are needed.

1. Open **#1048**. Compare the affected user’s report with what is working for colleagues.
2. Run checks in the simulated workstation. Record your observations and the reason for your next action.
3. Save the ticket, reopen it and select **Export saved case (.md)**. The Markdown file distinguishes sample events from practice entries.

## Worked example for ticket #1048

This example comes from an automated run of the simulator using fictional data. The gateway responded, but the workstation’s configured DNS server timed out. The approved server resolved the portal, which narrowed the fault to the workstation’s DNS settings.

```text
GET https://portal.lab.test → name resolution failed
IP 10.20.0.18/24 · Gateway 10.20.0.1 · DNS 10.20.0.99
ping 10.20.0.1 → 4 replies, 0% loss
nslookup portal.lab.test → timeout via 10.20.0.99
nslookup portal.lab.test 10.20.0.53 → 10.20.0.80
DNS changed to 10.20.0.53 on the lab workstation
GET https://portal.lab.test → 200 OK · Payroll sign-in loaded
```

**Update to Maya** — I corrected the network setting that was preventing your computer from finding the payroll site. The sign-in page now opens. Please try again and let me know if you still have trouble.

## What to look for

| Skill | Evidence in the lab |
| --- | --- |
| Triage | Compare a site-wide outage with a single-user Wi-Fi issue. |
| Troubleshooting | Compare the workstation’s DNS results against a known-good server. |
| Communication | Write a short user update and a technical handoff with the next owner. |
| Verification | Record the retest result before closure. Reopen a recurring fault. |

## How it works

The single HTML file includes the CSS, JavaScript and fictional data. IndexedDB stores tickets on the current device. If unavailable, the app tries local storage and displays a warning if only session storage works. Use one tab and the same file location and browser profile. Clearing browser data may erase work. Export important cases.

This is a personal simulation with scripted diagnostics. It has no authentication, shared backend or connection to real endpoints. Use fictional data only. The sample reports illustrate the expected standard of documentation. They do not represent employment or customer incidents.

## Tests

Run `node test.cjs` with Node.js 22 from the repository root. The tests simulate form input and storage fallback, exercise the diagnostic workflow and check the report text. To check IndexedDB manually, save a note, close and reopen the app and confirm the note appears in the history.


## Screenshots

### Practice queue

<img width="1265" height="1271" alt="SupportDesk queue showing eight fictional tickets and their priorities" src="https://github.com/user-attachments/assets/613b355d-9d40-4eaa-a2da-5c9425294db2" />


### DNS investigation in the simulator

<img width="1265" height="712" alt="Simulated workstation showing the DNS investigation for ticket 1048" src="https://github.com/user-attachments/assets/b903cdef-811c-4d64-b3eb-a8e1e4a84be7" />
