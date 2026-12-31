const projects = {
  nessus: {
    index:"01", title:"Nessus Vulnerability Assessment",
    summary:"Controlled vulnerability scanning using Nessus Essentials to identify, classify, and remediate security weaknesses.",
    category:"Vulnerability Management", tools:"Nessus Essentials, Kali Linux, Windows 7",
    environment:"Isolated virtual lab",
    objective:"Practice configuring vulnerability scans, interpreting findings, prioritizing severity, and evaluating remediation recommendations.",
    work:["Configured a Nessus Essentials scan against the Windows 7 target.","Documented total findings and severity distribution.","Identified critical and high vulnerabilities for prioritization.","Reviewed CVSS ratings and remediation guidance.","Produced a technical report and troubleshooting notes."],
    skills:["Vulnerability scanning","CVE identification","CVSS severity analysis","Remediation assessment","Technical reporting"],
    findings:["Critical and high findings received priority.","The assessment emphasized validating fixes rather than relying on scan volume alone.","Findings supported follow-up hardening and patch validation."]
  },
  "windows-firewall": {
    index:"02", title:"Windows 7 Remediation Scanning",
    summary:"Remediation validation assessing how Windows Firewall restrictions affect Nessus findings and network exposure.",
    category:"Vulnerability Management & Hardening", tools:"Nessus, Nmap, Kali Linux, Windows 7",
    environment:"Proxmox / 172.16.1.111",
    objective:"Measure changes in vulnerability exposure after applying firewall controls and validate SMB and additional TCP ports.",
    work:["Recorded the illustrative 132-finding baseline.","Enabled Windows Firewall and evaluated the resulting scan.","Configured SMB TCP ports 139 and 445 with an inbound rule.","Validated SMB and ports 80, 135, 137, 443, and 3389 with Nmap.","Ran the final Nessus validation scan.","Documented the full lab, screenshots, and analysis."],
    skills:["Firewall configuration","Operating system hardening","Validation scanning","Nmap analysis","Risk reduction","Security reporting"],
    findings:["The baseline included 10 critical, 31 high, 45 medium, 19 low and 27 informational findings.","The intermediate example decreased from 132 to 94 findings.","Final validation reported 63 findings: 2 critical, 8 high, 24 medium, 19 low and 10 informational.","This represented 69 fewer findings, or a 52.3% reduction.","Ports 139 and 445 plus the additional tested ports returned filtered."],
    reports:[{
      title:"Complete lab report",
      pdf:"Caela_Harris_Week4_Lab6_Final.pdf",
      pagesDir:"lab-assets",
      pageCount:6
    }]
  },
  "network-recon": {
    index:"03", title:"Network Reconnaissance & Port Scanning",
    summary:"Host discovery and service enumeration against authorized lab systems using Nmap and Kali Linux.",
    category:"Network Security", tools:"Nmap, Kali Linux, Metasploitable",
    environment:"Authorized virtual lab",
    objective:"Identify active hosts, open ports, exposed services, and network paths using controlled reconnaissance.",
    work:["Identified target hosts and IP addressing.","Performed TCP and targeted service scans.","Mapped open ports to common protocols and services.","Documented filtered versus open states.","Translated results into network security observations."],
    skills:["Network discovery","Port scanning","Service identification","TCP/IP analysis","Technical documentation"],
    findings:["Reconnaissance findings helped distinguish reachable services from filtered or unavailable services.","Port and service results informed follow-up exposure analysis and validation."]
  },
  eternalblue: {
    index:"04", title:"EternalBlue Security Assessment",
    summary:"Academic assessment of MS17-010, SMB exposure, unpatched Windows operating systems, and exploit risk.",
    category:"Exploit Analysis", tools:"Metasploit, Kali Linux, Windows 7",
    environment:"Authorized academic lab",
    objective:"Understand the impact of an unpatched SMB vulnerability and demonstrate why patching and network segmentation matter.",
    work:["Researched MS17-010 and the EternalBlue exploit chain.","Reviewed SMB service exposure.","Performed authorized security testing in an isolated lab.","Evaluated potential system impact.","Documented patch and compensating-control recommendations."],
    skills:["Vulnerability research","Exploit analysis","SMB security","Patch management","Risk assessment"],
    findings:["Outdated systems and exposed SMB services significantly increase risk.","Firewall filtering is a compensating control, not a replacement for patches.","The lab reinforced responsible use and isolated testing boundaries."]
  },
  samba: {
    index:"05", title:"Samba Security Assessment",
    summary:"Assessment of Linux Samba exposure, service enumeration, and remote code execution risk.",
    category:"Linux Security", tools:"Kali Linux, Metasploit, Metasploitable",
    environment:"Isolated educational lab",
    objective:"Evaluate Samba-related vulnerabilities and the importance of secure service configuration.",
    work:["Enumerated Samba services.","Identified unnecessary network exposure.","Reviewed vulnerable service configurations.","Practiced isolated security testing.","Proposed patching and access-control improvements."],
    skills:["Linux security","Service enumeration","Vulnerability identification","Network security","Security testing"],
    findings:["Samba services should be limited to approved hosts and necessary functions.","Service-specific patching and configuration are required to reduce exploitability."]
  },
  "pci-dss": {
    index:"06", title:"PCI DSS Security Audit",
    summary:"Academic SAQ D audit of a simulated e-commerce organization and its protection of payment information.",
    category:"Compliance & GRC", tools:"PCI DSS SAQ D, Documentation Tools",
    environment:"Simulated e-commerce organization",
    objective:"Evaluate controls, identify compliance gaps, and recommend improvements for payment-card data protection.",
    work:["Reviewed network and access-control requirements.","Evaluated password management and data protection.","Assessed vulnerability management and system configuration.","Documented evidence and compliance gaps.","Created prioritized remediation recommendations."],
    skills:["Security auditing","Compliance reporting","Access control","Data protection","Technical writing"],
    findings:["The audit identified areas where access, encryption, configuration, and vulnerability practices required improvement.","Compliance should be demonstrated through repeatable evidence and remediation validation."],
    reports:[
      {
        title:"PCI DSS audit assignment",
        pdf:"pci-audit-assets/Week3Group-redacted.pdf",
        pagesDir:"pci-audit-assets/week3-pages",
        pageCount:161
      },
      {
        title:"SnowBe audit report",
        pdf:"pci-audit-assets/SnowBeAuditReport-redacted.pdf",
        pagesDir:"pci-audit-assets/snowbe-pages",
        pageCount:8
      }
    ]
  },
  "risk-assessment": {
    index:"07", title:"Information Security Risk Assessment",
    summary:"A structured assessment of organizational assets, threats, vulnerabilities, likelihood, impact, and risk treatment.",
    category:"Governance, Risk & Compliance", tools:"NIST SP 800-30, NIST CSF, ISO 31000, ISO 27005",
    environment:"Academic financial-services case study",
    objective:"Apply recognized risk-management frameworks to identify and prioritize information security risks for a financial organization.",
    work:["Defined assessment scope, objectives, assets, and business context.","Identified threats, vulnerabilities, and existing safeguards.","Evaluated likelihood and impact using a repeatable risk method.","Prioritized risks and considered treatment options.","Documented recommendations and ongoing review activities."],
    skills:["Information security risk assessment","Framework analysis","Threat and vulnerability identification","Risk prioritization","Governance documentation"],
    findings:["The assessment compared NIST and ISO guidance for a hybrid financial-services environment.","Risk scoring supports consistent prioritization when paired with business impact and asset context.","The assessment emphasizes ownership, treatment decisions, documentation, and periodic review."],
    reports:[{
      title:"Complete risk assessment",
      pdf:"risk-assessment-assets/Group4_A1.8-2-redacted.pdf",
      pagesDir:"risk-assessment-assets/pages",
      pageCount:55
    }]
  },
  cmmc: {
    index:"08", title:"Security Maturity Assessment",
    summary:"CMMC-based evaluation of security maturity and risk-based improvement priorities.",
    category:"Governance, Risk & Compliance", tools:"CMMC, Maturity and Importance Ratings",
    environment:"Simulated organization",
    objective:"Assess security maturity and prioritize improvements using maturity and organizational importance ratings.",
    work:["Mapped practices to CMMC domains.","Recorded maturity and importance ratings.","Identified security gaps.","Prioritized improvements by risk and impact.","Created an improvement plan."],
    skills:["Security maturity evaluation","Risk prioritization","Gap analysis","Governance","Compliance planning"],
    findings:["Maturity assessments convert broad security gaps into actionable priorities.","The highest-value improvements combined high organizational importance with weak maturity."]
  },
  "secure-sdlc": {
    index:"09", title:"Secure System Development Life Cycle",
    summary:"Security planning across system development, implementation, operation, maintenance, and retirement.",
    category:"Secure Engineering", tools:"NIST SP 800-160, NIST SSDF, Microsoft SDL",
    environment:"Academic system lifecycle project",
    objective:"Develop a secure lifecycle plan that integrates security controls into every system phase.",
    work:["Defined security requirements.","Integrated threat modeling and secure design.","Established implementation controls.","Created testing and acceptance criteria.","Addressed operations, maintenance, and retirement."],
    skills:["Secure engineering","Security requirements","Risk management","Control planning","Lifecycle management"],
    findings:["Security is most effective when included from planning through retirement.","Requirements, validation, and ownership should be documented for each lifecycle phase."]
  },
  policy: {
    index:"10", title:"Security Policy Development",
    summary:"Creation of organizational security policy documentation for access, governance, and compliance.",
    category:"Governance & Policy", tools:"Security Documentation, Business Policy Templates",
    environment:"Simulated business environment",
    objective:"Establish clear, consistent, and enforceable security expectations.",
    work:["Reviewed organizational security needs.","Drafted policy requirements and responsibilities.","Defined access and compliance expectations.","Aligned policy language with operational controls.","Documented review and enforcement processes."],
    skills:["Security governance","Policy writing","Compliance","Access management","Professional documentation"],
    findings:["Policies are effective only when they are communicated, owned, measurable, and supported by technical controls."]
  },
  osint: {
    index:"11", title:"Open-Source Intelligence Research",
    summary:"Use of publicly available sources to support defensive security analysis and authorized assessments.",
    category:"Threat Intelligence", tools:"VirusTotal, Shodan, Have I Been Pwned, OSINT Framework",
    environment:"Public-source defensive research",
    objective:"Demonstrate lawful OSINT workflows for identifying external exposure and security context.",
    work:["Researched public indicators and internet exposure.","Compared publicly available threat and breach information.","Documented data provenance and confidence.","Evaluated findings from a defensive perspective.","Recorded investigation steps and limitations."],
    skills:["Threat intelligence","Public-source research","Attack-surface identification","Security investigation","Documentation"],
    findings:["Public information can support defensive decisions but requires validation.","Source context and collection scope should be documented to avoid false conclusions."]
  },
  "virtual-lab": {
    index:"12", title:"Virtual Cybersecurity Lab",
    summary:"A Proxmox-based environment for vulnerability, network, exploit, and system security exercises.",
    category:"Virtualization & Lab Operations", tools:"Proxmox, Kali Linux, Windows 7, Metasploitable, Nessus",
    environment:"Isolated virtual lab",
    objective:"Build and troubleshoot a repeatable environment for authorized cybersecurity practice.",
    work:["Configured virtual machines and network connectivity.","Installed and tested Kali Linux and security tools.","Troubleshot IP, DNS, and service connectivity.","Executed Nessus and Nmap assessments.","Documented procedures and verification steps."],
    skills:["Virtualization","System administration","Network troubleshooting","Tool configuration","Technical problem-solving"],
    findings:["Repeatable snapshots and network isolation improved test reliability.","Documented configuration and validation steps reduced troubleshooting time."]
  },
  hammercorp: {
    index:"13", title:"OWASP ZAP, Privacy & SSL/TLS Assessment",
    summary:"Web application, privacy, customer data, FTP, and TLS assessment of the HammerCorp eCommerce environment.",
    category:"Web Security & Privacy", tools:"OWASP ZAP, Qualys SSL Labs, badssl.com",
    environment:"HammerCorp lab / Amazon.com external review",
    objective:"Identify web application weaknesses, privacy risks, payment-data exposure, and TLS configuration issues.",
    work:["Ran OWASP ZAP against the HammerCorp eCommerce server.","Reviewed medium, low, and informational findings.","Assessed HammerCorp HTTP, FTP, password, and privacy controls.","Reviewed customer and credit-card data exposure.","Analyzed badssl.com and Amazon.com with Qualys SSL Labs.","Produced recommendations and a final lab write-up."],
    skills:["OWASP ZAP","Web security","Privacy assessment","PCI DSS awareness","TLS analysis","Risk reporting"],
    findings:["OWASP ZAP found 0 high-risk vulnerabilities.","Medium findings: missing anti-CSRF tokens, missing CSP, and an outdated jQuery library.","Low findings: cookie flags and attributes, missing headers, timestamp disclosure, URL disclosure, and session behavior.","The website used HTTP, offered a weak 3–20-character password requirement, and exposed files through anonymous FTP.","Amazon.com received a B grade for TLS 1.0/1.1 support and missing HSTS; badssl.com demonstrated TLS_FALLBACK_SCSV downgrade prevention."],
    reports:[{
      title:"Complete lab report",
      pdf:"Caela_HarrisLab2.1.pdf",
      pagesDir:"lab2-assets",
      pageCount:9
    }]
  }
};

const ids = Object.keys(projects);
const params = new URLSearchParams(window.location.search);
const id = projects[params.get("id")] ? params.get("id") : "nessus";
const project = projects[id];
const position = ids.indexOf(id);

document.title = `${project.title} | Caela Harris`;
document.getElementById("project-index").textContent = project.index;
document.getElementById("project-title").textContent = project.title;
document.getElementById("project-summary").textContent = project.summary;
document.getElementById("project-category").textContent = project.category;
document.getElementById("project-tools").textContent = project.tools;
document.getElementById("project-environment").textContent = project.environment;
document.getElementById("project-objective").textContent = project.objective;

const listItems = (target, values) =>
  document.getElementById(target).replaceChildren(...values.map(value => {
    const item = document.createElement("li");
    item.textContent = value;
    return item;
  }));

listItems("project-work", project.work);
listItems("project-skills", project.skills);
document.getElementById("project-findings").innerHTML =
  project.findings.map((finding, index) =>
    `<article><span>${String(index + 1).padStart(2, "0")}</span><p>${finding}</p></article>`
  ).join("");

const previous = projects[ids[Math.max(0, position - 1)]];
const next = projects[ids[Math.min(ids.length - 1, position + 1)]];
document.getElementById("previous-project").href = `project.html?id=${ids[Math.max(0, position - 1)]}`;
document.querySelector("#previous-project strong").textContent = previous.title;
document.getElementById("next-project").href = `project.html?id=${ids[Math.min(ids.length - 1, position + 1)]}`;
document.querySelector("#next-project strong").textContent = next.title;

if (project.reports) {
  const section = document.getElementById("detail-reports");
  const container = document.getElementById("detail-reports-content");
  section.hidden = false;

  project.reports.forEach(reportData => {
    const report = document.createElement("article");
    report.className = "detail-report";

    const heading = document.createElement("div");
    heading.className = "detail-report-heading";
    const title = document.createElement("h3");
    title.textContent = reportData.title;
    const download = document.createElement("a");
    download.href = reportData.pdf;
    download.download = "";
    download.textContent = "Download PDF ↓";
    heading.append(title, download);

    const frame = document.createElement("iframe");
    frame.title = reportData.title;
    frame.src = `${reportData.pdf}#view=FitH`;

    const pages = document.createElement("div");
    pages.className = "detail-pages";
    for (let pageNumber = 1; pageNumber <= reportData.pageCount; pageNumber += 1) {
      const page = `${reportData.pagesDir}/page-${pageNumber}.jpg`;
      const link = document.createElement("a");
      link.href = page;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      const image = document.createElement("img");
      image.src = page;
      image.alt = `${reportData.title}, page ${pageNumber}`;
      image.loading = "lazy";
      const caption = document.createElement("span");
      caption.textContent = `${String(pageNumber).padStart(2, "0")} / Report page`;
      link.append(image, caption);
      pages.append(link);
    }

    report.append(heading, frame, pages);
    container.append(report);
  });
}
