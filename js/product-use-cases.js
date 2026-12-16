(() => {
    "use strict";

    const dialog = document.querySelector("#use-case-dialog");
    if (!dialog || typeof dialog.showModal !== "function") return;

    const cases = {
        banking: {
            title: "Trace one customer’s cash-in to cash-out journey",
            summary: "Banking · Customer data lineage · Illustrative review-effort scenario",
            problem: "Cash-in and cash-out records can be spread across branches, ATMs, transfers, and payment systems. Operations reviewers may need to reconcile identifiers and reconstruct a customer-level timeline by hand.",
            solution: "Connect approved source events using governed customer and account identifiers. Show source-to-insight lineage, flag unmatched or conflicting records, and route exceptions to a human reviewer. The workflow supports investigation; it does not make customer eligibility or risk decisions.",
            beforeTime: "15 min / customer trace",
            afterTime: "7 min / assisted trace",
            saving: "Illustrative estimate: 8 minutes less review preparation per trace (about 53%). Human review remains in the process.",
            impactBefore: "Disconnected event records; reviewers assemble context across systems; exceptions and source history can take extra effort to verify.",
            impactAfter: "A customer-level event timeline with traceable sources; reviewers focus on exceptions, data quality, and accountable decisions."
        },
        insurance: {
            title: "Support policy and claims operations",
            summary: "Insurance · Agent AI automation · Illustrative review-effort scenario",
            problem: "Claims and policy requests often arrive with long forms and supporting documents. Staff can spend time locating key facts, classifying documents, and preparing a case summary before review.",
            solution: "Use AI to extract requested fields, classify documents, draft a source-linked summary, and suggest a queue. Route low-confidence or incomplete cases to an employee; keep claim assessment and settlement decisions with authorized staff.",
            beforeTime: "18 min / intake review",
            afterTime: "10 min / assisted review",
            saving: "Illustrative estimate: 8 minutes less review preparation per intake (about 44%). Final claim decisions stay with authorized staff.",
            impactBefore: "Manual document sorting and note preparation; limited at-a-glance visibility into missing information and case context.",
            impactAfter: "A structured intake and review-ready summary; staff attention shifts to exceptions, missing evidence, and customer needs."
        },
        monetization: {
            title: "Assess value across payments and debt",
            summary: "Banking · Governed monetization analysis · Illustrative review-effort scenario",
            problem: "Analysts may rely on separate payment, deposit, and repayment reports to compare service opportunities. Inconsistent definitions make scenarios harder to review and explain.",
            solution: "Build governed, reproducible analyses over approved aggregated or appropriately permissioned data. Compare service and portfolio scenarios, document assumptions, and include suitability, privacy, and risk review before action.",
            beforeTime: "30 min / scenario review",
            afterTime: "18 min / governed review",
            saving: "Illustrative estimate: 12 minutes less analysis preparation per scenario (40%). This is not a forecast of revenue or customer outcomes.",
            impactBefore: "Repeated manual reconciliation; assumptions can vary between analyses; evidence and approvals are harder to assemble.",
            impactAfter: "Comparable scenarios with documented definitions and traceable inputs; commercial decisions receive explicit risk and suitability review."
        },
        governance: {
            title: "Make trusted data a product pillar",
            summary: "Data governance · Quality, lineage, and access · Illustrative review-effort scenario",
            problem: "Data and AI reviews can require teams to gather ownership, quality, lineage, and access information from separate documents and system owners.",
            solution: "Bring approved catalog, quality, lineage, and access metadata into a consistent review view. Surface missing evidence and route policy decisions to data owners and governance leads.",
            beforeTime: "25 min / asset review",
            afterTime: "15 min / guided review",
            saving: "Illustrative estimate: 10 minutes less evidence-gathering per asset review (40%). Policy approval remains with accountable owners.",
            impactBefore: "Evidence gathered through repeated follow-ups; gaps and ownership can be difficult to spot early.",
            impactAfter: "A more consistent evidence pack with visible gaps, clear ownership, and traceable governance decisions."
        }
    };

    const matrixGroups = [
        {
            heading: "AI Kitchen and insurance business operations",
            image: "img/use-cases/insurance-operations.svg",
            cases: [
                { id: "rm-uc-01", title: "Identify premium leakage across insurance policies", area: "Insurance · Premium audit · AI analytics", problem: "Billed premiums may not match policy coverage, employee volumes, exclusions, or contract terms. Underwriters and auditors manually compare reports and policy records to find discrepancies.", solution: "Analyze policy, billing, census, and exclusion information to identify potential leakage, explain contributing factors, and present evidence for business review.", unit: "policy investigation", before: 30, after: 12, saved: 18, percent: 60, impactBefore: "Manual comparisons across reports; potential leakage may go unidentified; limited visibility into discrepancies.", impactAfter: "Automated identification of potential leakage, evidence-backed explanations, and auditor focus on high-value exceptions.", source: "RM EY AI POC Document Draft1" },
                { id: "rm-uc-02", title: "Detect flat premium trends in insurance policies", area: "Insurance · Premium monitoring · Risk analytics", problem: "Consistently flat premiums may indicate missing adjustments, employee participation changes, or billing inconsistencies. Finding these patterns requires manual review of historical premiums.", solution: "Analyze premium trends over defined periods, flag unusual flat patterns, and prepare explanations and audit recommendations.", unit: "policy", before: 20, after: 7, saved: 13, percent: 65, impactBefore: "Manual trend analysis, inconsistent identification, and delayed audit prioritization.", impactAfter: "Automated trend detection, explainable risk indicators, and prioritized policy review.", source: "Day 2 Items Need to Work On the RSLI Side" },
                { id: "rm-uc-03", title: "Identify premium variances across billing periods", area: "Insurance · Billing operations · Variance detection", problem: "Premiums can fluctuate between billing periods because of enrollment, coverage, pricing, or adjustments. Operations teams must determine manually whether a change is expected or needs investigation.", solution: "Compare premiums across selected periods, calculate percentage changes, flag unusual movements, and explain potential contributing factors.", unit: "variance", before: 18, after: 6, saved: 12, percent: 67, impactBefore: "Manual reconciliation and difficulty distinguishing expected changes from exceptions.", impactAfter: "Faster variance detection with contextual explanations and targeted investigation.", source: "RE: Prod Rollout for Business User Testing for Day 1 Enhancements for all three use cases" },
                { id: "rm-uc-04", title: "Detect employee census variances", area: "Insurance · Census reconciliation · Data quality", problem: "Employee counts and coverage volumes may differ across quoted, received, and billed information, creating premium inaccuracies and manual reconciliation work.", solution: "Compare employee volumes, policy information, and premium data across reporting periods; flag unmatched policies and explain discrepancies with traceable source records.", unit: "policy", before: 25, after: 9, saved: 16, percent: 64, impactBefore: "Spreadsheet comparisons, missing policy matches, and lengthy reconciliation.", impactAfter: "Automated variance identification, exception reporting, and faster investigation.", source: "RE: Prod Rollout for Business User Testing for Day 1 Enhancements for all three use cases" },
                { id: "rm-uc-05", title: "Prioritize insurance policies for premium audit", area: "Insurance · Audit operations · Risk prioritization", problem: "Auditors may review large policy volumes without a consistent way to identify cases for immediate attention, increasing preparation effort and delaying investigations.", solution: "Consolidate exception findings, recommend policies for review, and provide explanations and supporting evidence. Auditors select and resolve cases.", unit: "audit candidate", before: 35, after: 15, saved: 20, percent: 57, impactBefore: "Manual policy selection and fragmented audit evidence.", impactAfter: "Risk-informed prioritization, centralized audit worklists, and documented decisions.", source: "Access Provisioning and Day 2 Items Need to Work On the RSLI Side" }
            ]
        },
        {
            heading: "Enterprise knowledge and generative AI",
            image: "img/use-cases/enterprise-knowledge.svg",
            cases: [
                { id: "rm-uc-06", title: "Find enterprise knowledge across disconnected systems", area: "Enterprise operations · Knowledge management · Generative AI", problem: "Employees may spend hours searching different systems, documents, teams, and email conversations to find reliable business information.", solution: "Retrieve information from approved enterprise repositories, summarize relevant content, and provide source references through a centralized assistant.", unit: "information request", before: 30, after: 5, saved: 25, percent: 83, impactBefore: "Fragmented information, repeated questions, and inconsistent responses.", impactAfter: "Faster knowledge discovery, reusable information, and source-grounded answers.", source: "RM_Hub_User_Guide_ECO" },
                { id: "rm-uc-07", title: "Answer claims operations questions using AI", area: "Insurance · Claims operations · Knowledge assistant", problem: "Claims professionals consult procedure manuals and operational guidelines to answer process questions; locating correct information can delay routine work.", solution: "Retrieve approved Enterprise Claim Operations documentation and generate cited answers for examiner review.", unit: "question", before: 20, after: 4, saved: 16, percent: 80, impactBefore: "Repeated manual document searches and reliance on individual expertise.", impactAfter: "Faster access to relevant procedures and more consistent knowledge sharing.", source: "RM_Hub_User_Guide_ECO" },
                { id: "rm-uc-08", title: "Simplify underwriting knowledge discovery", area: "Insurance · Underwriting · Generative AI", problem: "Underwriters may search multiple documents to understand product rules, underwriting guidelines, eligibility requirements, and procedures.", solution: "Search approved underwriting documentation and return relevant passages, summaries, and references for review.", unit: "inquiry", before: 25, after: 6, saved: 19, percent: 76, impactBefore: "Slow guideline discovery and repeated consultation with subject matter experts.", impactAfter: "Faster retrieval of approved guidance and more consistent information access.", source: "Potential RM Knowledge webpage content" },
                { id: "rm-uc-09", title: "Improve sales and customer service knowledge access", area: "Insurance · Customer service · AI assistance", problem: "Customer-facing employees may navigate multiple knowledge repositories before answering policy, service, or operational questions.", solution: "Retrieve approved information and present concise answers with source references through a Sales & Customer Solutions assistant.", unit: "inquiry", before: 15, after: 4, saved: 11, percent: 73, impactBefore: "Longer information searches and inconsistent access to guidance.", impactAfter: "Faster responses, reduced searching, and better access to standardized information.", source: "Potential RM Knowledge webpage content" },
                { id: "rm-uc-10", title: "Connect enterprise knowledge across business applications", area: "Enterprise technology · Knowledge integration · AI search", problem: "Information is distributed across applications such as RM Connect, Salesforce, Workday, EIS, and ClaimVantage, requiring employees to search each separately.", solution: "Connect approved repositories through a governed retrieval layer that enforces source permissions and supports cross-system discovery.", unit: "cross-system search", before: 40, after: 10, saved: 30, percent: 75, impactBefore: "Application switching, duplicated searches, and fragmented context.", impactAfter: "Unified knowledge discovery with traceable sources and access controls.", source: "RM Knowledge Change Plan" }
            ]
        },
        {
            heading: "EDP release management and engineering automation",
            image: "img/use-cases/release-engineering.svg",
            cases: [
                { id: "rm-uc-11", title: "Validate deployment artifacts automatically", area: "Data engineering · Release management · Automation", problem: "Reviewers manually compare deployment trackers, SharePoint folders, instruction workbooks, and required artifacts to determine whether packages are complete.", solution: "Reconcile deployment records against SharePoint evidence and flag missing or inconsistent artifacts.", unit: "deployment package", before: 60, after: 15, saved: 45, percent: 75, impactBefore: "Manual folder navigation, missed artifacts, and inconsistent validation.", impactAfter: "Automated completeness checks, discrepancy reports, and auditable release evidence.", source: "Automated Deployment Validation Solution" },
                { id: "rm-uc-12", title: "Automate SQL code quality review", area: "Data engineering · SQL governance · AI code review", problem: "SQL reviewers manually inspect scripts for coding-standard violations, inefficient patterns, missing controls, and deployment issues.", solution: "Combine deterministic rules and LLM analysis to identify issues, classify severity, and generate recommendations.", unit: "SQL script", before: 45, after: 15, saved: 30, percent: 67, impactBefore: "Time-consuming code inspection and inconsistent review documentation.", impactAfter: "Standardized findings, faster initial reviews, and documented technical recommendations.", source: "Automated Deployment Validation Solution" },
                { id: "rm-uc-13", title: "Identify SQL performance optimization opportunities", area: "Data engineering · Database performance · AI optimization", problem: "Complex SQL may contain inefficient joins, unnecessary scans, poor filtering, or other performance issues that take specialized expertise to find.", solution: "Analyze SQL statically to suggest optimization opportunities and alternative query structures; validate recommendations with execution plans and controlled testing.", unit: "query", before: 90, after: 30, saved: 60, percent: 67, impactBefore: "Manual performance analysis and delayed optimization.", impactAfter: "Faster identification of candidate improvements and more consistent technical review.", source: "Automated Deployment Validation Solution" },
                { id: "rm-uc-14", title: "Assess release readiness before deployment", area: "IT operations · Release governance · Risk management", problem: "Release managers evaluate documentation, test evidence, deployment instructions, rollback readiness, and technical reviews before deciding if a release is ready.", solution: "Consolidate release evidence, highlight unresolved issues, and produce a readiness recommendation for authorized reviewers.", unit: "release", before: 75, after: 20, saved: 55, percent: 73, impactBefore: "Fragmented evidence collection and subjective readiness preparation.", impactAfter: "Consistent readiness reporting, visible exceptions, and improved auditability.", source: "Automated Deployment Validation Solution" },
                { id: "rm-uc-15", title: "Reconcile Azure DevOps work items with deployment evidence", area: "DevOps · Release traceability · Automation", problem: "Deployment reviewers manually verify whether Azure DevOps work items, code changes, pipelines, and deployment records correspond.", solution: "Match work items, repository references, pipeline executions, and supporting artifacts in release-validation workflows.", unit: "work item", before: 20, after: 5, saved: 15, percent: 75, impactBefore: "Manual cross-system reconciliation and incomplete traceability.", impactAfter: "Connected release evidence, faster discrepancy identification, and improved audit records.", source: "Automated Deployment Validation Solution" },
                { id: "rm-uc-16", title: "Verify deployment rollback readiness", area: "IT operations · Deployment risk · Automated validation", problem: "Deployment instructions may lack rollback scripts or pipeline details, leaving reviewers to manually verify recovery information.", solution: "Check each applicable instruction for an associated rollback script or approved pipeline reference; flag missing or inconsistent evidence.", unit: "deployment item", before: 25, after: 7, saved: 18, percent: 72, impactBefore: "Missing rollback evidence may only be discovered late.", impactAfter: "Earlier detection of recovery-documentation gaps and more reliable readiness reviews.", source: "RM artifact-validation discussion" },
                { id: "rm-uc-17", title: "Generate deployment discrepancy reports", area: "Release management · Compliance · Automated reporting", problem: "Reviewers manually document missing files, incorrect mappings, incomplete instructions, and inconsistent deployment records.", solution: "Generate reports showing affected work items, evidence gaps, issue categories, severity, and recommended follow-up.", unit: "report", before: 45, after: 10, saved: 35, percent: 78, impactBefore: "Repetitive report preparation and inconsistent issue documentation.", impactAfter: "Standardized discrepancy reporting and faster communication of release gaps.", source: "RM validation requirements discussion" },
                { id: "rm-uc-18", title: "Automate release compliance evidence preparation", area: "IT governance · Audit readiness · Evidence management", problem: "Release compliance reviews need evidence from deployment trackers, SQL reviews, testing documents, and approval records; preparing it manually takes time.", solution: "Generate consolidated evidence packages linking deployment records, review findings, test references, and supporting documentation.", unit: "evidence package", before: 90, after: 25, saved: 65, percent: 72, impactBefore: "Disconnected evidence and repeated manual preparation.", impactAfter: "Structured evidence packages, improved traceability, and reduced preparation effort.", source: "Automated Deployment Validation Solution" },
                { id: "rm-uc-19", title: "Automate release exception communications", area: "Release management · Stakeholder communication · Workflow automation", problem: "Reviewers manually prepare emails about missing artifacts, SQL findings, and deployment corrections, which can delay or fragment communication.", solution: "Draft stakeholder notifications using validated findings, affected work items, responsible teams, and required actions; keep sending under reviewer control.", unit: "notification", before: 20, after: 5, saved: 15, percent: 75, impactBefore: "Manual email drafting and inconsistent issue descriptions.", impactAfter: "Faster, standardized communication with traceable findings.", source: "Automated Deployment Validation Solution" }
            ]
        },
        {
            heading: "DevOps AI and software delivery",
            image: "img/use-cases/devops-delivery.svg",
            note: "These four use cases were discussed as potential Copilot for DevOps applications, not confirmed production implementations.",
            cases: [
                { id: "rm-uc-20", title: "Generate user stories from business requirements", area: "Software engineering · Requirements management · Generative AI", problem: "Business analysts and development teams manually turn requirements into user stories and acceptance criteria, often needing repeated refinement.", solution: "Draft user stories, acceptance criteria, and clarification questions from approved business requirements for team validation.", unit: "user story", before: 40, after: 15, saved: 25, percent: 63, impactBefore: "Manual story preparation and inconsistent requirement structure.", impactAfter: "Faster first drafts, standardized formatting, and more time for requirement validation." },
                { id: "rm-uc-21", title: "Generate test cases from user stories", area: "Software testing · Quality assurance · AI automation", problem: "QA engineers manually translate requirements and acceptance criteria into positive, negative, boundary, and exception scenarios.", solution: "Generate candidate test cases from user stories, acceptance criteria, and approved testing standards; have QA validate coverage before execution.", unit: "user story", before: 60, after: 20, saved: 40, percent: 67, impactBefore: "Manual test design and inconsistent scenario coverage.", impactAfter: "Faster test preparation and more structured coverage review." },
                { id: "rm-uc-22", title: "Identify backlog quality issues", area: "Agile delivery · Backlog management · AI quality review", problem: "Backlogs may contain incomplete requirements, missing acceptance criteria, duplicate stories, and ambiguous descriptions that create development rework.", solution: "Flag missing information, possible duplicates, ambiguous wording, and incomplete acceptance criteria through AI-assisted backlog analysis.", unit: "backlog item", before: 20, after: 7, saved: 13, percent: 65, impactBefore: "Manual backlog inspection and late requirement clarification.", impactAfter: "Earlier identification of incomplete stories and more consistent backlog preparation." },
                { id: "rm-uc-23", title: "Summarize software defects automatically", area: "Software engineering · Defect management · Generative AI", problem: "Teams manually review defect descriptions, investigation notes, and status updates to prepare release reports and management summaries.", solution: "Create structured summaries from Azure DevOps records, including symptoms, affected components, current status, and documented resolution details.", unit: "defect", before: 15, after: 5, saved: 10, percent: 67, impactBefore: "Repeated manual defect summarization and fragmented reporting.", impactAfter: "Faster reporting, standardized summaries, and easier issue tracking." }
            ]
        },
        {
            heading: "Claims operations and enterprise data management",
            image: "img/use-cases/enterprise-data.svg",
            cases: [
                { id: "rm-uc-24", title: "Classify claims documents and extract information", area: "Insurance · Claims intake · Intelligent document processing", problem: "Claims teams receive varied documents and attachments; employees may open each file to identify its type and manually extract relevant claim information.", solution: "Classify incoming documents, extract relevant fields, and route uncertain results for human validation.", unit: "document", before: 12, after: 4, saved: 8, percent: 67, impactBefore: "Manual document classification and data entry.", impactAfter: "Faster document triage, structured extraction, and exception-focused review.", source: "EXL-RM IT Issue Log (Updated) V1" },
                { id: "rm-uc-25", title: "Reduce manual claims processing effort", area: "Insurance · Claims operations · Workflow automation", problem: "Claims operations involve repetitive document handling, data verification, queue management, and information transfer between applications.", solution: "Combine document extraction, validation rules, queue routing, and human exception handling in an operational workflow.", unit: "routine intake item", before: 25, after: 10, saved: 15, percent: 60, impactBefore: "Repetitive manual handling and fragmented operational workflows.", impactAfter: "Reduced preparation effort, improved queue visibility, and more consistent processing.", source: "EXL-RM IT Issue Log (Updated) V1" },
                { id: "rm-uc-26", title: "Validate claims data before EDP conversion", area: "Enterprise data platform · Data migration · Data quality", problem: "Claims conversion requires mapping, validating, and reconciling source information to target structures; manual validation may miss incomplete records or inconsistent transformations.", solution: "Check source-to-target mappings, mandatory fields, record counts, transformation rules, and unresolved exceptions.", unit: "conversion exception", before: 45, after: 15, saved: 30, percent: 67, impactBefore: "Manual reconciliation and delayed identification of conversion issues.", impactAfter: "Earlier data-quality detection, traceable reconciliation, and improved conversion readiness.", source: "Re: Weekly EDP JAD - Conversion Solution" },
                { id: "rm-uc-27", title: "Resolve customer merge and re-linking discrepancies", area: "Enterprise data management · Customer master data · Data integrity", problem: "Customer records may be merged or re-linked across systems, while downstream EDP datasets retain outdated identifiers or inconsistent relationships.", solution: "Track identifier changes, compare source and target relationships, and flag ambiguous mappings for human review.", unit: "customer discrepancy", before: 50, after: 18, saved: 32, percent: 64, impactBefore: "Manual relationship tracing and uncertainty about customer-record changes.", impactAfter: "Traceable customer mappings, exception identification, and more reliable downstream data.", source: "Re: Weekly EDP JAD - Conversion Solution" },
                { id: "rm-uc-28", title: "Validate high-volume customer contact updates", area: "Enterprise data platform · Data synchronization · Data quality", problem: "Large volumes of customer contact changes can be difficult to synchronize between operational systems and downstream EDP datasets, leaving information inconsistent.", solution: "Compare source changes with downstream records, detect missing updates, and identify conflicting or outdated values.", unit: "exception", before: 30, after: 10, saved: 20, percent: 67, impactBefore: "Manual cross-system comparisons and delayed identification of inconsistent contact information.", impactAfter: "Automated reconciliation, exception reporting, and improved visibility into synchronization issues.", source: "Re: Weekly EDP JAD - Conversion Solution" }
            ]
        }
    ];

    const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
    })[character]);
    const matrixContainer = document.querySelector("#reliance-use-case-groups");
    if (matrixContainer) {
        matrixContainer.innerHTML = matrixGroups.map((group, groupIndex) => `
            <section class="reliance-use-case-group" aria-labelledby="reliance-group-${groupIndex}">
                <h3 id="reliance-group-${groupIndex}">${escapeHtml(group.heading)}</h3>
                ${group.note ? `<p class="text-muted">${escapeHtml(group.note)}</p>` : ""}
                <div class="row g-4">
                    ${group.cases.map((item) => {
                        const summary = `${item.area} · Illustrative review-effort scenario${group.note ? " · Potential application" : ""}`;
                        cases[item.id] = {
                            title: item.title,
                            summary,
                            problem: item.problem,
                            solution: item.solution,
                            beforeTime: `${item.before} min / ${item.unit}`,
                            afterTime: `${item.after} min / ${item.unit}`,
                            saving: `Illustrative estimate: ${item.saved} minutes less review preparation per ${item.unit} (${item.percent}%). Human review remains in the process.`,
                            impactBefore: item.impactBefore,
                            impactAfter: item.impactAfter,
                            source: item.source ? `Source: ${item.source}.` : group.note
                        };
                        return `
                            <div class="col-md-6 col-xl-4">
                                <article class="use-case-card reliance-use-case-card h-100">
                                    <img class="reliance-use-case-image" src="${escapeHtml(group.image)}" alt="Illustration for ${escapeHtml(group.heading)}" loading="lazy">
                                    <div class="reliance-use-case-content">
                                        <span class="card-kicker">${escapeHtml(item.id.replace("rm-", "").toUpperCase())} · ${escapeHtml(item.area)}</span>
                                        <h4>${escapeHtml(item.title)}</h4>
                                        <div class="reliance-use-case-effort" aria-label="Illustrative review time">
                                            <span>Before: ${item.before} min</span>
                                            <span>After: ${item.after} min</span>
                                            <span>−${item.percent}%</span>
                                        </div>
                                        <button class="use-case-open" type="button" data-use-case="${escapeHtml(item.id)}" aria-haspopup="dialog" aria-controls="use-case-dialog">View problem, solution &amp; impact <i class="fas fa-arrow-right ms-1" aria-hidden="true"></i></button>
                                    </div>
                                </article>
                            </div>`;
                    }).join("")}
                </div>
            </section>`).join("");
    }

    const fields = {
        title: dialog.querySelector("#use-case-dialog-title"),
        summary: dialog.querySelector("#use-case-dialog-summary"),
        problem: dialog.querySelector("#use-case-dialog-problem"),
        solution: dialog.querySelector("#use-case-dialog-solution"),
        beforeTime: dialog.querySelector("#use-case-effort-before"),
        afterTime: dialog.querySelector("#use-case-effort-after"),
        saving: dialog.querySelector("#use-case-effort-saving"),
        impactBefore: dialog.querySelector("#use-case-impact-before"),
        impactAfter: dialog.querySelector("#use-case-impact-after"),
        source: dialog.querySelector("#use-case-dialog-source")
    };
    const showCase = (key) => {
        const details = cases[key];
        if (!details) return;

        Object.entries(fields).filter(([field]) => field !== "source").forEach(([field, element]) => {
            element.textContent = details[field];
        });
        fields.source.textContent = details.source || "";
        fields.source.hidden = !details.source;
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop = 0;
    };

    document.querySelectorAll(".use-case-open").forEach((button) => {
        const key = button.dataset.useCase;

        button.addEventListener("click", () => showCase(key));
    });

    dialog.querySelectorAll(".dialog-close, .dialog-close-bottom").forEach((button) => {
        button.addEventListener("click", () => dialog.close());
    });
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
})();
