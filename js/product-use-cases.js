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

    const fields = {
        title: dialog.querySelector("#use-case-dialog-title"),
        summary: dialog.querySelector("#use-case-dialog-summary"),
        problem: dialog.querySelector("#use-case-dialog-problem"),
        solution: dialog.querySelector("#use-case-dialog-solution"),
        beforeTime: dialog.querySelector("#use-case-effort-before"),
        afterTime: dialog.querySelector("#use-case-effort-after"),
        saving: dialog.querySelector("#use-case-effort-saving"),
        impactBefore: dialog.querySelector("#use-case-impact-before"),
        impactAfter: dialog.querySelector("#use-case-impact-after")
    };
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    const showCase = (key) => {
        const details = cases[key];
        if (!details) return;

        Object.entries(fields).forEach(([field, element]) => {
            element.textContent = details[field];
        });
        if (!dialog.open) dialog.showModal();
    };

    document.querySelectorAll(".use-case-open").forEach((button) => {
        const card = button.closest(".use-case-card, .use-case-feature");
        const key = button.dataset.useCase;

        button.addEventListener("click", () => showCase(key));
        if (card && finePointer.matches) {
            card.addEventListener("pointerenter", (event) => {
                if (event.pointerType === "mouse") showCase(key);
            });
        }
    });

    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
})();
