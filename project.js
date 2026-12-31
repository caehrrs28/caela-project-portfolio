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
    environment:"Isolated virtual lab",
    objective:"Measure changes in vulnerability exposure after applying firewall controls and validate SMB and additional TCP ports.",
    work:["Recorded the illustrative 132-finding baseline.","Enabled Windows Firewall and evaluated the resulting scan.","Configured SMB TCP ports 139 and 445 with an inbound rule.","Validated SMB and ports 80, 135, 137, 443, and 3389 with Nmap.","Ran the final Nessus validation scan.","Documented the full lab, screenshots, and analysis."],
    skills:["Firewall configuration","Operating system hardening","Validation scanning","Nmap analysis","Risk reduction","Security reporting"],
    findings:["The baseline included 10 critical, 31 high, 45 medium, 19 low and 27 informational findings.","The intermediate example decreased from 132 to 94 findings.","Final validation reported 63 findings: 2 critical, 8 high, 24 medium, 19 low and 10 informational.","This represented 69 fewer findings, or a 52.3% reduction.","Ports 139 and 445 plus the additional tested ports returned filtered."],
    reports:[{
      title:"Complete lab report",
      pdf:"Caela_Harris_Week4_Lab6_Final.pdf",
      pagesDir:"lab-assets",
      pageCount:6
    },{
      title:"Week 4 lab report",
      pdf:"project-reports/Caela_Harris_Week4-portfolio.pdf"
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
  },
  "linux-bandit": {
    index:"14", title:"Linux Command-Line Security Lab",
    summary:"Linux command-line and SSH practice in a controlled, educational challenge environment.",
    category:"Linux Security", tools:"Linux, SSH, Shell Utilities",
    environment:"Authorized educational lab",
    objective:"Build familiarity with Linux navigation, files, permissions, processes, and secure remote access.",
    work:["Practiced command-line navigation and file inspection.","Used standard shell tools to locate and interpret files.","Reviewed permissions and process behavior.","Applied SSH concepts in a learning environment."],
    skills:["Linux administration","Command-line troubleshooting","File permissions","SSH fundamentals"],
    findings:["The published report has credential-bearing pages removed; challenge passwords and private keys are not included."],
    reports:[{title:"Public summary (credentials removed)",pdf:"project-reports/Caela_Harris_lab1-portfolio.pdf"}]
  },
  "docker-installation": {
    index:"15", title:"Docker Runtime & Service Lab",
    summary:"Hands-on Docker installation and runtime practice for containerized services.",
    category:"Containers & IT Operations", tools:"Docker, Linux",
    environment:"Educational virtual lab",
    objective:"Practice Docker setup, service operation, and basic container workflows.",
    work:["Reviewed Docker installation and runtime steps.","Practiced starting and managing containers.","Documented verification and troubleshooting."],
    skills:["Docker fundamentals","Linux administration","Service management"],
    findings:["Container runtime checks help confirm that services are installed and operating as expected."],
    reports:[{title:"Docker runtime lab",pdf:"project-reports/Caela-labactivity4.5-portfolio.pdf"}]
  },
  "docker-applications": {
    index:"16", title:"Docker Application Deployment",
    summary:"Container-based application deployment and service configuration in an isolated learning environment.",
    category:"Containers & IT Operations", tools:"Docker, Linux",
    environment:"Educational virtual lab",
    objective:"Explore containerized application setup and document the deployment workflow.",
    work:["Reviewed application container setup.","Practiced service configuration and validation.","Recorded the lab workflow and results."],
    skills:["Container deployment","Application configuration","Service validation"],
    findings:["The public report has pages with setup credentials removed."],
    reports:[{title:"Docker application lab",pdf:"project-reports/CaelaHarris_act4-4docker-portfolio.pdf"}]
  },
  "docker-storage": {
    index:"17", title:"Docker Storage & Networking",
    summary:"Exploration of container storage and networking concepts through practical Docker exercises.",
    category:"Containers & Networking", tools:"Docker, Linux",
    environment:"Educational virtual lab",
    objective:"Understand how container storage and network configuration support application services.",
    work:["Reviewed Docker storage and network options.","Practiced container connectivity and persistent-data concepts.","Documented configuration observations."],
    skills:["Container networking","Storage fundamentals","Linux troubleshooting"],
    findings:["Sensitive configuration details have been removed from the published report."],
    reports:[{title:"Docker storage and networking lab",pdf:"project-reports/Caelaactivity4.6-portfolio.pdf"}]
  },
  "python-review": {
    index:"18", title:"Python Learning Review",
    summary:"Review of Python fundamentals and programming concepts through guided exercises.",
    category:"Programming Fundamentals", tools:"Python",
    environment:"Educational lab",
    objective:"Strengthen introductory Python knowledge and apply core programming concepts.",
    work:["Reviewed core language concepts.","Practiced reading and writing Python code.","Recorded learning outcomes and areas for continued practice."],
    skills:["Python fundamentals","Programming logic","Technical learning"],
    findings:["The review documents foundational practice and continued learning goals."],
    reports:[{title:"Python review",pdf:"project-reports/CaelaHarris_python6review-portfolio.pdf"}]
  },
  "windows-powershell": {
    index:"19", title:"Windows PowerShell Lab",
    summary:"Introduction to Windows PowerShell for command-line administration and system tasks.",
    category:"Windows Administration", tools:"Windows PowerShell",
    environment:"Windows educational lab",
    objective:"Practice PowerShell commands and understand their role in Windows system administration.",
    work:["Reviewed PowerShell command usage.","Practiced common administrative tasks.","Documented command-line observations."],
    skills:["PowerShell fundamentals","Windows administration","Command-line troubleshooting"],
    findings:["PowerShell provides a repeatable interface for common administrative tasks."],
    reports:[{title:"Windows PowerShell lab",pdf:"project-reports/CaelaHarris-act3-9Windowspowershell-portfolio.pdf"}]
  },
  "package-management": {
    index:"20", title:"Linux Package Management",
    summary:"Practice with software package managers and package installation workflows.",
    category:"Linux Administration", tools:"Linux Package Managers",
    environment:"Educational virtual lab",
    objective:"Understand package manager workflows for installing and maintaining software.",
    work:["Reviewed package manager commands and repositories.","Practiced software installation and package maintenance.","Documented package management concepts."],
    skills:["Linux administration","Software installation","Command-line operations"],
    findings:["Package managers support consistent software installation and update workflows."],
    reports:[{title:"Package manager lab",pdf:"project-reports/HarrisCaela_Act1-6PackageManagers-portfolio.pdf"}]
  },
  "ansible-inventory": {
    index:"21", title:"Ansible Inventory & Automation",
    summary:"Configuration-management lab covering Ansible inventory, SSH connectivity, and repeatable administration.",
    category:"Automation & Systems Administration", tools:"Ansible, Linux, SSH",
    environment:"Authorized virtual lab",
    objective:"Practice organizing managed hosts and validating automation connectivity.",
    work:["Reviewed Ansible inventory structure.","Configured and validated lab connectivity.","Documented automation setup and troubleshooting."],
    skills:["Ansible fundamentals","Configuration management","Linux administration","Automation"],
    findings:["Published pages containing host details have been removed."],
    reports:[{title:"Ansible inventory lab",pdf:"project-reports/Harris_Caela_act3-7AnsibleInventory-portfolio.pdf"}]
  },
  "azure-networking": {
    index:"22", title:"Azure Virtual Networking",
    summary:"Cloud infrastructure lab covering virtual machines, networking, and load-balancing concepts.",
    category:"Cloud Infrastructure", tools:"Microsoft Azure, Virtual Networking",
    environment:"Azure educational lab",
    objective:"Explore core cloud networking components and their role in connecting and distributing application traffic.",
    work:["Reviewed virtual network and virtual machine configuration.","Explored load-balancing concepts.","Documented cloud networking workflow."],
    skills:["Cloud fundamentals","Virtual networking","Infrastructure documentation"],
    findings:["Account and infrastructure identifiers have been removed from the public report."],
    reports:[{title:"Azure networking lab",pdf:"project-reports/harriscactivity3.4-portfolio.pdf"}]
  },
  "azure-static-website": {
    index:"23", title:"Azure Storage Static Website",
    summary:"Configuration of a cloud storage account and static website hosting.",
    category:"Cloud Storage & Web Hosting", tools:"Microsoft Azure Storage",
    environment:"Azure educational lab",
    objective:"Practice enabling static website hosting and reviewing storage-account configuration.",
    work:["Configured a storage account for static website hosting.","Reviewed website content and endpoint setup.","Documented the configuration workflow."],
    skills:["Cloud storage","Static website hosting","Azure fundamentals"],
    findings:["Sensitive account and subscription details have been removed from the published report."],
    reports:[{title:"Azure storage static website lab",pdf:"project-reports/HarrisCActivity3.5-portfolio.pdf"}]
  },
  "network-design": {
    index:"24", title:"Law Firm Network Design",
    summary:"Network planning project for a law-firm environment, including infrastructure requirements and implementation planning.",
    category:"Network Design", tools:"TCP/IP, Network Planning",
    environment:"Academic business-network project",
    objective:"Plan a structured network design aligned with business roles and operational needs.",
    work:["Reviewed organizational networking requirements.","Planned network components and addressing.","Documented implementation considerations and project requirements."],
    skills:["Network design","IP addressing fundamentals","Requirements analysis","Technical documentation"],
    findings:["Addressing and identifying details have been removed from selected report pages before publication."],
    reports:[{title:"Network design project report",pdf:"project-reports/ITE119ProjectReport.CAELAHARRIS-portfolio.pdf"}]
  },
  "ldap-nextcloud": {
    index:"25", title:"LDAP Integration with Nextcloud",
    summary:"Directory-service integration lab connecting Nextcloud authentication with LDAP.",
    category:"Identity & Access Management", tools:"LDAP, Nextcloud, Active Directory",
    environment:"Educational directory-services lab",
    objective:"Explore centralized authentication and directory integration for a collaboration platform.",
    work:["Reviewed directory-service authentication concepts.","Configured the integration workflow.","Documented validation and troubleshooting."],
    skills:["LDAP fundamentals","Identity integration","Authentication troubleshooting"],
    findings:["Sensitive authentication details have been removed from the published report."],
    reports:[{title:"LDAP and Nextcloud integration lab",pdf:"project-reports/LDAPIntegration-portfolio.pdf"}]
  },
  "security-plan": {
    index:"26", title:"Organizational Security Plan",
    summary:"Group project developing a security plan with policies, responsibilities, and risk-management practices.",
    category:"Governance, Risk & Compliance", tools:"Security Policy, Risk Management",
    environment:"Academic organization case study",
    objective:"Develop a practical security plan that defines governance, roles, and organizational safeguards.",
    work:["Reviewed organizational security needs.","Developed policy and governance recommendations.","Documented responsibilities and risk-management practices."],
    skills:["Security policy","Governance","Risk management","Technical writing"],
    findings:["Sensitive pages have been removed from the public copy."],
    reports:[{title:"Security plan project",pdf:"project-reports/Group2_Security_Plan_week4-portfolio.pdf"}]
  },
  "bsimm-assessment": {
    index:"27", title:"BSIMM13 Application Security Assessment",
    summary:"Assessment of application security practices using the BSIMM13 framework.",
    category:"Application Security & Maturity", tools:"BSIMM13",
    environment:"Academic application-security assessment",
    objective:"Use a recognized maturity framework to review and organize application security practices.",
    work:["Reviewed application security framework practices.","Evaluated maturity themes and activities.","Documented assessment observations."],
    skills:["Application security","Maturity assessment","Framework analysis","Technical reporting"],
    findings:["The assessment organizes security practices into a structured maturity review."],
    reports:[{title:"BSIMM13 assessment",pdf:"project-reports/HarrisCaela_week2-portfolio.pdf"}]
  },
  "threat-protection-week4": {
    index:"28", title:"Threat Protection Week 4 Lab",
    summary:"Cybersecurity lab report documenting threat-protection concepts and hands-on learning.",
    category:"Threat Protection & Testing", tools:"Security Assessment Tools",
    environment:"Authorized educational lab",
    objective:"Document threat-protection learning activities and security assessment observations.",
    work:["Completed the assigned threat-protection activities.","Recorded observations and learning outcomes.","Prepared a concise lab report."],
    skills:["Security fundamentals","Assessment documentation","Technical communication"],
    findings:["A page containing identifying information has been removed from the public copy."],
    reports:[{title:"Week 4 lab report",pdf:"project-reports/Caela_Harris_Week4-portfolio.pdf"}]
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
