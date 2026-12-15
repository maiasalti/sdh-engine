/** Weights for multi-factor drug repurposing evidence scoring */
export const SCORING_WEIGHTS = {
  mechanistic_rationale: 0.25,
  preclinical_evidence: 0.2,
  clinical_evidence: 0.25,
  sdh_specificity: 0.15,
  druggability: 0.15,
} as const;

/** Status tier ordering for display */
export const STATUS_ORDER: Record<string, number> = {
  established: 1,
  clinical_trial: 2,
  preclinical: 3,
  theoretical: 4,
};

/** Color mapping for status badges */
export const STATUS_COLORS: Record<string, string> = {
  established: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  clinical_trial: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  preclinical: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  theoretical: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
};

/** Human-readable labels for tumor type applicability values */
export const TUMOR_TYPE_LABELS: Record<string, string> = {
  gist: "GIST",
  ppgl: "PPGL/PCC",
  "ppgl:atrx": "PPGL (ATRX+)",
  rcc: "RCC",
  all: "All SDH tumors",
};

/** Color mapping for tumor type applicability badges */
export const TUMOR_TYPE_COLORS: Record<string, string> = {
  gist: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  ppgl: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  "ppgl:atrx": "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  rcc: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200",
  all: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
};

/** Color mapping for pathway badges */
export const PATHWAY_COLORS: Record<string, string> = {
  "hif-pseudohypoxia": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  "epigenetic-dysregulation": "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200",
  "vegf-signaling": "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  "mtor-pi3k-akt": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  "glutamine-dependency": "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
  "oxidative-stress-ros": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "autophagy-survival": "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
  "nad-metabolism": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
  "fgfr-signaling": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "neddylation": "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  "hif-driven-survivin-apoptosis": "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200",
  "de-novo-lipogenesis": "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-200",
  "sdh-driven-hrd": "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200",
  "atrx-alt-replication-stress": "bg-stone-100 text-stone-800 dark:bg-stone-900 dark:text-stone-200",
  "polyamine-metabolism": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  "succinate-immune-evasion": "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200",
  "pyrimidine-synthesis-vulnerability": "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900 dark:text-fuchsia-200",
  "polq-tmej-backup-repair": "bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200",
  "sstr2-somatostatin-vulnerability": "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  "hif-met-axl-signaling": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "hif-pdl1-checkpoint-evasion": "bg-neutral-100 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200",
  "cdkn2a-cdk46-cell-cycle": "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  "chk1-brcas-replication-checkpoint": "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200",
  "tert-telomerase-reactivation": "bg-indigo-200 text-indigo-900 dark:bg-indigo-800 dark:text-indigo-100",
  "mibg-net-targeted-radiation": "bg-amber-200 text-amber-900 dark:bg-amber-800 dark:text-amber-100",
  "nhej-dnapk-backup-repair": "bg-cyan-200 text-cyan-900 dark:bg-cyan-800 dark:text-cyan-100",
  "cgas-sting-innate-immune": "bg-sky-200 text-sky-900 dark:bg-sky-800 dark:text-sky-100",
  "hif-cxcr4-chemokine-metastasis": "bg-teal-200 text-teal-900 dark:bg-teal-800 dark:text-teal-100",
  "hsp90-hif-client-chaperone": "bg-red-200 text-red-900 dark:bg-red-800 dark:text-red-100",
  "cuproptosis-lipoylation-mtfas": "bg-orange-200 text-orange-900 dark:bg-orange-800 dark:text-orange-100",
  "reductive-carboxylation": "bg-lime-200 text-lime-900 dark:bg-lime-800 dark:text-lime-100",
  "hif-igf2-igf1r-growth-signaling": "bg-fuchsia-200 text-fuchsia-900 dark:bg-fuchsia-800 dark:text-fuchsia-100",
  "hif-cd73-adenosine-immunosuppression": "bg-green-200 text-green-900 dark:bg-green-800 dark:text-green-100",
  "one-carbon-folate-nucleotide-synthesis": "bg-violet-200 text-violet-900 dark:bg-violet-800 dark:text-violet-100",
  "g4-quadruplex-brcas-lethality": "bg-violet-200 text-violet-900 dark:bg-violet-800 dark:text-violet-100",
  "cdk9-super-enhancer-elongation": "bg-violet-200 text-violet-900 dark:bg-violet-800 dark:text-violet-100",
  "cbp-p300-hat-coactivator": "bg-violet-200 text-violet-900 dark:bg-violet-800 dark:text-violet-100",
  "hif-ca9-ph-regulation": "bg-cyan-300 text-cyan-950 dark:bg-cyan-700 dark:text-cyan-50",
  "aurora-kinase-hif-feedback": "bg-violet-200 text-violet-900 dark:bg-violet-800 dark:text-violet-100",
  "succinate-lag3-exhaustion": "bg-rose-200 text-rose-900 dark:bg-rose-800 dark:text-rose-100",
  "hif-cd47-phagocytosis-evasion": "bg-yellow-200 text-yellow-900 dark:bg-yellow-800 dark:text-yellow-100",
  "ido1-kynurenine-treg-ctla4": "bg-pink-200 text-pink-900 dark:bg-pink-800 dark:text-pink-100",
  "hif-cd155-tigit-exhaustion": "bg-purple-200 text-purple-900 dark:bg-purple-800 dark:text-purple-100",
  "sdhb-ros-txnrd1-antioxidant": "bg-stone-200 text-stone-900 dark:bg-stone-700 dark:text-stone-100",
  "succinate-tet-cimp-dnmt": "bg-teal-300 text-teal-950 dark:bg-teal-700 dark:text-teal-50",
  "sdh-coq-ferroptosis-sensitization": "bg-amber-300 text-amber-950 dark:bg-amber-700 dark:text-amber-50",
  "sdh-brcaness-wee1-g2m-checkpoint": "bg-red-300 text-red-950 dark:bg-red-700 dark:text-red-50",
  "hif-furin-tgfbeta-immunosuppression": "bg-lime-300 text-lime-950 dark:bg-lime-700 dark:text-lime-50",
  "apex1-ref1-hif-redox-activation": "bg-indigo-300 text-indigo-950 dark:bg-indigo-700 dark:text-indigo-50",
  "ppgl-il6-jak-stat3-hif-amplification": "bg-sky-300 text-sky-950 dark:bg-sky-700 dark:text-sky-50",
  "hif-glut1-glucose-transport": "bg-orange-300 text-orange-950 dark:bg-orange-700 dark:text-orange-50",
  "hif-cxcl8-cxcr2-neutrophil-immunosuppression": "bg-pink-300 text-pink-950 dark:bg-pink-700 dark:text-pink-50",
  "sdh-fao-cpt1-dependency": "bg-yellow-300 text-yellow-950 dark:bg-yellow-700 dark:text-yellow-50",
  "hif-csf1-csf1r-m2-tam-immunosuppression": "bg-cyan-400 text-cyan-950 dark:bg-cyan-600 dark:text-cyan-50",
  "hif-ldha-warburg-glycolysis-nad": "bg-lime-400 text-lime-950 dark:bg-lime-600 dark:text-lime-50",
  "hif-ccl2-ccr2-tam-monocyte": "bg-sky-400 text-sky-950 dark:bg-sky-600 dark:text-sky-50",
  "hif-nicd-notch-coactivation": "bg-violet-400 text-violet-950 dark:bg-violet-600 dark:text-violet-50",
  "ezh1-ezh2-dual-prc2-dependency": "bg-violet-500 text-violet-50 dark:bg-violet-500 dark:text-violet-50",
  "glp1r-pka-hif-destabilization": "bg-green-300 text-green-950 dark:bg-green-700 dark:text-green-50",
  "brcaness-parg-par-trap": "bg-red-400 text-red-50 dark:bg-red-600 dark:text-red-50",
  "hdac6-hsp90-vhl-independent-hif": "bg-orange-400 text-orange-50 dark:bg-orange-600 dark:text-orange-50",
  "hk2-glycolytic-commitment": "bg-amber-400 text-amber-950 dark:bg-amber-600 dark:text-amber-50",
  "succinate-tim3-exhaustion": "bg-rose-300 text-rose-950 dark:bg-rose-700 dark:text-rose-50",
  "sdh-abcb1-mdr1-silencing": "bg-purple-300 text-purple-950 dark:bg-purple-700 dark:text-purple-50",
  "sdh-cimp-lsd1-h3k4-silencing": "bg-fuchsia-300 text-fuchsia-950 dark:bg-fuchsia-700 dark:text-fuchsia-50",
  "hif-cox2-pge2-ep4-t-cell-suppression": "bg-pink-400 text-pink-950 dark:bg-pink-700 dark:text-pink-50",
  "succinate-sucnr1-feedforward": "bg-teal-500 text-teal-50 dark:bg-teal-600 dark:text-teal-50",
  "hif-pdl1-vegf-bispecific-immunovascular":
    "bg-sky-500 text-sky-50 dark:bg-sky-600 dark:text-sky-50",
  "hif-mct4-lactate-immune-evasion":
    "bg-orange-500 text-orange-50 dark:bg-orange-600 dark:text-orange-50",
  "hif-arg1-arginine-depletion":
    "bg-yellow-500 text-yellow-950 dark:bg-yellow-600 dark:text-yellow-50",
  "fasn-sdhb-synthetic-lethality":
    "bg-green-500 text-green-50 dark:bg-green-600 dark:text-green-50",
  "atrx-alt-pml-apb-disruption":
    "bg-indigo-500 text-indigo-50 dark:bg-indigo-600 dark:text-indigo-50",
};
