import { Pathway } from "@/types/domain";

export const SEED_PATHWAYS: Omit<Pathway, "id">[] = [
  {
    name: "Pseudohypoxia / HIF Pathway",
    slug: "hif-pseudohypoxia",
    description:
      "Succinate accumulation inhibits PHD enzymes, stabilizing HIF-1α and HIF-2α regardless of oxygen levels. This drives angiogenesis (VEGF), metabolic reprogramming (glycolysis shift), and growth factor signaling.",
    upstream_event: "Succinate inhibits PHD1/2/3 (α-KG-dependent dioxygenases)",
    downstream_effects: [
      "HIF-1α/2α stabilization",
      "VEGF upregulation",
      "GLUT1/3 upregulation",
      "Glycolytic enzyme induction",
      "EPO production",
    ],
    druggable: true,
    display_order: 1,
  },
  {
    name: "Epigenetic Dysregulation",
    slug: "epigenetic-dysregulation",
    description:
      "Succinate inhibits TET family DNA demethylases and Jumonji-domain histone demethylases, causing global DNA and histone hypermethylation. This silences tumor suppressors and blocks differentiation.",
    upstream_event:
      "Succinate inhibits TET1/2/3 and KDM histone demethylases",
    downstream_effects: [
      "DNA hypermethylation (CIMP phenotype)",
      "5-hydroxymethylcytosine loss",
      "Tumor suppressor silencing",
      "Histone hypermethylation",
      "Differentiation block",
    ],
    druggable: true,
    display_order: 2,
  },
  {
    name: "VEGF Signaling",
    slug: "vegf-signaling",
    description:
      "Downstream of HIF activation, VEGF/VEGFR2 signaling drives tumor angiogenesis — the formation of new blood vessels that supply the tumor with oxygen and nutrients.",
    upstream_event: "HIF-mediated VEGFA transcriptional activation",
    downstream_effects: [
      "Tumor angiogenesis",
      "Vascular permeability",
      "Endothelial cell proliferation",
      "Tumor blood supply",
    ],
    druggable: true,
    display_order: 3,
  },
  {
    name: "mTOR / PI3K / AKT",
    slug: "mtor-pi3k-akt",
    description:
      "Metabolic reprogramming from SDH loss activates the PI3K/AKT/mTOR signaling axis, promoting cell growth, proliferation, and survival. Multiple upstream inputs converge on mTOR.",
    upstream_event:
      "HIF-mediated growth factor signaling + metabolic stress + AMPK dysregulation",
    downstream_effects: [
      "Cell growth and proliferation",
      "Protein synthesis",
      "Metabolic reprogramming",
      "Survival signaling",
    ],
    druggable: true,
    display_order: 4,
  },
  {
    name: "Glutamine Dependency",
    slug: "glutamine-dependency",
    description:
      "With the TCA cycle disrupted at Complex II, SDH-deficient cells become addicted to glutamine for anaplerosis and lipid synthesis via reductive carboxylation.",
    upstream_event:
      "TCA cycle disruption at succinate → fumarate step",
    downstream_effects: [
      "Glutaminase (GLS) upregulation",
      "Reductive carboxylation for lipid synthesis",
      "α-KG production via glutaminolysis",
      "Metabolic vulnerability",
    ],
    druggable: true,
    display_order: 5,
  },
  {
    name: "Oxidative Stress / ROS",
    slug: "oxidative-stress-ros",
    description:
      "Complex II dysfunction causes electron leak in the electron transport chain, increasing reactive oxygen species (ROS). This drives DNA damage but also creates a therapeutic vulnerability.",
    upstream_event:
      "Impaired electron flow through Complex II → electron leak",
    downstream_effects: [
      "Increased ROS production",
      "Oxidative DNA damage",
      "Genomic instability",
      "PARP activation for DNA repair",
      "Therapeutic vulnerability to further ROS stress",
    ],
    druggable: true,
    display_order: 6,
  },
  {
    name: "Autophagy / Survival",
    slug: "autophagy-survival",
    description:
      "Metabolic stress from SDH loss triggers autophagy as a survival mechanism. Cells rely on autophagy to maintain metabolic homeostasis under energy stress.",
    upstream_event: "Metabolic stress + nutrient sensing dysregulation",
    downstream_effects: [
      "Autophagosome formation",
      "Lysosomal degradation",
      "Metabolic homeostasis maintenance",
      "Survival under stress",
    ],
    druggable: true,
    display_order: 7,
  },
  {
    name: "NAD⁺ Metabolism / NAMPT Axis",
    slug: "nad-metabolism",
    description:
      "SDH loss impairs Complex II of the electron transport chain, causing NADH accumulation and increased mitochondrial ROS. Sustained ROS drives DNA damage that chronically activates PARP1, consuming NAD⁺. Cells compensate by upregulating the NAMPT-mediated NAD⁺ salvage pathway, creating a targetable dependency.",
    upstream_event:
      "Complex II dysfunction → NADH/NAD⁺ imbalance + ROS-driven DNA damage → PARP1 hyperactivation",
    downstream_effects: [
      "Chronic NAD⁺ depletion",
      "PARP-mediated parthanatos vulnerability",
      "Glycolytic NAD⁺ regeneration dependency",
      "NAMPT upregulation as adaptive response",
      "Selective lethality to NAD⁺ biosynthesis inhibition",
    ],
    druggable: true,
    display_order: 8,
  },
  {
    name: "FGFR Signaling (Epigenetic Insulator Disruption)",
    slug: "fgfr-signaling",
    description:
      "SDH-loss-driven genome-wide DNA hypermethylation disrupts CTCF-binding insulator elements flanking the FGF3/FGF4 gene locus, causing aberrant, high-level transcription of these oncogenic FGF ligands. The ligands activate an autocrine/paracrine FGFR1 signaling loop that promotes SDH-deficient tumor growth. This mechanism was established in GIST by a 2026 Phase 2 trial of rogaratinib (Nat Med 2026, PMID 42191879).",
    upstream_event:
      "Succinate-driven TET inhibition → genome-wide DNA hypermethylation → CTCF insulator disruption → aberrant FGF3/FGF4 activation",
    downstream_effects: [
      "Autocrine FGFR1 signaling",
      "Tumor cell proliferation and survival",
      "FGF3/FGF4 as pharmacodynamic biomarkers",
      "Hyperphosphatemia as on-target FGFR1 engagement marker",
      "Selective vulnerability in SDH-deficient vs. SDH-intact tumors",
    ],
    druggable: true,
    display_order: 9,
  },
  {
    name: "Neddylation / Ubiquitin-Proteasome Axis",
    slug: "neddylation",
    description:
      "An unbiased genome-wide CRISPR-Cas9 synthetic lethality screen in SDHB-deficient chromaffin cells identified the neddylation pathway as selectively essential for SDH-deficient tumor survival. Neddylation — attachment of the ubiquitin-like modifier NEDD8 to cullin-RING E3 ligases by NAE1/UBA3 and specific E2 enzymes — controls ubiquitin-mediated proteolysis. Loss of UBE2F suppressed growth of SDHB-deficient cells specifically, while neddylation inhibitors (pevonedistat, HA-9104) preferentially blocked proliferation in the SDH-deficient context (PMID 42181244).",
    upstream_event:
      "SDH loss → metabolic and proteotoxic stress → upregulated dependency on cullin-RING ligase-mediated protein degradation via neddylation",
    downstream_effects: [
      "Selective UBE2F dependency in SDHB-deficient cells",
      "Cullin-RING ligase inactivation upon NAE inhibition",
      "Proteotoxic stress accumulation",
      "Selective growth suppression in SDH-deficient tumor cells",
    ],
    druggable: true,
    display_order: 10,
  },
  {
    name: "Polyamine Metabolism",
    slug: "polyamine-metabolism",
    description:
      "Spermidine and spermine are significantly elevated in SDHx-mutated pheochromocytoma/paraganglioma tissues and in SDHB-knockdown cells compared with wild-type controls, implying that SDH loss drives upregulation of the polyamine biosynthesis pathway. Polyamines support rapid cell proliferation and mitochondrial function; in SDH-deficient cells already under chronic oxidative stress, this pathway represents a synthetic vulnerability. Polyamine analogues such as DENSPM deplete natural polyamines by inducing SSAT-mediated catabolism and generate additional ROS via spermine oxidase, pushing these cells past their apoptotic threshold.",
    upstream_event:
      "SDH loss → altered mitochondrial metabolism → upregulation of polyamine biosynthesis (elevated spermidine, spermine in SDHx-mutated tumors)",
    downstream_effects: [
      "Elevated spermidine and spermine in SDHx-mutated tumor tissue",
      "SSAT upregulation as compensatory catabolism",
      "ROS generation via spermine oxidase (SMOX) during catabolism",
      "Dependency on polyamine turnover for mitochondrial and proliferative support",
      "Selective sensitivity to polyamine depletion in SDHB-deficient cells",
    ],
    druggable: true,
    display_order: 11,
  },
  {
    name: "Succinate-Driven Immune Evasion",
    slug: "succinate-immune-evasion",
    description:
      "SDH loss creates an immunosuppressive tumor microenvironment through two distinct succinate-dependent mechanisms: (1) extracellular succinate is directly taken up by tumor-infiltrating T cells via MCT1 (SLC16A1), impairing TCA-cycle glucose oxidation in T cells and suppressing IFN-γ secretion and degranulation — demonstrated in human CD4+/CD8+ T cells at tumor-associated succinate concentrations (Gudgeon et al., Cell Rep 2022, PMID 35977513), with RNA-seq of SDH-deficient pheochromocytoma/paraganglioma confirming profound in-vivo IFN-γ signaling suppression; and (2) the pseudohypoxic HIF-1α program drives upregulation of IDO1 (indoleamine 2,3-dioxygenase 1), the rate-limiting enzyme in the tryptophan→kynurenine degradation pathway, with aberrant kynurenine pathway activity confirmed in metastatic SDHB-driven PPGL by multi-omics (PMID 42230482). Together these mechanisms create a profoundly T-cell-hostile TME in SDH-deficient tumors.",
    upstream_event:
      "SDH loss → intracellular and extracellular succinate accumulation; HIF-1α stabilization (pseudohypoxia)",
    downstream_effects: [
      "MCT1-mediated succinate uptake by CD4+/CD8+ T cells in TME",
      "Suppressed T-cell IFN-γ secretion and degranulation",
      "HIF-1α-driven IDO1 upregulation",
      "Kynurenine accumulation → Treg expansion and T-cell anergy",
      "Broad IFN-γ signaling suppression in SDH-deficient tumor tissue",
    ],
    druggable: true,
    display_order: 12,
  },
  {
    name: "ATRX Loss / ALT Replication Stress",
    slug: "atrx-alt-replication-stress",
    description:
      "In SDHB-driven metastatic pheochromocytoma and paraganglioma, ATRX co-mutations occur in ~30–40% of cases and are among the strongest genomic predictors of malignancy (confirmed by multi-omics profiling: PMID 42230482). ATRX loss activates the Alternative Lengthening of Telomeres (ALT) pathway — a recombination-based telomere maintenance mechanism — which creates constitutive replication stress at telomeric sequences through G-quadruplex DNA accumulation, R-loop formation, and fragile telomeres. ALT-positive cells are rendered hypersensitive to ATR kinase inhibition: Flynn et al. (Science 2015, PMID 25614623) demonstrated that ATRX-loss/ALT-positive cancer cells are 10–30× more sensitive to ATR inhibitors than ALT-negative cells across multiple cancer types, establishing a synthetic lethality that is absent in ATRX-wild-type tumors.",
    upstream_event:
      "SDH loss (particularly SDHB mutation) → epigenetic instability → ATRX co-mutation → ALT pathway activation → constitutive telomeric replication stress → ATR dependency",
    downstream_effects: [
      "G-quadruplex DNA accumulation at telomeres",
      "R-loop formation and replication fork stalling",
      "Constitutive ATR kinase activation at stalled forks",
      "Synthetic lethality with ATR inhibition (10–30× sensitization vs. ALT-negative cells)",
      "C-circles as an extrachromosomal DNA biomarker of ALT activity",
      "High metastatic potential in SDHB-driven PPGL",
    ],
    druggable: true,
    display_order: 13,
  },
  {
    name: "Succinate-Driven Homologous Recombination Deficiency",
    slug: "sdh-driven-hrd",
    description:
      "Succinate accumulation competitively inhibits the α-KG-dependent histone demethylases KDM4A and KDM4B (JMJD2A/B), which normally erase repressive H3K9me3 marks at sites of DNA double-strand breaks. When KDM4B is inhibited, H3K9me3 hypermethylation persists at break sites, blocking recruitment of TIP60 acetyltransferase and ATM kinase — both required for DNA end-resection and initiation of homology-directed repair (HDR/HR). The result is a 'BRCAness' phenotype: SDH-deficient tumor cells have impaired HR capacity despite wild-type BRCA1/2. Sulkowski et al. (Nat Genet 2018, PMID: 30013182) directly demonstrated HR deficiency and olaparib hypersensitivity in cells and tumors from SDH-deficient hereditary paraganglioma/PPGL patients; Sulkowski et al. (Nature 2020, PMID: 32494005) dissected the KDM4B/H3K9me3 chromatin mechanism.",
    upstream_event:
      "SDH loss → succinate accumulation → competitive inhibition of KDM4A/KDM4B (α-KG-dependent H3K9me3 demethylases) → H3K9me3 persistence at DNA double-strand break sites → impaired TIP60/ATM recruitment → defective DNA end-resection → HR deficiency",
    downstream_effects: [
      "H3K9me3 hypermethylation at DNA double-strand break sites",
      "Impaired TIP60 acetyltransferase and ATM kinase recruitment",
      "Defective homologous recombination (BRCAness phenotype in BRCA1/2-wild-type cells)",
      "PARP inhibitor synthetic lethality (trapping unrepaired single-strand breaks in HR-deficient background)",
      "Selective sensitivity to olaparib and other PARP inhibitors in SDH-deficient versus SDH-intact cells",
    ],
    druggable: true,
    display_order: 14,
  },
  {
    name: "De Novo Lipogenesis / FASN Dependency",
    slug: "de-novo-lipogenesis",
    description:
      "SDH loss truncates the TCA cycle at the succinate → fumarate step, forcing cells to generate lipid precursors via reductive carboxylation of glutamine: glutamate → α-KG → isocitrate → citrate (reverse TCA via IDH1/IDH2), which is exported to the cytoplasm and cleaved by ATP-citrate lyase (ACLY) to yield acetyl-CoA. Fatty acid synthase (FASN) then converts acetyl-CoA and malonyl-CoA into palmitate and longer-chain fatty acids required for membrane biogenesis, lipid signalling, and mitochondrial lipid supply. Independently, FASN products are required for mitochondrial fatty acid synthesis (mtFAS), which produces the lipoic acid moiety needed by key mitochondrial enzyme complexes. A FASN-SDHB synthetic interaction was directly demonstrated using the FASN inhibitor G28UCM in SDHB-knockout cell lines: G28UCM impaired FASN activity and mitochondrial fatty acid synthesis more profoundly in SDHB-deficient cells than in WT controls, establishing selective synthetic lethality (Rodríguez-Flores et al., Pharmacol Res 2026, PMID 41520938).",
    upstream_event:
      "SDH loss → TCA cycle truncation at Complex II → reductive glutamine carboxylation as primary citrate-generation route → ACLY-mediated cytoplasmic acetyl-CoA production → upregulated FASN-mediated de novo fatty acid synthesis; concurrent dependence on FASN products for mitochondrial lipid supply and mtFAS",
    downstream_effects: [
      "Reductive carboxylation of glutamine as primary lipid precursor route (replaces pyruvate-derived acetyl-CoA)",
      "Elevated FASN-mediated palmitate and long-chain fatty acid synthesis",
      "Dependency on FASN products for mitochondrial membrane lipids and lipoic acid (via mtFAS)",
      "FASN inhibition (G28UCM) selectively impairs mitochondrial fatty acid synthesis and induces lethality in SDHB-deficient vs. WT cells (PMID 41520938)",
      "Dual cytoplasmic + mitochondrial lipid impairment under FASN inhibition exceeds the threshold tolerated by SDH-compromised cells",
    ],
    druggable: true,
    display_order: 15,
  },
  {
    name: "HIF-1α-Driven Apoptosis Evasion (Survivin / BIRC5)",
    slug: "hif-driven-survivin-apoptosis",
    description:
      "Pseudohypoxic HIF-1α stabilization — a universal consequence of SDH loss — transcriptionally activates BIRC5 (survivin), an inhibitor of apoptosis (IAP) family protein. The survivin promoter contains canonical hypoxia-response elements (HREs) directly bound by HIF-1α. Elevated survivin in SDH-deficient cells enables two pro-tumor functions: (1) apoptosis evasion by inhibiting caspase-3/7 and forming a ternary anti-apoptotic complex with XIAP and caspase-9, protecting cells from executing the apoptosis that would normally follow accumulated DNA damage; and (2) mitotic survival as a core subunit of the Chromosomal Passenger Complex (CPC), which governs spindle assembly checkpoint and chromosomal segregation in genomically unstable cells. SDH-deficient cells accumulate DNA damage via BRCAness (Mechanism 14) but evade apoptosis through elevated Survivin — creating a synthetic lethal dependency on BIRC5 that can be exploited by Survivin inhibitors. Direct evidence: PMID 41711310 demonstrated selective susceptibility of SDH-deficient cancer cells to the Survivin inhibitor Ym155 (Endocr Relat Cancer 2026).",
    upstream_event:
      "SDH loss → succinate accumulation → PHD inhibition → HIF-1α stabilization → HRE-driven BIRC5/Survivin transcriptional upregulation",
    downstream_effects: [
      "Elevated BIRC5/Survivin protein in SDH-deficient tumor cells",
      "Caspase-3/7 inhibition — apoptosis evasion despite DNA damage accumulation",
      "XIAP-Survivin-caspase-9 ternary complex preventing apoptotic cascade initiation",
      "CPC-mediated mitotic survival in genomically unstable cells",
      "Synthetic lethality with Survivin inhibitors (Ym155) in SDH-deficient cells",
    ],
    druggable: true,
    display_order: 16,
  },
  {
    name: "Pyrimidine Synthesis Vulnerability",
    slug: "pyrimidine-synthesis-vulnerability",
    description:
      "SDH loss creates a dual block in de novo pyrimidine synthesis: (1) TCA cycle truncation depletes the aspartate pool (aspartate is a required nitrogen and carbon donor for the pyrimidine ring), and (2) accumulated succinate directly and competitively inhibits aspartate transcarbamylase (ATCase/CAD), the enzyme that commits aspartate to carbamoyl aspartate — the second step of pyrimidine synthesis (Hart et al., Nat Metab 2026, PMID 42082831). This dual impairment leaves SDH-deficient cells near a pyrimidine synthesis floor, with far less buffer to absorb additional de novo pathway blockade compared with normal cells. DHODH inhibitors (blocking dihydroorotate → orotate, step 4 of the same de novo pathway) selectively tip SDH-deficient cells into pyrimidine starvation while normal cells — with intact ATCase and adequate aspartate — sustain sufficient UMP production.",
    upstream_event:
      "SDH loss → succinate accumulation → (1) OAA/aspartate pool depletion via TCA truncation + (2) direct succinate-mediated inhibition of ATCase (CAD) → de novo pyrimidine synthesis suppression",
    downstream_effects: [
      "Reduced UMP/CTP/TTP biosynthesis in SDH-deficient cells",
      "Aspartate rebound that fails to rescue pyrimidine synthesis (succinate-ATCase block is the dominant constraint)",
      "Increased dependency on pyrimidine salvage (which may not fully compensate under proliferative demand)",
      "Selective synthetic vulnerability to DHODH inhibition in SDH-deficient vs. SDH-intact cells",
      "Potential synthetic lethal interaction with the concurrent aspartate and nucleotide deficiency imposed by the BRCAness pathway (Mechanism 14)",
    ],
    druggable: true,
    display_order: 17,
  },
  {
    name: "Pol θ-Mediated End-Joining (TMEJ) Backup Repair",
    slug: "polq-tmej-backup-repair",
    description:
      "SDH loss drives succinate accumulation, which competitively inhibits KDM4A/KDM4B (α-KG-dependent H3K9me3 demethylases) at DNA double-strand break sites. H3K9me3 persistence blocks TIP60/ATM recruitment and DNA end-resection, producing a global homologous recombination (HR) deficiency — the 'BRCAness' phenotype described by Sulkowski et al. (Nat Genet 2018; Nature 2020). HR-deficient cells cannot repair DSBs via the high-fidelity HR route and instead upregulate Pol θ-mediated end-joining (TMEJ, also called MMEJ), the backup DSB repair pathway executed by DNA polymerase theta (POLQ). TMEJ is error-prone (generating short deletions and microhomology footprints) but essential for survival when HR is unavailable. Ceccaldi et al. (Nature 2015, PMID 25642963) demonstrated that HR-deficient cancer cells are synthetically lethal with POLQ inhibition or depletion: when both HR and TMEJ are unavailable, unrepaired DSBs cause cell death. ART558, a first-in-class selective POLQ inhibitor (Artios Pharma), exploits this dependency and is in Phase 1 clinical development. The POLQ/TMEJ direction is mechanistically complementary to PARP inhibition in the same BRCAness context: PARP inhibitors trap SSBs that collapse into DSBs, which HR-deficient cells cannot resolve; POLQ inhibition blocks the backup TMEJ pathway those same cells depend on to survive accumulated DSBs.",
    upstream_event:
      "SDH loss → succinate accumulation → KDM4A/KDM4B inhibition → H3K9me3 persistence at DSBs → HR deficiency (BRCAness) → compensatory TMEJ/POLQ upregulation",
    downstream_effects: [
      "Homologous recombination (HR) deficiency in SDH-deficient cells",
      "Upregulation of POLQ-mediated end-joining (TMEJ/MMEJ) as backup DSB repair",
      "Increased dependency on POLQ for survival",
      "Synthetic lethality with POLQ inhibition (ART558) — confirmed in HR-deficient cancer models",
      "Error-prone TMEJ generates genomic instability (short deletions, microhomology junctions) contributing to tumor evolution",
    ],
    druggable: true,
    display_order: 18,
  },
  {
    name: "SSTR2 / Somatostatin Receptor Vulnerability",
    slug: "sstr2-somatostatin-vulnerability",
    description:
      "SDH-deficient pheochromocytomas and paragangliomas (PCC/PGL) maintain high-level somatostatin receptor subtype 2 (SSTR2) expression. Full agonist activation of SSTR2 selectively suppresses proliferation and induces apoptosis in SDHB-deficient cells versus wild-type controls, identifying SSTR2 as a direct pharmacological vulnerability (Ballard et al., Mol Biomed 2026, PMID 41928014). Cold somatostatin analogues (partial agonists: octreotide, lanreotide) do not recapitulate the selective cytotoxicity — full receptor activation is required. The clinical corollary is that SSTR2 high expression in SDH-deficient PPGL confers eligibility for peptide receptor radionuclide therapy (PRRT) with 177Lu-DOTATATE, which simultaneously delivers full SSTR2 agonism and targeted β-radiation. The concurrent BRCAness phenotype (Mechanism 14) may synergize with PRRT-induced DSBs, since SDH-deficient cells have impaired HR capacity to resolve radiation damage. This mechanism is relevant to SDH-deficient PPGL (neuroendocrine lineage, SSTR2-high); SDH-deficient GIST and RCC are not typically SSTR2-expressing.",
    upstream_event:
      "SDH loss (SDHB mutation predominantly) → maintained neuroendocrine differentiation state with high SSTR2 expression; full SSTR2 agonism is selectively cytotoxic in SDHB-deficient versus SDH-intact PCC/PGL cells",
    downstream_effects: [
      "Gi-GPCR coupling: SSTR2 full activation → adenylyl cyclase inhibition → cAMP suppression → anti-proliferative downstream signaling",
      "Selective apoptosis in SDHB-deficient cells upon SSTR2 full agonism (BIM-23120; PMID 41928014)",
      "High 177Lu-DOTATATE uptake in SSTR2-high SDH-deficient PPGL → targeted intratumoural β-radiation causing dense DSBs",
      "PRRT eligibility for SSTR2-positive SDH-deficient PPGL (confirmed SSTR2-high by DOTATATE-PET; PMID 42454478)",
      "Potential synergy of PRRT-induced DSBs with BRCAness (Mechanism 14): SDH-deficient cells cannot efficiently repair radiation-induced DSBs via HR",
    ],
    druggable: true,
    display_order: 19,
  },
  {
    name: "HIF-Driven MET and AXL Signaling",
    slug: "hif-met-axl-signaling",
    description:
      "SDH loss → succinate accumulation → PHD inhibition → pseudohypoxic HIF-1α/2α stabilization. HIF-1α transcriptionally activates the MET proto-oncogene (hepatocyte growth factor receptor) via direct binding to hypoxia-response elements (HREs) in the MET promoter (Pennacchietti et al., Cancer Cell 2003, PMID 12726861). MET upregulation drives invasive growth, PI3K/AKT/mTOR activation, and a positive-feedback HIF loop (MET → PI3K → HIF-1α). AXL (a TAM receptor tyrosine kinase) is co-upregulated in the pseudohypoxic tumor microenvironment and promotes tumor cell survival, EMT, and immune evasion. Multi-kinase inhibitors targeting VEGFR2/MET/AXL (cabozantinib) exploit this HIF-driven receptor tyrosine kinase upregulation.",
    upstream_event:
      "SDH loss → succinate → PHD inhibition → HIF-1α/2α stabilization → HRE-driven MET and AXL transcriptional upregulation",
    downstream_effects: [
      "MET overexpression → HGF-driven invasive growth and PI3K/AKT/mTOR activation",
      "MET → PI3K/AKT/mTOR → HIF-1α positive-feedback loop amplifying pseudohypoxic signaling",
      "AXL upregulation → tumor cell survival, EMT, and immunosuppressive TME contribution",
      "Multi-kinase vulnerability co-targeting VEGFR2/MET/AXL via cabozantinib",
      "SDH-deficient PPGL clinical activity: ORR 25%, median PFS 16.6 months (Natalie trial, Lancet Oncol 2024, PMID 38608693)",
    ],
    druggable: true,
    display_order: 20,
  },
  {
    name: "HIF-Driven PD-L1 / Checkpoint Immune Evasion",
    slug: "hif-pdl1-checkpoint-evasion",
    description:
      "Constitutive HIF-1α stabilization in SDH-deficient tumors (via succinate-mediated PHD inhibition) directly transcriptionally activates CD274 (PD-L1/B7-H1) via canonical hypoxia-response elements in the CD274 promoter. Tumor-surface PD-L1 engages PD-1 receptors on infiltrating cytotoxic T cells, triggering functional exhaustion and suppressing anti-tumor immunity. This is a second, HIF-driven immune-evasion arm that operates in parallel to the succinate-MCT1-IDO1 axis: both converge on T-cell suppression in the SDH-deficient tumor microenvironment. Blocking PD-1 with checkpoint inhibitors (pembrolizumab, nivolumab) restores T-cell effector function and is under clinical evaluation in GIST and paraganglioma.",
    upstream_event:
      "SDH loss → succinate → PHD inhibition → HIF-1α stabilization → HRE-driven CD274 transcription → tumor-surface PD-L1 → PD-1 ligation on T cells → T-cell exhaustion",
    downstream_effects: [
      "CD274 (PD-L1) upregulation on tumor cells via HIF-1α-driven HRE transcription",
      "PD-1/PD-L1 ligation suppresses CD8+ T-cell cytotoxicity and IFN-γ secretion",
      "Immunosuppressive tumor microenvironment synergistic with succinate-MCT1 and IDO1 arms",
      "Anti-PD-1 checkpoint blockade (pembrolizumab, nivolumab) restores T-cell effector function",
      "Clinical evaluation ongoing in GIST (NCT02834013 DART) and PPGL (NCT02721732, NCT02834013)",
    ],
    druggable: true,
    display_order: 21,
  },
  {
    name: "CDKN2A/CDK4/6 Cell Cycle Dysregulation",
    slug: "cdkn2a-cdk46-cell-cycle",
    description:
      "SDH loss drives CIMP-dependent epigenetic silencing of CDKN2A (encoding p16/INK4A), the principal physiological inhibitor of CDK4 and CDK6. Killian et al. (Cancer Discov 2013, PMID 23550148) identified CDKN2A promoter hypermethylation among ~85,000 hypermethylated CpG targets in SDH-deficient GIST (vs ~8,400 in KIT/PDGFRA-mutant GIST), demonstrating that CDKN2A silencing is part of the CIMP signature unique to SDH-deficient tumors. Loss of p16/INK4A removes the allosteric CDK4/6 brake, allowing cyclin D–CDK4/6 complexes to constitutively hyperphosphorylate RB1 and release E2F transcription factors, driving unrestrained G1→S transition. CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib) pharmacologically reimpose the CDK4/6 checkpoint that CIMP-driven p16 silencing ablated, restoring RB1-mediated cell cycle arrest.",
    upstream_event:
      "SDH loss → succinate → TET enzyme inhibition → CIMP → CDKN2A promoter hypermethylation → p16/INK4A silencing → constitutive CDK4/6 activity → RB1 hyperphosphorylation → E2F release → unrestrained S-phase entry",
    downstream_effects: [
      "CDKN2A promoter hypermethylation and p16/INK4A silencing (part of CIMP signature; Killian et al. Cancer Discov 2013, PMID 23550148)",
      "CDK4/6 constitutive activation due to loss of p16/INK4A allosteric inhibition",
      "RB1 chronic hyperphosphorylation → E2F transcription factors constitutively released",
      "Unrestrained G1/S transition; tumor cells bypass p16/INK4A restriction point",
      "Pharmacological CDK4/6 inhibition (palbociclib) restores RB1 hypophosphorylation and G1 arrest in RB1-intact tumors",
    ],
    druggable: true,
    display_order: 22,
  },
  {
    name: "CHK1 / Replication Stress Checkpoint (BRCAness)",
    slug: "chk1-brcas-replication-checkpoint",
    description:
      "SDH loss drives epigenetic silencing of homologous recombination (HR) repair factors — the BRCAness phenotype (Sulkowski et al. Nat Genet 2018, PMID 30013182; Nature 2020, PMID 32494005). HR-deficient cells accumulate stalled replication forks and become acutely dependent on the ATR→CHK1 checkpoint kinase axis to stabilize forks, coordinate origin firing, and prevent premature mitotic entry. CHK1 (CHEK1) inhibition in BRCAness-positive cells causes replication catastrophe and mitotic catastrophe — a mechanistic vulnerability distinct from ATR inhibition (Mechanism 13, which is further restricted to ATRX-null/ALT subsets) because CHK1 is the downstream effector relevant to all BRCAness-positive SDH-deficient tumors regardless of ATRX status.",
    upstream_event:
      "SDH loss → succinate → KDM4A/KDM4B inhibition (α-KG-dependent histone demethylases) → H3K9me3 persistence at double-strand break sites → impaired TIP60 acetyltransferase and ATM kinase recruitment → HR deficiency (BRCAness) → stalled replication forks → CHK1 checkpoint activation → tumor CHK1 dependency for fork stability and cell cycle coordination",
    downstream_effects: [
      "Stalled replication forks accumulate in BRCAness-positive SDH-deficient cells due to HR repair impairment",
      "CHK1 (phospho-Ser345 by ATR) stabilizes stalled forks by inactivating CDC25A→CDK2 and CDC25C→CDK1",
      "CHK1 inhibition causes unscheduled origin firing, replication catastrophe, and ssDNA accumulation",
      "Premature CDK1 activation drives mitotic catastrophe in cells with under-replicated DNA",
      "CHK1 inhibition is selective for BRCAness-positive (HR-deficient) cells; HR-proficient cells tolerate CHK1 loss via redundant checkpoint pathways",
      "Prexasertib (LY2606368) provides pharmacological CHK1/CHK2 inhibition with Phase 2 clinical data in HR-deficient solid tumors",
    ],
    druggable: true,
    display_order: 23,
  },
  {
    name: "TERT Telomerase Reactivation",
    slug: "tert-telomerase-reactivation",
    description:
      "TERT promoter mutations (c.-124C>T, C228T) occur in ~16.7% of SDHB-germline-positive metastatic pheochromocytoma/paraganglioma (PPGL), co-occurring exclusively with SDHB pathogenic variants (Batini et al., Arch Endocrinol Metab 2026, PMID 42155081). These hotspot mutations create de novo E-twenty-six (ETS) transcription factor binding sites in the TERT promoter, driving constitutive telomerase (TERT/TERC) transcription and telomere maintenance via the telomerase-dependent pathway. This is mechanistically distinct from the ATRX-loss/ALT pathway (Mechanism 13): ATRX-null tumors use recombination-based, telomerase-independent ALT, whereas TERT-promoter-mutant tumors rely on telomerase enzyme activity. Imetelstat (Rytelo) — a 13-mer thio-phosphoramidate oligonucleotide that competitively binds the TERT catalytic site as a template antagonist — directly inhibits telomerase and is FDA-approved (June 2024) for lower-risk MDS with transfusion-dependent anemia.",
    upstream_event:
      "SDHB loss (predominantly) → epigenetic instability → TERT promoter C228T mutation → de novo ETS binding site → constitutive TERT transcription → active telomerase complex → telomere maintenance in metastatic PPGL",
    downstream_effects: [
      "Constitutive TERT expression and telomerase enzyme activity in TERT-promoter-mutant PPGL",
      "Telomere-length maintenance enabling indefinite replicative potential in SDHB-metastatic tumors",
      "TERT promoter C228T co-occurs exclusively with SDHB PVs (16.7% of metastatic SDHB-PPGL; PMID 42155081)",
      "Telomerase-dependent pathway — mechanistically non-overlapping with ATRX-null/ALT (Mechanism 13)",
      "Imetelstat-mediated TERT catalytic-site blockade → progressive telomere shortening → replicative crisis → selective cell death in TERT-promoter-mutant tumors",
    ],
    druggable: true,
    display_order: 24,
  },
  {
    name: "MIBG / NET-Targeted Radionuclide Therapy",
    slug: "mibg-net-targeted-radiation",
    description:
      "The norepinephrine transporter (NET, encoded by SLC6A2) is selectively expressed on chromaffin-lineage cells including pheochromocytoma and paraganglioma, enabling tumor-selective intracellular delivery of radiolabeled guanethidine analogs (MIBG: meta-iodo/astatobenzylguanidine). NET actively transports MIBG analogs into catecholamine-storing vesicles, concentrating intracellular ionizing radiation in tumor cells expressing NET. In BRCAness-positive SDH-deficient PPGL, the established HR deficiency (Sulkowski et al. PMID 30013182/32494005) creates an additional vulnerability to radiation-induced DSBs — particularly high-LET alpha-particle radiation — because HR-impaired cells cannot efficiently repair complex clustered DNA lesions. ¹³¹I-MIBG (Azedra) delivers beta-particle radiation and is FDA-approved for iobenguane-avid PPGL. [²¹¹At]MABG delivers high-LET alpha-particle radiation, creating more complex DSBs especially cytotoxic in HR-deficient (BRCAness-positive) SDH-deficient cells.",
    upstream_event:
      "SDH loss → SDHB/SDHD-mutant chromaffin cell lineage → NET (SLC6A2) expression on tumor surface → MIBG analog selective intracellular uptake via NET → intracellular ionizing radiation → DNA DSBs; additional sensitization: SDH loss → succinate → KDM4A/KDM4B inhibition → H3K9me3 persistence at DSBs → HR deficiency (BRCAness) → impaired radiation-induced DSB repair",
    downstream_effects: [
      "NET/SLC6A2 mediates selective intracellular MIBG uptake in chromaffin-lineage PPGL cells; non-NET-expressing tissues receive minimal radiation dose",
      "¹³¹I-MIBG (Azedra): beta-particle (β⁻, max range ~2mm) delivered intracellularly; FDA-approved July 2018 for iobenguane-avid locally advanced/metastatic PPGL; ORR ~25%, CBR ~92% in MACS0010 registration trial",
      "[²¹¹At]MABG: alpha-particle (⁴He²⁺, path length 50–80μm, high-LET ~80 keV/μm) creates complex clustered DSBs; Phase 1 (Okamoto et al. CCR 2026, PMID 42490294): 1 PR + 7 SD in 10 MIBG-avid PCC/PGL patients at 2.1 MBq/kg, no DLTs",
      "BRCAness (Mechanism 14) predicts enhanced sensitivity to high-LET alpha-particle radiation: complex clustered DSBs require HR for accurate repair; HR-deficient SDH-deficient cells cannot efficiently resolve them, amplifying [²¹¹At]MABG cytotoxicity relative to NET-expressing SDH-intact tissues",
      "Panobinostat upregulates NET/SLC6A2 expression and MIBG uptake in PPGL cells at nanomolar concentrations (Martiniova et al. PMID 21098082), providing a combination rationale to enhance MIBG delivery",
      "Mechanistically distinct from ¹⁷⁷Lu-DOTATATE (Mechanism 19, SSTR2-targeted): different tumor surface receptor (NET vs SSTR2), different radiation type (alpha vs beta particles), different patient eligibility (MIBG-avid vs DOTATATE-avid PPGL)",
      "Limitation: NET expression is restricted to catecholamine-secreting neuroendocrine lineage — not applicable to SDH-deficient GIST (mesenchymal, no NET expression) or SDH-deficient RCC",
    ],
    druggable: true,
    display_order: 25,
  },
  {
    name: "NHEJ / DNA-PK Backup Repair",
    slug: "nhej-dnapk-backup-repair",
    description:
      "In HR-deficient BRCAness-positive SDH-deficient cells, the non-homologous end-joining (NHEJ) pathway becomes the primary backup for DNA double-strand break (DSB) repair. DNA-PKcs (PRKDC), together with Ku70/Ku80, forms the DNA-PK holoenzyme at DSB ends — phosphorylating H2AX, activating ARTEMIS nuclease for end processing, and enabling XRCC4-DNA ligase IV ligation. Inhibiting DNA-PKcs in HR-deficient cells (BRCAness from SDH loss) removes this compensatory NHEJ backup, creating synthetic lethality. HR-proficient normal cells retain HR as an alternative DSB repair route and are substantially less affected.",
    upstream_event:
      "SDH loss → succinate → KDM4A/KDM4B inhibition → H3K9me3 persistence at DSBs → impaired TIP60/ATM → HR deficiency (BRCAness) → NHEJ becomes dominant/sole DSB repair pathway → dependency on DNA-PKcs for NHEJ execution",
    downstream_effects: [
      "NHEJ is the primary DSB repair pathway in BRCAness-positive HR-deficient SDH-deficient cells",
      "DNA-PKcs (PRKDC) is required for DSB end-synapsis, processing, and ligation via XRCC4-DNA ligase IV",
      "Peposertib (M3814) inhibits DNA-PKcs → blocks NHEJ → unrepaired DSBs accumulate in BRCAness-positive cells",
      "HR-proficient normal cells tolerate DNA-PK inhibition via intact HR backup — providing a therapeutic window",
      "Combination with PRRT (Lu-177 DOTATATE, alpha-particle RLT) in SDH-deficient PPGL: radiation-induced DSBs + HR impairment (BRCAness) + NHEJ inhibition (peposertib) = triple DSB repair failure",
    ],
    druggable: true,
    display_order: 26,
  },
  {
    name: "cGAS-STING Innate Immune Activation",
    slug: "cgas-sting-innate-immune",
    description:
      "The BRCAness phenotype established in all SDH-deficient tumors (Sulkowski et al. Nat Genet 2018, PMID 30013182; Nature 2020, PMID 32494005) generates constitutive replication stress and chromosomal instability. Stalled, unrepaired replication forks lead to chromosomal mis-segregation during mitosis and formation of micronuclei — fragments of chromatin enclosed in abnormal nuclear membranes. Mackenzie et al. (Nature 2017, PMID 28738408) demonstrated that cGAS (cyclic GMP-AMP synthase; CGAS/MB21D1) localises to ruptured micronuclei and is activated by the exposed chromatin, producing 2′3′-cGAMP. This second messenger binds and activates STING (stimulator of interferon genes; STING1/TMEM173), which recruits TBK1 and activates IRF3 and NF-κB, driving IFN-β and type I interferon-stimulated gene (ISG) expression — an innate immune programme that can prime antitumor adaptive immunity. STING agonists bypass the cGAS sensing step entirely by directly binding and activating STING, amplifying this innate immune response in the SDH-deficient tumour microenvironment. Note: Liu et al. (Nature 2018, PMID 30356214) showed that a distinct nuclear pool of cGAS suppresses homologous recombination via PARP1 interaction; STING agonists act downstream of and independently from this nuclear cGAS pool. A second, complementary druggable node sits on the same axis: ENPP1 (ectonucleotide pyrophosphatase/phosphodiesterase 1) is the dominant extracellular hydrolase for 2\u20323\u2032-cGAMP. By degrading secreted cGAMP before it reaches STING on neighbouring dendritic and stromal cells, ENPP1 blunts paracrine STING signalling; ENPP1 inhibition preserves the cGAMP pool, sustains STING activation, and promotes dendritic-cell maturation and cytotoxic T-cell cross-priming.",
    upstream_event:
      "SDH loss → BRCAness (succinate → KDM4A/KDM4B inhibition → H3K9me3 at DSBs → HR deficiency) → chromosomal mis-segregation → micronuclei formation → micronuclear envelope rupture → cytoplasmic chromatin exposure → cGAS activation → cGAMP → STING → TBK1 → IRF3/NF-κB → IFN-β / ISG expression",
    downstream_effects: [
      "Micronuclei formation from BRCAness-driven chromosomal instability in SDH-deficient cells",
      "cGAS accumulation at ruptured micronuclei → 2′3′-cGAMP production (Mackenzie et al. Nature 2017, PMID 28738408)",
      "STING-TBK1 complex activation → IRF3 phosphorylation → nuclear translocation",
      "IFN-β and type I interferon-stimulated gene (ISG) transcription → innate immune priming",
      "Potential enhancement of adaptive antitumor immunity in the tumour microenvironment",
      "STING agonists (e.g. ulevostinag/MK-1454) amplify this response directly at STING, bypassing upstream cGAS sensing",
      "ENPP1 hydrolyses extracellular 2\u20323\u2032-cGAMP, limiting paracrine STING activation in the tumour microenvironment",
      "ENPP1 inhibition (RBS2418/uzaribat) restores cGAMP-driven STING signalling and enhances immune infiltration",
    ],
    druggable: true,
    display_order: 27,
  },
  {
    name: "HIF-Driven CXCR4/CXCL12 Chemokine Metastasis",
    slug: "hif-cxcr4-chemokine-metastasis",
    description:
      "Constitutive HIF-1α stabilization in SDH-deficient pseudohypoxic tumors transcriptionally activates CXCR4, the chemokine receptor for the CXCL12/SDF-1 gradient — a mechanism first described in VHL-deficient RCC (same pseudohypoxic phenotype) by Staller et al. (Nature 2003, PMID 13679920). CXCR4 overexpression drives chemotactic migration toward CXCL12-rich microenvironments (bone marrow, lymph nodes, vascular niches), mediating metastatic homing and dissemination. This pathway is pharmacologically targetable by plerixafor (AMD3100/Mozobil), an FDA-approved CXCR4 antagonist already in clinical use for stem cell mobilization.",
    upstream_event:
      "SDH loss → succinate → PHD inhibition → HIF-1α stabilization → HRE-driven CXCR4 transcriptional upregulation → CXCL12 gradient-directed chemotaxis → metastatic dissemination to CXCL12-rich organ niches",
    downstream_effects: [
      "CXCR4 transcriptionally upregulated by HIF-1α via hypoxia-response elements (HREs) in its promoter — mechanism established in VHL-deficient RCC (Staller et al. Nature 2003, PMID 13679920)",
      "CXCR4/CXCL12 axis drives chemotactic migration toward CXCL12-rich metastatic niches (bone marrow, lung parenchyma, lymph nodes)",
      "CXCR4 signaling activates PI3K/AKT, MAPK/ERK, and JAK/STAT3 pathways to promote tumor cell survival and proliferation at metastatic sites",
      "SDHB-deficient paraganglioma/pheochromocytoma has high metastatic potential (~30–70% for SDHB) — CXCR4 upregulation via pseudohypoxia may contribute to metastatic organotropism",
      "Plerixafor (AMD3100) is a competitive CXCR4 antagonist that blocks CXCL12 binding and CXCR4-mediated chemotaxis, FDA-approved for stem cell mobilization (Mozobil)",
    ],
    druggable: true,
    display_order: 28,
  },
  {
    name: "HSP90-Dependent HIF Pseudohypoxic Proteome Stability",
    slug: "hsp90-hif-client-chaperone",
    description:
      "HIF-1α and HIF-2α are obligate HSP90 client proteins: HSP90 maintains HIF-α subunits in a stable, VHL-competent conformation under normoxia and in an active, transcription-competent conformation under hypoxia. In SDH-deficient tumors, constitutive PHD inhibition by accumulated succinate drives permanent HIF-α stabilization, creating an absolute cellular dependence on HSP90 chaperone activity to maintain the hyperactive pseudohypoxic transcriptome. HSP90 inhibition at sufficient doses disrupts HIF-1α/2α conformation, directing these client proteins to proteasomal degradation independently of VHL, collapsing the SDH-loss-driven pseudohypoxic gene expression program.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD2/PHD3 inhibition → VHL-independent HIF-1α/2α stabilization → constitutive pseudohypoxic transcription → HSP90 required to maintain HIF-α client proteins in active conformation → tumor HSP90 chaperone dependency for pseudohypoxic proteome maintenance",
    downstream_effects: [
      "HIF-1α and HIF-2α are obligate HSP90 client proteins; HSP90 inhibition routes HIF-α to proteasomal degradation via an alternative ubiquitin ligase pathway independent of VHL",
      "High-dose HSP90 inhibition reduces HIF-1α protein levels and suppresses HIF target gene transcription (VEGF, GLUT1, LDHA, CAIX)",
      "Ganetespib (STA-9090), a second-generation non-ansamycin HSP90 inhibitor, achieves HIF-1α client degradation without the hepatotoxicity of first-generation agents",
      "HSP90 inhibition in SDH-deficient cells disrupts the constitutively activated pseudohypoxic proteome that drives tumor growth and metastatic potential",
      "Caution: low-dose HSP90 inhibition can paradoxically increase HIF-1α by impairing VHL-binding competency; anti-tumor effect requires doses sufficient to trigger proteasomal client degradation",
      "NCT01039519 (Phase 2 ganetespib in refractory GIST, n=27, completed) provides the most direct clinical anchor for this mechanism in GIST",
    ],
    druggable: true,
    display_order: 29,
  },
  {
    name: "Cuproptosis via Lipoylation-mtFAS Vulnerability",
    slug: "cuproptosis-lipoylation-mtfas",
    description:
      "SDH loss constitutively upregulates FASN-dependent lipid synthesis (Rodríguez-Flores et al. Cancer Res 2026, PMID 41520938); FASN supplies mitochondrial fatty acid synthesis (mtFAS) with octanoyl-ACP, the obligate precursor for lipoic acid biosynthesis. Elevated lipoic acid synthesis increases the lipoylated pool of TCA cycle proteins (DLAT, DLST). Copper ionophores (elesclomol) deliver Cu²⁺ intracellularly; FDX1 (ferredoxin-1) reduces Cu²⁺ → Cu⁺, which directly attacks lipoylated TCA proteins, triggering proteotoxic aggregation and cell death via cuproptosis (Tsvetkov et al. Science 2022, PMID 35588000). SDH-deficient cells, with constitutively elevated lipoylated TCA proteins via the FASN→mtFAS→lipoic acid chain, may be selectively vulnerable to copper ionophore-induced cuproptosis.",
    upstream_event:
      "SDH loss → succinate accumulation → FASN upregulation (PMID 41520938) → elevated FASN→mtFAS octanoyl-ACP flux → increased lipoic acid biosynthesis (LIPT1/LIPT2) → elevated lipoylated TCA proteins (DLAT, DLST) → heightened FDX1-mediated Cu⁺ attack sensitivity → cuproptosis",
    downstream_effects: [
      "FDX1 reduces Cu²⁺ → Cu⁺; Cu⁺ directly attacks lipoylated DLAT and DLST, causing toxic aggregation and proteotoxic cell death (Tsvetkov et al. Science 2022, PMID 35588000)",
      "Elesclomol (STA-4783) is a copper ionophore that shuttles Cu²⁺ across the plasma membrane to mitochondrial FDX1, inducing cuproptosis",
      "FDX1 expression level is the primary determinant of cuproptosis sensitivity; lipoylated-DLAT aggregation is the proximal cytotoxic event",
      "SDH-deficient cells exhibit FASN dependency (PMID 41520938); the FASN→mtFAS→lipoic acid flux elevation predicts an elevated lipoylated DLAT/DLST substrate pool that lowers the cuproptosis threshold",
      "Cuproptosis is mechanistically distinct from apoptosis, ferroptosis, and necroptosis — cells resistant to conventional cell death may retain cuproptosis sensitivity",
      "Phase I/II clinical context for elesclomol: NCT04710888 (advanced mesothelioma, FDX1-high tumors) establishes tolerability and dosing for the copper ionophore class",
    ],
    druggable: true,
    display_order: 30,
  },
  {
    name: "Reductive Carboxylation / ACLY Bottleneck",
    slug: "reductive-carboxylation",
    description:
      "With SDH (Complex II) inactivated, SDH-deficient cells cannot synthesize citrate via the forward TCA cycle. Instead, they run IDH reactions in reverse — reductive carboxylation — using glutamine-derived α-ketoglutarate to generate isocitrate and then citrate. This reductively generated citrate is exported to the cytoplasm and cleaved by ATP-citrate lyase (ACLY) into acetyl-CoA and oxaloacetate. ACLY therefore acts as the obligate bottleneck enzyme converting the products of reductive carboxylation into biosynthetic substrates. This was established by 13C isotopic tracing in tumor cells with ETC-complex defects and fumarate hydratase mutations (Mullen et al., Nature 2012, PMID 22101431).",
    upstream_event:
      "SDH loss (Complex II inactivation) → forward TCA citrate synthesis blocked → glutamine-dependent reductive carboxylation via reverse IDH1/2 → cytosolic citrate → ACLY cleavage to acetyl-CoA + oxaloacetate",
    downstream_effects: [
      "Acetyl-CoA production for de novo fatty acid synthesis (FASN/ACC) and histone acetylation",
      "Oxaloacetate for aspartate synthesis and gluconeogenic intermediates",
      "Selective dependency on ACLY as the obligate bottleneck of the alternative biosynthetic route",
      "SDH-deficient cells disproportionately vulnerable to ACLY inhibition compared to normal cells using forward TCA",
      "ACLY inhibition by bempedoic acid cuts acetyl-CoA supply at the reductive carboxylation node",
    ],
    druggable: true,
    display_order: 31,
  },
  {
    name: "HIF-Driven IGF2/IGF1R Autocrine Growth Loop",
    slug: "hif-igf2-igf1r-growth-signaling",
    description:
      "SDH loss constitutively activates HIF-1α/2α pseudohypoxia and drives CIMP DNA hypermethylation — two independent mechanisms that both upregulate IGF2 (insulin-like growth factor 2), creating an autocrine/paracrine growth loop via IGF1R and IR-A. IGF2 is among the most uniformly overexpressed transcripts in pseudohypoxic pheochromocytoma/paraganglioma (100% overexpression in PCC in one cohort: Nielsen et al. Endocr Relat Cancer 2015, PMID 26400872). This IGF1R-driven mitogenic and survival axis is pharmacologically targetable by linsitinib (OSI-906), a dual IGF1R/insulin receptor inhibitor.",
    upstream_event:
      "SDH loss → succinate → (1) PHD inhibition → HIF-1α/2α constitutive stabilisation → hypoxia-response element (HRE)-driven IGF2 transcriptional induction; AND (2) succinate → TET1/2/3 inhibition → CIMP epigenetic silencing → H19 imprinting control region (ICR) hypermethylation → loss of genomic imprinting → biallelic IGF2 expression → massive IGF2 protein secretion → IGF1R and IR-A receptor activation → PI3K/AKT/mTOR and MAPK/ERK proliferative and survival signalling",
    downstream_effects: [
      "HIF-1α/2α constitutively transcribes IGF2 via hypoxia-response elements (HREs) in the IGF2 promoter — the same pseudohypoxic mechanism that drives VEGF, CAIX, and GLUT1 in SDH-deficient tumours",
      "CIMP-driven methylation of the H19 imprinting control region (ICR) silences the H19 non-coding RNA repressor, de-repressing the adjacent IGF2 locus on the normally silent maternal allele (loss of imprinting → biallelic IGF2 expression; Nielsen et al. Endocr Relat Cancer 2015, PMID 26400872)",
      "IGF2 overexpression is near-universal in pheochromocytomas (100% in a 10-PCC cohort; Nielsen et al. 2015, PMID 26400872) and elevated in adrenocortical carcinoma, the closest analogue with the same IGF2-driven mechanism",
      "IGF2 binds IGF1R (high affinity) and IR-A (isoform expressed in foetal/cancer tissue) → receptor autophosphorylation → IRS1/IRS2 docking → PI3K/AKT/mTOR activation (converging with Mechanism 4) and MAPK/ERK proliferative signalling",
      "Linsitinib (OSI-906) is an ATP-competitive dual inhibitor of IGF1R kinase (IC50 ~35 nM) and IR (IC50 ~75 nM); it was advanced to a Phase 3 randomised controlled trial (NCT00924989) in IGF2-overexpressing adrenocortical carcinoma, establishing clinical-stage pharmacology and tolerability data directly in an IGF2-driven tumour",
      "Downstream PI3K/AKT/mTOR engagement creates rationale for combination with mTOR inhibitors (everolimus, Mechanism 4) or AKT inhibitors (capivasertib, Mechanism 27) — IGF1R inhibition could prevent feedback AKT re-activation seen with mTOR monotherapy",
    ],
    druggable: true,
    display_order: 32,
  },
  {
    name: "HIF-Driven CD73/Adenosine Immunosuppression",
    slug: "hif-cd73-adenosine-immunosuppression",
    description:
      "Constitutive HIF-1α stabilization in SDH-deficient tumors transcriptionally activates NT5E (CD73), a cell-surface ecto-5'-nucleotidase, via a canonical hypoxia-response element in the NT5E promoter. CD73 converts extracellular AMP to adenosine, which accumulates in the tumor microenvironment and binds A2A and A2B receptors on infiltrating T cells and NK cells. A2A/A2B signaling elevates cAMP and suppresses effector T-cell activation, IFN-γ secretion, and cytotoxic function — a third, mechanistically distinct immune-evasion arm complementary to the succinate-MCT1, IDO1, and PD-L1 axes.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD inhibition → constitutive HIF-1α stabilization → HRE-driven NT5E/CD73 transcriptional activation → CD73-catalyzed extracellular AMP → adenosine",
    downstream_effects: [
      "NT5E/CD73 upregulation on tumor cells via HIF-1α binding to hypoxia-response element (HRE) in the NT5E promoter",
      "Elevated extracellular adenosine in the tumor microenvironment",
      "Adenosine → A2A/A2B receptor activation on CD4+/CD8+ T cells and NK cells → cAMP/PKA elevation → effector function suppression",
      "IFN-γ secretion, TCR signaling, and cytotoxic T-cell degranulation suppressed",
      "Anti-CD73 antibodies (oleclumab/MEDI9447) block CD73 enzymatic activity, reducing adenosine production",
    ],
    druggable: true,
    display_order: 33,
  },
  {
    name: "One-Carbon Folate / Nucleotide Synthesis Dependency (MTHFD2)",
    slug: "one-carbon-folate-nucleotide-synthesis",
    description:
      "Unvalidated research hypothesis: metabolic stress after SDH loss may create a one-carbon metabolism vulnerability. SDH-specific MTHFD2 dependency is not established by the sources checked for the October 7 drug-identity correction. The former LY3410738 pairing was incorrect: LY3410738 inhibits mutant IDH1/IDH2, not MTHFD2/MTHFD1L (PMID 41026608; NCT04521686). TH9619 is a verified MTHFD1/2 biochemical inhibitor and clinical-stage research lead, but cellular mitochondrial MTHFD2 inhibition was not observed in the primary cancer study (PMID 37012496). SDH-specific TH9619 sensitivity remains unvalidated; drug identity is not proof of this dependency.",
    upstream_event:
      "Hypothesis only: SDH loss and metabolic stress may alter one-carbon metabolism; the proposed MTHFD2 dependency requires direct SDH-specific validation.",
    downstream_effects: [
      "SDH-specific MTHFD2 upregulation and selective inhibitor sensitivity remain unresolved",
      "LY3410738 must not be used as an MTHFD2 inhibitor or evidence for this pathway",
    ],
    druggable: false,
    display_order: 34,
  },
  {
    name: "G-Quadruplex DNA Stabilization — BRCAness Synthetic Lethality",
    slug: "g4-quadruplex-brcas-lethality",
    description:
      "G-quadruplex (G4) DNA structures form at guanine-rich sequences genome-wide — at telomeres, gene promoters, replication origins, and non-B-DNA sites — during transcription and replication. CX-5461 stabilizes G4 DNA, blocking replication fork progression and inducing DNA strand breaks that require BRCA-mediated homologous recombination (HR) for repair (Xu et al., Nat Commun 2017, PMID 28211448). In SDH-deficient tumors, succinate accumulation inhibits KDM4A and KDM4B histone demethylases at double-strand break sites, impairs TIP60 acetyltransferase and ATM kinase recruitment, and establishes constitutive HR deficiency (BRCAness) independently of BRCA1/2 mutation status (Sulkowski et al., Nat Genet 2018, PMID 30013182; Nature 2020, PMID 32494005). This BRCAness renders SDH-deficient cells unable to repair G4-induced DNA damage, creating synthetic lethality. In ATRX-null/ALT-positive SDHB-metastatic PPGL (~30–40% of metastatic cases), ATRX loss independently elevates the G4 burden at telomeric and non-telomeric chromatin, amplifying CX-5461 sensitivity beyond the BRCAness baseline.",
    upstream_event:
      "SDH loss → succinate accumulation → competitive inhibition of α-KG-dependent KDM4A/KDM4B histone demethylases → H3K9me3 persistence at DSB sites → impaired TIP60/ATM → HR deficiency (BRCAness); CX-5461 stabilizes G4 DNA → stalled replication forks → DSBs → BRCAness-selective lethality; amplified in ATRX-null/ALT cells by elevated baseline G4 burden",
    downstream_effects: [
      "CX-5461 stabilizes G-quadruplex DNA structures genome-wide, blocking replication fork progression and generating single-stranded DNA gaps and DSBs",
      "Resulting DNA damage requires BRCA1/2-mediated HR for repair; SDH-deficient BRCAness cells cannot execute HR → selective cytotoxicity",
      "Xu et al. 2017 (PMID 28211448) demonstrated CX-5461 selectivity in BRCA1/2-deficient patient-derived xenograft models, including tumours resistant to PARP inhibition — establishing a mechanistic distinction from PARP inhibitors",
      "ATRX-null/ALT SDHB-metastatic PPGL (~30–40% of metastatic cases) carries elevated G4 burden from ATRX-mediated G4 resolution failure, predicted to amplify CX-5461 sensitivity beyond BRCAness alone",
      "Non-redundant with PARP inhibitors (olaparib/niraparib), DNA-PKcs inhibitors (elimusertib), CHK1 inhibitors (prexasertib), or POLQ inhibitors (ART558) — G4 stabilization generates the upstream DSB load rather than preventing its resolution",
      "Phase 1 NCT02719977 (BRCA1/2-deficient hematologic malignancies) and Phase 1b NCT03914288 (BRCA1/2-mutated solid tumours) establish CX-5461 clinical pharmacology in the BRCAness patient population",
    ],
    druggable: true,
    display_order: 35,
  },
  {
    name: "CDK9 / P-TEFb Super-Enhancer Transcription Elongation",
    slug: "cdk9-super-enhancer-elongation",
    description:
      "SDH loss in GIST drives CIMP (CpG island methylator phenotype) via succinate-mediated TET inhibition. CIMP-driven methylation of CTCF insulator sequences disrupts chromatin boundaries, enabling the formation of an ectopic FGF3/FGF4 super-enhancer — directly established by Merriam et al. in SDH-deficient GIST (Nat Med 2026, PMID 42191879). Active super-enhancers are dependent on CDK9 (cyclin-dependent kinase 9), the catalytic subunit of the positive transcription elongation factor b (P-TEFb). CDK9 phosphorylates Ser2 of the RNA polymerase II C-terminal domain (CTD), releasing Pol II from promoter-proximal pausing (held by DSIF/NELF) and enabling productive transcriptional elongation. At super-enhancers — densely clustered transcription factor and Mediator binding regions marked by high H3K27ac — CDK9-mediated Pol II CTD Ser2 phosphorylation is rate-limiting for transcription of SDH-deficient-GIST-specific oncogenes driven from the ectopic super-enhancer. BRD4 (inhibited by BET inhibitors, already in the engine) reads H3K27ac and recruits P-TEFb/CDK9 to super-enhancers; CDK9 inhibition therefore acts downstream of BRD4 on the same super-enhancer axis but at the elongation kinase step rather than the chromatin reader step — pharmacologically distinct and non-redundant.",
    upstream_event:
      "SDH loss → succinate → TET inhibition → CIMP → CTCF insulator methylation → chromatin boundary disruption → ectopic FGF3/FGF4 super-enhancer (Merriam Nat Med 2026, PMID 42191879) → BRD4-recruited CDK9/P-TEFb → Pol II CTD Ser2 phosphorylation → transcriptional elongation of SE-driven oncogenes",
    downstream_effects: [
      "CDK9 phosphorylates Ser2 of the RNA Pol II CTD heptapeptide repeat, releasing Pol II from promoter-proximal pause (DSIF/NELF-mediated) and enabling elongation through gene bodies",
      "Super-enhancer-driven oncogene transcription (including FGF3/FGF4 and other SE-associated genes in SDH-deficient GIST) is disproportionately sensitive to CDK9 inhibition relative to constitutively transcribed housekeeping genes",
      "CDK9/P-TEFb is directly recruited to super-enhancers by BRD4 (via its BRD4 interaction domain on Cyclin T1), creating a hierarchical dependency: CIMP → SE formation → BRD4 → CDK9 → SE gene elongation",
      "CDK9 inhibition produces selective transcriptional downregulation of high-output SE-driven genes (including MCL1, MYC, and tumor-specific SE-activated oncogenes) versus housekeeping genes — the mechanistic basis for therapeutic window",
      "BRD4 inhibitors (already in engine) block CDK9 recruitment; CDK9 inhibitors block CDK9 kinase activity directly — orthogonal pharmacological nodes on the same elongation axis",
    ],
    druggable: true,
    display_order: 36,
  },
  {
    name: "CBP/p300 HAT Co-Activator",
    slug: "cbp-p300-hat-coactivator",
    description:
      "HIF-1α and HIF-2α require CBP (CREBBP) and p300 (EP300) as obligate transcriptional co-activators. In SDH-deficient pseudohypoxic tumors, constitutively stabilized HIF-α subunits recruit CBP/p300 via the HIF C-TAD domain (Arany et al. PNAS 1996, PMID 8917528). p300/CBP then write H3K27ac marks at HIF target gene promoters and at ectopic super-enhancers — as demonstrated at the FGF3/FGF4 locus in SDH-deficient GIST (Merriam et al. Nat Med 2026, PMID 42191879). Blocking the p300/CBP bromodomain prevents co-activator recruitment to HIF-α C-TAD and collapses the SDH-loss-driven HIF transcriptome, including VEGF, CXCR4, PD-L1, BIRC5, and IGF2.",
    upstream_event:
      "SDH loss → succinate → PHD inhibition → HIF-1α/2α stabilization → HIF C-TAD domain recruits CBP/p300 bromodomain → p300/CBP HAT domain writes H3K27ac at HIF target promoters and super-enhancers",
    downstream_effects: [
      "H3K27ac deposition at HIF target gene promoters (VEGF, CXCR4, PD-L1, BIRC5, IGF2)",
      "Super-enhancer maintenance at ectopic HIF-activated loci (e.g. FGF3/FGF4 in SDH-deficient GIST, PMID 42191879)",
      "CBP/p300 bromodomain inhibition displaces HIF co-activator complex → transcriptional shutdown of HIF-driven genes",
      "Mechanistically distinct from BRD4/BET (H3K27ac reader) and EZH2 (H3K27me3 writer) — inhibits the H3K27ac writer step",
      "HIF co-activator dependency is universal across SDH-deficient tumor types (GIST, PPGL, RCC)",
    ],
    druggable: true,
    display_order: 37,
  },
  {
    name: "HIF→CA9 Tumour pH Regulation",
    slug: "hif-ca9-ph-regulation",
    description:
      "SDH-deficient cells constitutively activate HIF-1α and HIF-2α via the pseudohypoxia pathway. One of the direct HIF transcriptional targets is Carbonic Anhydrase IX (CA9/CAIX) — Wykoff et al. (Cancer Res 2000, PMID 11156414) identified a HIF-1-dependent hypoxia-response element (HRE) in the CA9 minimal promoter and showed that CA9 is among the most tightly HIF-regulated genes in tumour cells. CA9 is a transmembrane metalloenzyme (UniProt Q16790) that catalyses the reversible hydration of CO₂ to H⁺ and HCO₃⁻ (CO₂ + H₂O ⇌ H⁺ + HCO₃⁻). The extracellular-facing active site releases H⁺ into the tumour microenvironment, creating a low extracellular pH (pHe ~6.5–6.9) while bicarbonate is imported to buffer intracellular pH. This enforced reverse pH gradient — acid outside, near-neutral inside — promotes invasion (via acid-activated cathepsins and matrix metalloproteinases), immune evasion (acidic TME suppresses T-cell cytotoxicity), and multidrug resistance (weakly basic drugs trapped in acidic extracellular space). CAIX membranous staining is detected in SDHx/VHL-related pseudohypoxic PPGLs (Mete et al. Am J Surg Pathol 2021, PMID 33826547).",
    upstream_event:
      "SDH loss → succinate accumulation → competitive PHD2/PHD3 inhibition → constitutive HIF-1α/2α stabilisation → HRE-driven CA9 transcription → transmembrane CA9 protein expression → extracellular CO₂ → H⁺ + HCO₃⁻ catalysis → tumour acidosis",
    downstream_effects: [
      "Extracellular acidification (pHe 6.5–6.9) activates matrix metalloproteinases and cathepsins → enhanced local invasion and basement membrane degradation",
      "Acidic TME suppresses CD8⁺ T-cell cytolytic function and NK cell activity → immune evasion",
      "Reverse pH gradient traps weakly basic chemotherapeutics in extracellular space (protonated, membrane-impermeant form) → reduced intracellular drug accumulation → multidrug resistance",
      "CA9 inhibition by SLC-0111 (WBI-5111) restores extracellular pH homeostasis and sensitises tumours to immune effector cells",
      "SLC-0111 completed Phase 1 monotherapy safety/PK study in solid tumours (NCT02215850) and Phase 1b/2 combination with gemcitabine in CAIX-positive pancreatic adenocarcinoma (NCT03450018)",
    ],
    druggable: true,
    display_order: 38,
  },
  {
    name: "Aurora A Kinase / HIF Transcriptional Amplification",
    slug: "aurora-kinase-hif-feedback",
    description:
      "Nuclear Aurora A kinase (AURKA) directly binds HIF1β (ARNT — the constitutively expressed HIF dimerization partner) and co-activates transcription of HIF target genes under normoxic conditions, independently of HIF1α protein stabilization. Whately et al. (Oncogene 2021, PMID 34326467) demonstrated that nuclear AURKA recruits CBP/p300 coactivators and TFIIB/RNA Pol II to HRE-containing promoters, driving HIF-dependent gene expression without elevating HIF1α protein. In SDH-deficient tumors, where succinate-mediated PHD inhibition already constitutively stabilizes HIF1α/2α, AURKA overexpression adds a second, independent HIF co-activation signal that amplifies the pseudohypoxic transcriptional program. AURKA also stabilizes MYCN protein in neuroendocrine-lineage tumors by preventing FBXW7-mediated proteasomal degradation — relevant to PPGL. Alisertib (MLN8237) is an oral selective AURKA inhibitor with Phase 2 clinical data in neuroendocrine tumors (NCT01799278).",
    upstream_event:
      "SDH loss → constitutive pseudohypoxia (succinate → PHD inhibition → HIF1α/2α stabilization) PLUS AURKA overexpression → nuclear AURKA directly binds HIF1β (ARNT) on HRE-containing promoters → CBP/p300 and TFIIB/RNA Pol II recruitment → amplified HIF target gene transcription independent of HIF1α levels; secondary axis: AURKA phosphorylates MYCN Thr58, blocking FBXW7-mediated proteasomal degradation and stabilizing MYCN in neural crest-lineage PPGL cells",
    downstream_effects: [
      "Nuclear AURKA binds HIF1β (ARNT) and co-activates transcription of HIF target genes (VEGFA, survival/invasion genes, stemness factors) without requiring elevated HIF1α protein (Whately et al. Oncogene 2021, PMID 34326467)",
      "AURKA-HIF1β complex recruits CBP, p300, and TFIIB/RNA Pol II components, forming a transcriptionally active complex on HRE-containing promoters confirmed by mass spectrometry",
      "In SDH-deficient tumors, both HIF arms are simultaneously active: canonical HIF1α/2α stabilization (succinate-PHD inhibition) AND AURKA-HIF1β co-activation — dual convergent HIF transcription",
      "AURKA stabilizes MYCN protein by phosphorylating Thr58, preventing FBXW7 ubiquitin ligase recognition and proteasomal degradation — relevant to neural crest chromaffin-lineage PPGL",
      "Alisertib (MLN8237) is an oral selective AURKA inhibitor (IC50 1.2 nM AURKA vs 396 nM AURKB; >300-fold selectivity); Phase 2 data in neuroendocrine tumors (NCT01799278, n=60, completed with results)",
    ],
    druggable: true,
    display_order: 39,
  },
  {
    name: "HIF→CD47 Phagocytosis Evasion",
    slug: "hif-cd47-phagocytosis-evasion",
    description:
      "SDH-deficient cells constitutively activate HIF-1α and HIF-2α via the pseudohypoxia pathway (succinate → PHD2/PHD3 inhibition → HIF-α stabilisation). Samanta et al. (PNAS 2018, PMID 29367423) reported, in chemotherapy-enriched triple-negative breast cancer cells (a non-SDH model), that HIF-1α simultaneously co-induces three immune-checkpoint/evasion genes — CD73 (NT5E), CD47, and CD274 (PD-L1) — via canonical hypoxia-response elements (HREs) in their respective promoters. CD47 (Integrin-Associated Protein; UniProt Q08722) is a ubiquitously expressed 'don't eat me' signal: its extracellular domain engages SIRPα (CD172a) on tumour-associated macrophages (TAMs) and tumour-associated neutrophils, triggering SIRPα ITIM phosphorylation, SHP-1/SHP-2 phosphatase recruitment, and myosin IIA dephosphorylation — collectively preventing the cytoskeletal reorganisation required for phagocytosis. In SDH-deficient tumours, constitutive pseudohypoxic HIF-1α activity is predicted to drive constitutive CD47 overexpression on the tumour cell surface, delivering a chronic, oxygen-independent anti-phagocytic signal that shields tumour cells from macrophage and neutrophil innate immune surveillance. This is mechanistically distinct from all T-cell adaptive immune axes (PD-1, LAG-3), metabolic suppression of T-cells (adenosine, IDO1, succinate direct suppression), and the innate cGAS-STING pathway — it is the first myeloid phagocytosis-checkpoint direction in this engine.",
    upstream_event:
      "SDH loss → succinate accumulation → competitive PHD2/PHD3 prolyl hydroxylase inhibition → constitutive VHL-independent HIF-1α/2α stabilisation → HIF-1α binding to HRE in CD47 promoter (Samanta et al. PNAS 2018, PMID 29367423) → constitutive CD47 mRNA and protein overexpression on tumour cell surface → CD47 extracellular domain engages SIRPα (CD172a) ITIM receptor on tumour-associated macrophages and tumour-associated neutrophils → SIRPα ITIM tyrosine phosphorylation → SHP-1 and SHP-2 phosphatase recruitment → myosin IIA dephosphorylation → impaired actin-myosin cytoskeletal reorganisation → anti-phagocytic 'don't eat me' signal → macrophage and neutrophil phagocytosis escape",
    downstream_effects: [
      "Constitutive HIF-1α binding to the CD47 gene HRE drives oxygen-independent CD47 overexpression in SDH-deficient pseudohypoxic tumour cells (mechanistic basis: PMID 29367423)",
      "CD47-SIRPα ligation on tumour-associated macrophages (TAMs) delivers ITIM-mediated co-inhibitory signal → SHP-1/SHP-2 recruitment → myosin IIA dephosphorylation → impaired phagosome formation → phagocytosis escape",
      "High CD47 expression correlates with poor prognosis and immune evasion in multiple solid tumour types; CD47 acts as a 'do not eat me' marker enabling tumour cell immune surveillance escape from innate myeloid cells",
      "Magrolimab (Hu5F9-G4; Gilead) is an anti-CD47 IgG4 monoclonal antibody that blocks CD47-SIRPα interactions, eliminating the anti-phagocytic signal and permitting macrophage-mediated phagocytosis; Phase 1b data in solid tumours available (NCT02216409)",
      "CD47 blockade combined with tumour-opsonising antibodies (rituximab, cetuximab, trastuzumab) produces synergistic macrophage phagocytosis via simultaneous SIRPα de-inhibition (magrolimab) and Fcγ receptor activation (Fc-bearing opsonins)",
    ],
    druggable: true,
    display_order: 41,
  },
  {
    name: "Succinate → T-Cell Exhaustion / LAG-3 Checkpoint",
    slug: "succinate-lag3-exhaustion",
    description:
      "Extracellular succinate accumulation in the SDH-deficient tumor microenvironment (TME) directly suppresses T-cell function and can promote T-cell exhaustion, which is hypothesised (not shown in the cited work) to drive upregulation of inhibitory checkpoint receptors including LAG-3 (Lymphocyte Activation Gene 3) on tumor-infiltrating CD8⁺ T cells. LAG-3 binds MHC-II on antigen-presenting cells with higher affinity than CD4, and ligation of LAG-3 on exhausted TILs delivers a co-inhibitory signal that arrests T-cell effector programs. Relatlimab, an FDA-approved anti-LAG-3 monoclonal antibody (Opdualag, with nivolumab), targets this exhaustion-driven checkpoint.",
    upstream_event:
      "SDH loss → succinate accumulation → T-cell functional suppression and exhaustion in immunosuppressive TME (Gudgeon et al. Cell Rep 2022, PMID 35977513; Pfefer T et al., Immunol Lett 2026 review, PMID 41724335) → (inferred, untested) LAG-3 upregulation on exhausted TILs",
    downstream_effects: [
      "Extracellular succinate directly suppresses CD8⁺ T-cell cytolytic function in the TME (PMID 35977513)",
      "Succinate can promote T-cell exhaustion (PMID 41724335, review); LAG-3 upregulation in this setting is an inference, not shown in the cited work",
      "LAG-3 on exhausted TILs binds MHC-II on tumor cells and APCs, delivering co-inhibitory signals that reinforce the exhausted phenotype and impair TCR-proximal signaling",
      "Anti-LAG-3 blockade with relatlimab restores T-cell effector function in combination with PD-1 blockade (NCT03470922, RELATIVITY-047)",
    ],
    druggable: true,
    display_order: 40,
  },
  {
    name: "IDO1–Kynurenine–Treg–CTLA-4 Immunosuppression Axis",
    slug: "ido1-kynurenine-treg-ctla4",
    description:
      "SDH applicability is hypothetical. PMID 42230482 is Zhou et al.'s 2026 review of metastatic PPGL multi-omics, including aberrant kynurenine metabolism and immunosuppression, not primary confirmation of HIF-driven IDO1 overexpression or a CTLA-4/Treg dependency in SDHB tumors. The proposed SDH -> kynurenine -> Treg -> CTLA-4 chain needs direct validation. Ipilimumab blocks CTLA-4 interactions with CD80/CD86, augmenting T-cell activation; reduced Treg function may contribute (Yervoy prescribing information). Fc-dependent Treg depletion is supported in human-Fc-receptor mouse models (Arce Vargas et al., PMID 29576375), but human tumor studies found no significant FOXP3+ Treg depletion (Sharma et al., PMID 30054281). It must not be described as a proven dominant human mechanism or demonstrated in SDH-deficient tumors. DART (NCT02834013) includes GIST and pheochromocytoma/paraganglioma cohorts, but histology-based eligibility is not a dedicated SDH-deficient cohort or proof of benefit in that molecular subgroup. Final overall DART results are Patel et al., 2026, PMID 41997295; combination outcomes do not establish ipilimumab monotherapy efficacy.",
    upstream_event:
      "Hypothesis: SDH-associated metabolic and immune changes may affect kynurenine/Treg/CTLA-4 signaling; no direct SDH-specific CTLA-4 dependency is established here.",
    downstream_effects: [
      "CTLA-4 blockade can augment effector T-cell activation; SDH-specific sensitivity remains unresolved",
      "Fc-mediated Treg depletion is model-dependent and not established as a dominant human mechanism",
      "DART is a rare-tumor combination trial, not proof of SDH-specific benefit",
    ],
    druggable: true,
    display_order: 42,
  },
  {
    name: "CD155/PVR-TIGIT Immune Evasion (unvalidated SDH hypothesis)",
    slug: "hif-cd155-tigit-exhaustion",
    description: "Unvalidated SDH research hypothesis: succinate-associated pseudohypoxia might alter CD155/PVR expression and TIGIT checkpoint activity. Neither this chain nor selective benefit from TIGIT blockade is established in SDH-deficient cancers by the sources reviewed. No SDH-specific tiragolumab result was verified in this review. This is a research lead, not a treatment recommendation. Eskandari et al. (PMID 42160101, Effect of HIF-1\u03b1 and LDHA Blockade on Gene Expression of Tumor Immune Evasion in Myeloid Leukemia Cell Lines) treated HL-60 and K-562 leukemia cells with silibinin or sodium oxamate for 48 hours. Silibinin reduced CD155 mRNA in HL-60 but not K-562; sodium oxamate did not significantly change CD155 expression. The authors call these pharmacologically induced associations, not direct evidence of HIF-1\u03b1 or LDHA pathway blockade. They do not establish CD155 protein changes, immune-cell function, direct HIF-promoter binding or an SDH-specific dependency. Completed Phase 3 SKYSCRAPER-01 (NCT04294810) tested tiragolumab plus atezolizumab against placebo plus atezolizumab in previously untreated PD-L1-high advanced NSCLC. The final publication (PMID 42507968, J Clin Oncol 2026) reported no statistically significant progression-free or overall survival benefit under the study criteria. Combination results do not establish tiragolumab monotherapy benefit or SDH-specific efficacy.",
    upstream_event: "Hypothesis only: SDH-associated pseudohypoxia may alter CD155/PVR expression; causality and TIGIT dependency require direct SDH-specific testing.",
    downstream_effects: [
      "TIGIT is an inhibitory receptor that interacts with CD155/PVR; tiragolumab binds TIGIT and blocks this interaction (RCSB 8JEO)",
      "Leukemia-cell CD155 mRNA changes after silibinin do not establish HIF-driven CD155 expression or immune exhaustion in SDH tumors",
      "SDH-specific ligand expression, functional immune effects and benefit from TIGIT blockade remain unresolved",
    ],
    druggable: false,
    display_order: 43,
  },
  {
    name: "SDHB/C/D Loss → Elevated ROS → Thioredoxin System Dependency",
    slug: "sdhb-ros-txnrd1-antioxidant",
    description:
      "SDHB (and by extension SDHC/SDHD) loss disrupts electron flow through mitochondrial Complex II, causing normoxic superoxide and H₂O₂ elevation directly demonstrated in SDHB-knockdown cancer cells (Guzy et al., Mol Cell Biol 2008, PMID 17967865). In contrast, isolated SDHA loss causes bioenergetic deficiency without the same ROS signature. Elevated ROS activates the NRF2/KEAP1 antioxidant response, upregulating the thioredoxin system — specifically TXNRD1 (thioredoxin reductase 1) and peroxiredoxins — to maintain redox homeostasis. SDHB/C/D-deficient cells are therefore more dependent on TXNRD1 as a survival enzyme. Auranofin (Ridaura; FDA-approved for rheumatoid arthritis) irreversibly inhibits TXNRD1 by reacting with the selenocysteine (Sec498) in the enzyme's C-terminal active site, blocking regeneration of reduced thioredoxin (TXN) from its oxidised form, impairing the entire peroxiredoxin ROS-scavenging axis, and causing selective apoptosis in cancer cells with elevated intrinsic oxidative stress.",
    upstream_event:
      "SDHB/C/D loss → disrupted Complex II electron flow → normoxic superoxide/H₂O₂ elevation (Guzy et al. Mol Cell Biol 2008, PMID 17967865) → KEAP1 cysteine oxidation → NRF2 nuclear translocation → constitutive TXNRD1 upregulation via ARE elements",
    downstream_effects: [
      "SDHB/C/D-deficient cancer cells have elevated normoxic ROS that drives HIF activation in a ROS-dependent manner, distinct from the succinate-PHD inhibition pathway (PMID 17967865); SDHA loss does not produce the same ROS signature",
      "NRF2-activated, TrxR1-elevated cancer cells are selectively killed by auranofin in vitro and in patient-derived xenograft models (Raninga et al. Mol Ther 2022, PMID 36560881)",
      "Auranofin plus GLS1 inhibition (CB-839/telaglenastat, already in engine) is synergistic in NRF2-high cancer models (PMID 36560881), suggesting a potential combination strategy in SDHB/C/D-deficient PPGL and RCC",
      "Mechanistically distinct from elesclomol/cuproptosis (FASN→mtFAS→lipoylated-proteins→FDX1 pathway) and from all HIF/immune/DNA-repair mechanisms in the engine",
    ],
    druggable: true,
    display_order: 44,
  },
  {
    name: "Succinate → TET2/3 Inhibition → CIMP → DNMT Inhibitor Reversal",
    slug: "succinate-tet-cimp-dnmt",
    description:
      "SDH loss causes succinate accumulation that competitively inhibits TET2 and TET3 (2-oxoglutarate-dependent dioxygenases responsible for 5-methylcytosine oxidation and active DNA demethylation), producing a CpG island methylator phenotype (CIMP) with genome-wide promoter hypermethylation and silencing of differentiation and tumour-suppressor genes. Letouzé et al. (Cancer Cell 2013, PMID 23707781) demonstrated this directly in SDH-deficient mouse chromaffin cells and a large PPGL cohort: SDHx-mutated tumours clustered into a distinct CIMP methylation group; succinate-driven TET inhibition established a migratory phenotype that was reversed by decitabine treatment.",
    upstream_event:
      "SDH loss → succinate accumulation → competitive inhibition of TET2/TET3 (2-OG-dependent dioxygenases) → failure of 5-methylcytosine oxidation to 5-hydroxymethylcytosine → impaired active DNA demethylation → DNMT1-perpetuated CpG island methylator phenotype (CIMP) (Letouzé et al. Cancer Cell 2013, PMID 23707781)",
    downstream_effects: [
      "SDHx-mutated PPGL cluster into a distinct CIMP methylation group separate from VHL-mutated and RET/NF1-mutated tumours; SDHB-mutated tumours show the most severe epigenetic silencing, potentially explaining their higher malignant risk (PMID 23707781)",
      "Decitabine treatment reversed the SDH-deficiency-driven migratory phenotype in SDH-deficient mouse chromaffin cells — direct experimental proof that DNMT inhibition can counteract SDH-loss-driven epigenetics in a disease-relevant model (PMID 23707781)",
      "Distinct from H3K27me3/EZH2 (PRC2 complex; already in engine as epigenetic-dysregulation), H3K9me3/KDM4 (sdh-driven-hrd), and H3K27ac/CBP/p300 (cbp-p300-hat-coactivator) axes; DNMT inhibition targets the DNA methylation layer non-redundantly",
      "Re-expression of silenced differentiation and antigen-presentation genes may synergise with immune checkpoint blockade in CIMP-high SDH-deficient tumours",
    ],
    druggable: true,
    display_order: 45,
  },
  {
    name: "SDH-Loss CoQ Oxidation → Ferroptosis Sensitization",
    slug: "sdh-coq-ferroptosis-sensitization",
    description:
      "Active SDH (Complex II) reduces coenzyme Q (CoQ/ubiquinone) to ubiquinol (CoQH₂), which redistributes to mitochondrial and plasma membranes to scavenge lipid reactive oxygen species (ROS) as a radical-trapping antioxidant — a key ferroptosis-resistance mechanism directly demonstrated by Jain et al. (Cell Metab 2026, PMID 42202783). SDH-DEFICIENT tumours cannot sustain this CoQ-reduction step, leaving the mitochondrial and plasma membrane CoQ pool more oxidised (ubiquinone-dominant), impairing ubiquinol-mediated lipid peroxide scavenging. These cells become more dependent on the complementary lipid ROS detox arm: SLC7A11 (xCT) imports cystine → intracellular cysteine → reduced glutathione (GSH) → GPX4 reduces lipid hydroperoxides → ferroptosis suppression. Blocking SLC7A11 with sulfasalazine removes this compensatory defence and triggers ferroptotic cell death selectively amplified in SDH-deficient cells whose CoQ-ubiquinol lipid ROS shield is already absent.",
    upstream_event:
      "SDH loss → inactive Complex II → CoQ not reduced to ubiquinol → mitochondrial and plasma membrane ubiquinol pool depleted → impaired lipid ROS radical-trapping (Jain C et al., Cell Metab 2026, PMID 42202783; Sun LJ & DeNicola GM, Cell Metab 2026, PMID 42551410); in SDHB/C/D-deficient tumours additionally: elevated normoxic ROS (Guzy RD et al., Mol Cell Biol 2008, PMID 17967865) further compounds lipid peroxide load",
    downstream_effects: [
      "SDH-deficient cells shift lipid ROS detox burden to the SLC7A11/GSH/GPX4 axis; SLC7A11 inhibition (sulfasalazine) blocks cystine import → GSH depletion → GPX4 failure → lipid peroxide accumulation → ferroptosis",
      "SDHB/C/D-deficient tumours (PPGL, SDH-deficient RCC, SDHB-deficient GIST) predicted to show the strongest ferroptosis sensitization: double impairment of lipid ROS defence (elevated lipid peroxides from SDHB/C/D-specific ROS + impaired CoQ-ubiquinol scavenging from SDH loss)",
      "SDHA-deficient GIST also loses CoQ-ubiquinol lipid ROS scavenging (SDH inactive) but without the SDHB/C/D-specific ROS elevation; SLC7A11 dependency still predicted, though with lower baseline lipid peroxide stress",
      "Mechanistically distinct from auranofin/TXNRD1 (thioredoxin reductase arm, Mechanism 56): auranofin targets the TXN/PRDX cytoplasmic H₂O₂ arm; sulfasalazine targets SLC7A11/GSH/GPX4 lipid peroxide arm — two independent redox defence axes",
    ],
    druggable: true,
    display_order: 46,
  },
  {
    name: "WEE1 / CDK1 G2-M Checkpoint (BRCAness Synthetic Lethality)",
    slug: "sdh-brcaness-wee1-g2m-checkpoint",
    description:
      "SDH loss drives succinate accumulation, which competitively inhibits the Jumonji-domain histone demethylase KDM4A/B (2-OG-dependent). KDM4A/B are required to demethylate H3K9me3 marks at sites of DNA double-strand breaks (DSBs), enabling assembly of the TIP60-ATM activation complex and downstream recruitment of BRCA1/RAD51 for homologous recombination (HR) repair. Succinate-mediated KDM4A/B inhibition → H3K9me3 accumulation at DSBs → TIP60/ATM blocked → BRCA1/RAD51 not recruited → HR deficiency (BRCAness). This was directly established by Guo et al. (Endocr Relat Cancer 2026, PMID 41711310) in isogenic SDHB-KO vs WT cell models. The resulting BRCAness creates cells with a chronic deficit in DSB repair that are heavily dependent on the WEE1 kinase–CDK1 G2/M checkpoint to delay mitotic entry and allow any available, slower repair to proceed. WEE1 phosphorylates CDK1 at Tyr15 (inhibitory), maintaining the G2/M checkpoint gate. Abrogating WEE1 with adavosertib (AZD1775) forces premature CDK1 activation → cells with unrepaired DSBs enter mitosis → mitotic catastrophe and cell death. This G2/M abrogation is selectively lethal in HR-deficient (BRCAness) contexts because HR-proficient cells can repair DSBs rapidly in G2 before mitotic checkpoint abrogation becomes lethal.",
    upstream_event:
      "SDH loss → succinate accumulation → competitive KDM4A/B inhibition → H3K9me3 at DSBs → TIP60/ATM/BRCA1/RAD51 recruitment blocked → HR deficiency (BRCAness) [Guo et al., Endocr Relat Cancer 2026, PMID 41711310] → chronic unrepaired DSBs → WEE1-CDK1 G2/M checkpoint dependency for cell viability",
    downstream_effects: [
      "WEE1 inhibition (adavosertib/AZD1775) → premature CDK1 Tyr15 dephosphorylation → unscheduled CDK1 activation → mitotic entry with unrepaired DSBs → mitotic catastrophe and apoptosis; selectively lethal in BRCAness/HR-deficient cells",
      "BRCAness in SDH-deficient tumours is mechanistically distinct from BRCA1/2 mutation-driven HRD: caused by H3K9me3 accumulation at DSB sites (epigenetic block) rather than protein truncation. However, downstream HR deficiency is functionally equivalent — predicts sensitivity to all HR-deficiency-exploiting strategies, including WEE1 inhibition",
      "Adavosertib + PARP inhibitor synergy predicted: WEE1i abrogates G2/M checkpoint (removes the repair window); PARPi blocks SSB-to-DSB repair (increases DSB load) — combined DSB load in a BRCAness background exceeds the mitotic catastrophe threshold at lower individual drug doses (Krajewska M et al., Oncogene 2013, PMID 22797065)",
      "Mechanistically distinct from CHK1/prexasertib (already in engine, sdh-chk1-brcas-replication-checkpoint): CHK1 inhibition abrogates S-phase and intra-S checkpoints (replication stress response); WEE1 inhibition abrogates the G2/M checkpoint specifically (pre-mitotic entry gate). Different cell-cycle phase, different mechanistic target, non-redundant therapeutic action",
    ],
    druggable: true,
    display_order: 47,
  },
  {
    name: "HIF-1α → Furin → TGF-β1 Immune Exclusion (TGFBR1/SMAD2-3 Axis)",
    slug: "hif-furin-tgfbeta-immunosuppression",
    description:
      "SDH loss → constitutive HIF-1α stabilization (pseudohypoxia) → HIF-1α transcriptionally drives furin proprotein convertase expression via a canonical hypoxia-response element (HRE) in the furin promoter → furin proteolytically cleaves latent pro-TGF-β1 into active TGF-β1 in the secretory pathway and at the cell surface → active TGF-β1 binds TGFBR2 → recruits and transphosphorylates TGFBR1 (ALK5) → TGFBR1 phosphorylates SMAD2/3 → SMAD2/3-SMAD4 complex translocates to nucleus → transcription of immune-exclusion and stromal-remodelling genes. Downstream consequences: CD8+ T-cell exclusion from the tumour core, Treg expansion, cancer-associated fibroblast (CAF) activation, TGF-β-driven EMT, and tumour immune privilege. Galunisertib (LY2157299), a selective TGFBR1 (ALK5) kinase inhibitor, blocks SMAD2/3 phosphorylation and interrupts the entire downstream programme.",
    upstream_event:
      "SDH loss → succinate → PHD inhibition → constitutive HIF-1α stabilization → HIF-1α binds HRE in furin promoter → furin overexpression → furin cleaves pro-TGF-β1 → active TGF-β1 → TGFBR2/TGFBR1 (ALK5) → SMAD2/3 phosphorylation → nuclear SMAD2/3-SMAD4 → immune-exclusion gene programme [McMahon et al., J Biol Chem 2005, PMID 15611046: direct demonstration of HIF-1α → furin via HRE and furin → active TGF-β1 in cancer cells under hypoxia]",
    downstream_effects: [
      "Active TGF-β1 → SMAD2/3 → transcription of CCL2, CCL5 in immunosuppressive configuration → CD8+ T-cell exclusion from tumour centre",
      "SMAD3 → FOXP3 promoter activation → Treg expansion → IL-10/TGF-β positive feedback loop maintaining immune privilege",
      "TGF-β1/SMAD → CAF activation → extracellular matrix remodelling → physical barrier to T-cell infiltration (stromal exclusion)",
      "SMAD2/3 → ZEB1/2, SNAI1 → epithelial-mesenchymal transition (EMT) markers, invasion, and metastatic potential",
      "Galunisertib (LY2157299; TGFBR1/ALK5 kinase inhibitor) blocks TGFBR1 kinase → prevents SMAD2/3 phosphorylation → abrogates entire downstream immune-exclusion programme",
    ],
    druggable: true,
    display_order: 48,
  },
  {
    name: "APE1/Ref-1 Redox Co-activation of HIF-1α (APEX1 Cys65 → HIF-1α Cys800 Reduction)",
    slug: "apex1-ref1-hif-redox-activation",
    description:
      "SDH loss → constitutive HIF-1α stabilisation (pseudohypoxia) → elevated nuclear HIF-1α requires Cys800 in the C-terminal transactivation domain (C-TAD) to be in the reduced thiol state for interaction with the co-activators CBP/p300; APE1/Ref-1 (APEX1) mediates this reduction via its redox function (Cys65), enabling HIF-1α-driven transcription. In SDH-deficient tumours, constitutive HIF-1α stabilisation creates a chronic dependency on APE1/Ref-1 redox activity to maintain HIF-1α transcriptional output. APX3330 (E3330) selectively inhibits APE1/Ref-1 redox function without affecting its DNA repair (BER) activity.",
    upstream_event:
      "SDH loss → succinate → PHD inhibition → constitutive HIF-1α stabilisation → HIF-1α C-TAD Cys800 requires reduction by APE1/Ref-1 (APEX1 Cys65 thioredoxin-like mechanism) → reduced HIF-1α Cys800 → interaction with CBP/p300 → HIF-1α target gene transcription [Gangwar P et al. Biochem Biophys Res Commun 2026, PMID 42476069 (review): APE1/Ref-1 activates HIF-1α by mediating thiol reduction of Cys800]",
    downstream_effects: [
      "HIF-1α Cys800 reduction by APE1/Ref-1 → HIF-1α C-TAD/CBP-p300 interaction → transcription of VEGF, GLUT1, EPO, PDK1, and full HIF-1α target gene programme",
      "APX3330 (APE1/Ref-1 redox inhibitor) blocks Cys65-mediated reduction of HIF-1α Cys800 → C-TAD/CBP-p300 interaction lost → HIF-1α transcriptional output suppressed despite continued HIF-1α protein stabilisation",
      "APE1/Ref-1 redox function also activates AP-1 (FOS/JUN), NF-κB, STAT3, CREB, PAX-8 by reducing their cysteine residues → APX3330 broadly attenuates nuclear redox-regulated transcription",
      "SDH-deficient cells with constitutive HIF-1α show chronic dependence on APE1/Ref-1 redox co-activation → elevated APEX1 expression/activity creates a context-specific vulnerability to APX3330",
      "Synergy with elevated ROS in SDHB/C/D-deficient tumours (Guzy RD et al. Mol Cell Biol 2008, PMID 17967865): redox-stressed cells have elevated thioredoxin pathway demand → APX3330 blockade of APE1/Ref-1 hits a more critically loaded redox node",
    ],
    druggable: true,
    display_order: 49,
  },
  {
    name: "PPGL IL-6 → JAK1/JAK2 → STAT3 → HIF-1α Transcriptional Amplification",
    slug: "ppgl-il6-jak-stat3-hif-amplification",
    description:
      "Paraganglioma/pheochromocytoma (PPGL) tumour cells directly secrete IL-6, confirmed histopathologically in multiple case series. SDH-deficient PPGL, via constitutive pseudohypoxia, sustains this IL-6 production through HIF-1α- and NF-κB-driven transcription. IL-6 binds the IL-6R/gp130 receptor complex → activates JAK1/JAK2 → STAT3 phosphorylation (Tyr705) → STAT3 dimerisation and nuclear translocation → transcription of HIF-1α mRNA (Xu et al. Oncogene 2005, PMID 16007214: STAT3 is required for HIF-1α expression). This creates a feedforward amplification loop operating in addition to the post-translational HIF-1α stabilisation from PHD inhibition: SDH loss → pseudohypoxia → HIF-1α → IL-6 → JAK/STAT3 → more HIF-1α mRNA. Ruxolitinib (FDA-approved JAK1/2 inhibitor) breaks the loop by blocking STAT3 activation, reducing HIF-1α at the transcriptional level.",
    upstream_event:
      "SDH loss → pseudohypoxia → constitutive HIF-1α → PPGL tumour-cell IL-6 secretion (Rusconi et al. BMJ Case Rep 2026, PMID 41991230; Minetto et al. J Endocrinol Invest 2003, PMID 12906374) → IL-6R/gp130 → JAK1/JAK2 → STAT3 Tyr705 phosphorylation → STAT3 → HIF-1α mRNA upregulation (Xu et al. Oncogene 2005, PMID 16007214)",
    downstream_effects: [
      "STAT3 → HIF-1α mRNA upregulation → amplified HIF-1α transcriptional output beyond post-translational PHD inhibition alone",
      "STAT3 → VEGF transcription → reinforces HIF-1α-driven angiogenesis",
      "STAT3 → Mcl-1, Bcl-2, Survivin → anti-apoptotic programme promoting tumour cell survival",
      "STAT3 → Cyclin D1, c-Myc → proliferative gene programme",
      "STAT3 → IDO1, PD-L1 → immune evasion reinforcing the immunosuppressive tumour microenvironment",
      "Ruxolitinib (JAK1/JAK2 inhibitor; FDA-approved for MF/PV/GVHD) blocks JAK1/JAK2 → prevents STAT3 Tyr705 phosphorylation → eliminates STAT3-driven HIF-1α amplification",
    ],
    druggable: true,
    display_order: 50,
  },
  {
    name: "HIF-1α → GLUT1/SLC2A1 Glucose Transport Dependency",
    slug: "hif-glut1-glucose-transport",
    description:
      "SDH loss → constitutive HIF-1α stabilisation (pseudohypoxia) → HIF-1α transcriptionally drives SLC2A1/GLUT1 expression via canonical hypoxia-response elements (HREs) in the SLC2A1 promoter. In SDH-deficient tumours with a truncated TCA cycle, GLUT1-mediated glucose import is the primary carbon source feeding anaerobic glycolysis (Warburg metabolism). GLUT1 is constitutively over-expressed in SDH-deficient GIST and PPGL — used as an IHC marker of pseudohypoxia — creating a glucose transport dependency that is absent in SDH-proficient tumours. Blocking GLUT1 with KL-11743 starves SDH-deficient cells of glucose without a functional oxidative phosphorylation fallback.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD1/2/3 inhibition → HIF-1α stabilisation → HIF-1α binds HRE in SLC2A1 promoter → GLUT1 over-expression (Ebert BL, Firth JD & Ratcliffe PJ, J Biol Chem 1995, PMID 7493931: the hypoxia response of the Glut-1 enhancer is mediated by a functionally critical HIF-1 binding site)",
    downstream_effects: [
      "Constitutive GLUT1 surface expression drives high-rate glucose uptake in SDH-deficient pseudohypoxic cells",
      "Glucose → glycolysis → pyruvate → lactate (Warburg metabolism); cannot fall back to OXPHOS because SDH/complex II is absent",
      "GLUT1 inhibition (KL-11743) selectively starves SDH-deficient cells that lack the OXPHOS rescue route available in normal cells",
      "GLUT1 over-expression confirmed by IHC in SDH-deficient GIST and PPGL as a clinical pseudohypoxia marker",
      "Mechanistically distinct from CAIX/SLC-0111 (pH regulation downstream) and MCT1/AZD3965 (lactate export downstream): GLUT1 is the upstream glucose import gate",
    ],
    druggable: true,
    display_order: 51,
  },
  {
    name: "HIF-Driven CXCL8/IL-8 → CXCR2 → Pro-Tumor Neutrophil Immunosuppression",
    slug: "hif-cxcl8-cxcr2-neutrophil-immunosuppression",
    description:
      "SDH loss → constitutive HIF-1α pseudohypoxia → NF-κB co-activation → CXCL8/IL-8 upregulation → CXCR1/CXCR2 on tumor-associated neutrophils → N2 pro-tumor polarization → immunosuppressive tumor microenvironment with reduced CD8+ T-cell infiltration. CXCR2 blockade reverses neutrophil-mediated immunosuppression and augments checkpoint inhibitor efficacy.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD inhibition → constitutive HIF-1α pseudohypoxia → NF-κB co-activation → CXCL8 (IL-8) transcription (Bobrovnikova-Marjon et al., Cancer Res 2004, PMID 15256456: hypoxia noted as the primary environmental driver of IL-8 expression in solid tumors; NF-κB/AP-1 drive IL-8 transcription under metabolic stress)",
    downstream_effects: [
      "CXCL8 secretion → CXCR2 on bone-marrow-derived neutrophils → chemotaxis into tumour microenvironment",
      "CXCR2+ tumor-associated neutrophils polarise to N2 pro-tumour phenotype → suppress cytotoxic T-cell function and promote tumour growth",
      "CXCL8 → CXCR2 on cancer cells → ERK1/2 / PI3K / AKT activation → enhanced proliferation and survival in some tumour types",
      "CXCL8 → CXCR2 → pro-angiogenic factor release (MMP-9, VEGF) from neutrophils → tumour angiogenesis",
      "AZD5069 (selective CXCR2 antagonist) blocks CXCL8-induced CXCR2 signalling → reduces CXCR2+ neutrophil recruitment → remodels immunosuppressive TME → augments anti-PD-L1 efficacy (Kuo et al., Cancer Immunol Immunother 2026, PMID 42479087)",
    ],
    druggable: true,
    display_order: 52,
  },
  {
    name: "SDH-Deficient PPGL Fatty Acid Oxidation (FAO) Dependency → CPT1 Inhibition",
    slug: "sdh-fao-cpt1-dependency",
    description:
      "SDH loss truncates the TCA cycle at succinate → fumarate and impairs Complex II-dependent OXPHOS, creating severe bioenergetic stress in PPGL chromaffin cells. Zhou et al. (J Biol Chem 2026, PMID 42982179) demonstrated — using stable isotope tracing and pharmacologic FAO inhibition in isogenic cell models — that SDH-loss immortalized mouse chromaffin cells (imCCs, the PPGL-relevant cell type) specifically upregulate fatty acid β-oxidation (FAO) activity to compensate for this energy deficiency. This FAO upregulation is cell-type specific: SDH-loss immortalized mouse embryonic fibroblasts (iMEFs) do not show the same FAO increase, establishing chromaffin-cell lineage specificity. CPT1A (carnitine palmitoyltransferase 1A), the outer mitochondrial membrane enzyme catalyzing the rate-limiting step of long-chain fatty acid import into the mitochondrial matrix, becomes a dependency in this chromaffin-cell-specific metabolic adaptation.",
    upstream_event:
      "SDH loss → TCA cycle truncation at succinate → fumarate → Complex II-dependent OXPHOS failure → energy deficiency → cell-type-specific FAO upregulation in chromaffin-lineage cells (Zhou SX et al., J Biol Chem 2026, PMID 42982179; directly demonstrated by stable isotope tracing and pharmacologic FAO inhibition in SDH-loss imCCs vs iMEFs) → elevated mitochondrial fatty acid import via CPT1A/CPT1B/CPT2 → FAO flux increases to compensate for absent succinate oxidation",
    downstream_effects: [
      "FAO activity specifically increased in SDH-loss chromaffin cells (imCCs) but not in SDH-loss fibroblasts (iMEFs) — directly established by stable isotope tracing and pharmacologic FAO inhibition in isogenic models (PMID 42982179)",
      "SDH-loss imCCs show significant upregulation of mitochondrial proteins including TCA cycle and FAO enzymes (proteomics), confirming the metabolic rewiring at the protein level (PMID 42982179)",
      "CPT1A (rate-limiting outer mitochondrial membrane enzyme for long-chain FA carnitine conjugation and mitochondrial import) activity required to sustain the upregulated FAO flux → CPT1 inhibition blocks the compensatory energy pathway in SDH-deficient chromaffin cells",
      "Perhexiline (CPT1A/CPT1B/CPT2 inhibitor; anti-anginal; approved in Australia/NZ) blocks long-chain fatty acid carnitine conjugation → impairs mitochondrial FA import → suppresses FAO → bioenergetic crisis in SDH-deficient chromaffin cells unable to rescue via OXPHOS (SDH/Complex II non-functional)",
      "Cell-type specificity restricts therapeutic relevance to PPGL (chromaffin-origin); GIST (ICC origin) and RCC (tubular epithelial origin) may not share this chromaffin-specific FAO upregulation",
      "Mechanistically distinct from glutamine dependency (telaglenastat/GLS1), glucose import dependency (KL-11743/GLUT1), lactate export (AZD3965/MCT1), and redox vulnerability (auranofin/TXNRD1); targets a third, cell-type-specific energy-generating pathway",
    ],
    druggable: true,
    display_order: 53,
  },
  {
    name: "HIF-Driven CSF1 → CSF1R → Tumor-Associated Macrophage Survival and M2 Polarization",
    slug: "hif-csf1-csf1r-m2-tam-immunosuppression",
    description:
      "SDH loss → constitutive pseudohypoxia → HIF-1α/2α stabilization → HIF transcriptional activation of CSF1 (M-CSF) → CSF1 binding to CSF1R on tumor-associated macrophages (TAMs) → TAM survival, proliferation, and M2-phenotype polarization → immunosuppressive tumor microenvironment. CSF1 is a bona fide HIF transcriptional target: HIF activity is required for CSF1 gene transcription in cancer cells (Chaturvedi et al., PNAS 2014, PMID 24799675). The αKG/HIF1α → CSF1 → TAM/MDSC infiltration axis is additionally supported in hepatocellular carcinoma (He et al., Hepatology 2021, PMID 34288020). M2-polarized TAMs suppress CD8+ cytotoxic T-cell function, secrete pro-angiogenic VEGF and MMP-9, and promote invasion.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD competitive inhibition → constitutive HIF-1α/2α stabilization (pseudohypoxia) → HIF heterodimer binds HREs in CSF1 promoter → constitutive CSF1/M-CSF transcription and secretion → CSF1 binds CSF1R (CD115) on TAMs → CSF1R kinase activation (PI3K/AKT, RAS/MAPK, JAK/STAT5) → TAM survival, proliferation, and M2 polarization (IL-10 high, IL-12 low, TGF-β secretion, arginase-1 expression)",
    downstream_effects: [
      "CSF1 established as HIF transcriptional target: HIF activity required for CSF1 gene transcription in breast cancer cells promoting macrophage recruitment (Chaturvedi et al., PNAS 2014, PMID 24799675)",
      "αKG/HIF1α → CSF1 → TAM/MDSC infiltration corroborated in HCC: SLC7A11-mediated αKG depletion → HIF1α → CSF1 upregulation → CSF1R-dependent TAM accumulation (He et al., Hepatology 2021, PMID 34288020)",
      "M2-polarized TAMs secrete IL-10, TGF-β, arginase-1 → suppress CD8+ cytotoxic T-cell function → immune-excluded, cold TME",
      "TAMs secrete VEGF, MMP-9 → promote tumor angiogenesis and extracellular matrix remodeling → invasion support",
      "Pexidartinib (PLX3397; CSF1R + KIT + FLT3 inhibitor; FDA-approved for TGCT) blocks CSF1R signaling → TAM depletion and M2→M1 repolarization",
      "Mechanistically distinct from CXCR2/neutrophil axis (Mechanism 66) and CD47/phagocytosis evasion (Mechanism 55): targets macrophage survival/M2 polarization, not neutrophil recruitment or phagocytosis checkpoint",
      "Preclinical GIST context: PLX3397 showed superior activity in KIT-mutant GIST murine models versus imatinib via KIT (not CSF1R); in SDH-GIST (KIT/PDGFRA-wildtype), only the CSF1R/TAM arm applies (Kim et al., Clin Cancer Res 2014, PMID 24583793)",
    ],
    druggable: true,
    display_order: 54,
  },
  {
    name: "HIF-1α → LDHA → Warburg Glycolytic NAD⁺ Regeneration",
    slug: "hif-ldha-warburg-glycolysis-nad",
    description:
      "SDH loss → constitutive HIF-1α pseudohypoxia → HIF-1α transcriptional activation of LDHA via hypoxia response elements (HREs) → constitutively elevated LDHA → pyruvate + NADH → lactate + NAD⁺. NAD⁺ regeneration by LDHA sustains glycolytic flux that compensates for OXPHOS failure caused by SDH/Complex II dysfunction. LDHA inhibition collapses NAD⁺, stalls glycolysis at GAPDH, and depletes ATP in SDH-deficient cells that cannot rescue energy homeostasis via OXPHOS. Semenza GL et al. (J Biol Chem 1996, PMID 8955077) established that HIF-1 binds HREs in the LDHA promoter and transcriptionally activates LDHA under hypoxia/pseudohypoxia.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD inhibition → constitutive HIF-1α stabilization → HIF-1α binds HREs in LDHA promoter → LDHA transcriptional upregulation (PMID 8955077) → elevated LDHA enzyme levels → constitutive pyruvate-to-lactate flux with NAD⁺ regeneration",
    downstream_effects: [
      "Constitutively elevated LDHA enzyme levels via HIF-1α → HRE-driven transcription (Semenza GL et al., J Biol Chem 1996, PMID 8955077: HIF-1 binds HREs in aldolase A, enolase 1, and LDHA promoters)",
      "LDHA catalyzes pyruvate + NADH → lactate + NAD⁺, regenerating NAD⁺ for continued GAPDH activity and uninterrupted glycolytic flux",
      "SDH/Complex II dysfunction removes the OXPHOS rescue: LDHA-dependent glycolysis becomes the primary ATP source",
      "LDH-A suppression specifically compromises hypoxic proliferation, links the glycolytic program to mitochondrial physiology, and suppresses tumor maintenance (Fantin VR et al., Cancer Cell 2006, PMID 16766262)",
      "FX11 LDHA inhibition → NAD⁺ depletion → glycolytic arrest → ATP reduction → oxidative stress → inhibition of lymphoma and pancreatic cancer xenograft progression (Le A, Cooper CR, Dang CV et al., PNAS 2010, PMID 20133848)",
      "Mechanistically distinct from GLUT1 inhibition (KL-11743; glucose import step) and MCT1 inhibition (AZD3965; lactate/H⁺ export step): LDHA is the NAD⁺ regeneration step between glycolysis and lactate export",
    ],
    druggable: true,
    display_order: 55,
  },
  {
    name: "HIF-1α → CCL2 → CCR2 Monocyte Recruitment → TAM",
    slug: "hif-ccl2-ccr2-tam-monocyte",
    description:
      "SDH loss → constitutive HIF-1α/NF-κB pseudohypoxia → CCL2 (MCP-1) upregulation in tumor cells → CCL2 chemoattracts CCR2+ inflammatory monocytes from bone marrow → monocytes differentiate into M2-immunosuppressive TAMs → immunosuppressive TME. Blocking CCR2 interrupts monocyte-to-TAM recruitment upstream of the CSF1R-dependent TAM survival program (Mechanism 68: pexidartinib). Cycling hypoxia via HIF-1 and NF-κB drives CCL2/MCP-1 and other chemokines that recruit monocytes and promote TAM differentiation (Korbecki et al., IJMS 2021, PMID 34639040). BMS-813160 is a dual CCR2/CCR5 antagonist: CCR5 blockade adds orthogonal benefit by reducing Treg trafficking and M2 macrophage chemotaxis.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD inhibition → constitutive HIF-1α/2α stabilization → HIF-1 and NF-κB co-activate CCL2 transcription → CCL2 (MCP-1) secreted into TME → CCR2+ inflammatory monocyte chemoattraction → monocyte extravasation and TME homing → differentiation into M2-immunosuppressive TAMs",
    downstream_effects: [
      "Hypoxia/HIF upregulates CCL2 (MCP-1) and CCR2 expression across tumor types (Korbecki et al., IJMS 2020, PMID 32781743: comprehensive review of HIF-driven CC chemokine and CC chemokine receptor expression changes in tumors)",
      "Cycling hypoxia → HIF-1 and NF-κB co-activation → CCL2/MCP-1 and chemokines (CXCL1/GRO-α, CXCL8/IL-8) → monocyte and neutrophil recruitment → TAM/TAN differentiation (Korbecki et al., IJMS 2021, PMID 34639040)",
      "CCR2+ inflammatory monocytes recruited toward CCL2 at tumor/metastatic sites; APBA3-dependent HIF-1 activity in monocytes drives CCR2-mediated chemotaxis and metastatic niche formation (Hara T et al., PNAS 2017, PMID 28507122)",
      "M2-TAMs secrete IL-10, TGF-β, arginase-1 → suppress CD8+ cytotoxic T-cell function; express PD-L1/PD-L2 → T-cell exhaustion; produce VEGF, MMP-9 → angiogenesis and ECM remodeling",
      "CCR5 blockade (dual CCR2/CCR5 antagonist BMS-813160): reduces Treg trafficking into the TME (CCR5 expressed on Tregs) and inhibits M2-polarized macrophage chemotaxis → orthogonal immunosuppression relief beyond CCR2 alone",
      "Non-redundant with Mechanism 68 (CSF1R/pexidartinib): CSF1R targets EXISTING TAM survival/M2 polarization; CCR2 blocks MONOCYTE-TO-TAM RECRUITMENT before TAMs establish in the TME",
    ],
    druggable: true,
    display_order: 56,
  },
  {
    name: "HIF-1α · NICD Notch Co-activation",
    slug: "hif-nicd-notch-coactivation",
    description:
      "Under SDH-deficient pseudohypoxia, stabilised HIF-1α physically associates with the Notch intracellular domain (NICD) at Notch-responsive promoters, constitutively driving Hey2, Hes1 and other Notch target genes. Blocking γ-secretase-mediated NICD release with nirogacestat prevents NICD generation and disrupts the HIF-1α·NICD transcriptional complex.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD inhibition → constitutive HIF-1α stabilization → HIF-1α recruits NICD to Notch-responsive promoters (Hey2, Hes1, Nrarp)",
    downstream_effects: [
      "Constitutive Hey2/Hes1 expression maintaining undifferentiated state",
      "Notch target gene co-activation by HIF-1α·NICD complex",
      "Hypoxia-dependent enhancement of Notch signalling",
      "Block of differentiation and apoptosis in neural-lineage SDH-deficient cells",
      "γ-secretase inhibition prevents NICD cleavage → no NICD → disrupts HIF-1α co-activation",
    ],
    druggable: true,
    display_order: 57,
  },
  {
    name: "EZH1+EZH2 Dual PRC2 Dependency",
    slug: "ezh1-ezh2-dual-prc2-dependency",
    description:
      "SDH loss → succinate accumulation → KDM6A/B (UTX/JMJD3) demethylase inhibition → H3K27me3 elevation → constitutive PRC2 dependency. EZH2-only inhibition is partially circumvented by EZH1-PRC2, which maintains residual H3K27me3 at target loci. Blocking both EZH1 and EZH2 simultaneously prevents this compensatory escape.",
    upstream_event:
      "SDH loss → succinate accumulation → competitive inhibition of KDM6A (UTX) and KDM6B (JMJD3) demethylases → H3K27me3 elevation → PRC2 (EZH1-PRC2 and EZH2-PRC2) dependency",
    downstream_effects: [
      "H3K27me3-mediated silencing of tumor suppressor genes",
      "EZH2-PRC2 as primary methyltransferase; EZH1-PRC2 as compensatory H3K27 methyltransferase (Shen et al., Mol Cell 2008, PMID 19026780)",
      "EZH1-mediated H3K27me3 maintenance bypasses EZH2-only inhibition (tazemetostat resistance mechanism)",
      "Dual EZH1+EZH2 blockade prevents compensatory H3K27me3 restoration",
      "Valemetostat (DS-3201b) is a potent oral dual EZH1/EZH2 inhibitor with Phase 2 clinical data in PTCL (44% ORR; VALENTINE-PTCL01, PMID 39486433)",
    ],
    druggable: true,
    display_order: 58,
  },
  {
    name: "GLP-1R → PKA → HIF-1α Destabilization",
    slug: "glp1r-pka-hif-destabilization",
    description:
      "GLP-1 receptor (GLP1R) is a Gs-coupled GPCR that elevates cAMP and activates PKA upon agonist binding. In SDH-deficient/cluster 1 pseudohypoxic PPGLs, constitutive HIF-1α stabilisation (driven by succinate → PHD inhibition) maintains the pseudohypoxia program. GLP-1R agonism activates PKA, which can phosphorylate HIF-1α and promote its destabilisation, thereby countering the constitutive pseudohypoxic state. Wang et al. (Endocr Relat Cancer 2026, PMID 42847129; PROSPHEO trial NCT03344016) demonstrated significant antitumour effects of semaglutide specifically in cluster 1 PPGLs (pseudohypoxia-driven, includes SDHx), with no effect in cluster 2/3 (kinase-driven), consistent with HIF-dependency of the response.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD inhibition → constitutive HIF-1α pseudohypoxia; GLP-1R agonism → Gs → cAMP → PKA activation → proposed HIF-1α phosphorylation → HIF-1α destabilisation",
    downstream_effects: [
      "GLP-1R Gs-coupling → adenylyl cyclase activation → intracellular cAMP elevation → PKA activation",
      "PKA-mediated phosphorylation of HIF-1α (proposed mechanism consistent with published cAMP/PKA-HIF biology; not yet validated in SDH-null isogenic cell pairs)",
      "Cluster 1-specific antitumour effect of semaglutide in PPGL patient-derived primary cultures (n=8 cluster 1 tumours; Wang et al. 2026, PMID 42847129)",
      "Clinical correlate: larger median tumour sizes in insulin-treated vs. metformin/GLP-1RA-treated patients in the PROSPHEO prospective trial (n=67)",
      "Mechanistically distinct from belzutifan (direct HIF-2α/ARNT dimerisation inhibitor), ganetespib (HSP90/HIF stability), and other HIF-targeting agents in the engine — acts via GPCR/cAMP/PKA rather than direct HIF protein binding",
    ],
    druggable: true,
    display_order: 59,
  },
  {
    name: "BRCAness → PARG Dependency → PAR Trap",
    slug: "brcaness-parg-par-trap",
    description:
      "SDH loss → succinate → KDM4A/B inhibition → H3K9me3 at DSBs → impaired HR (BRCAness). HR-impaired cells rely on PARP1-generated PAR chains for fork stabilisation. PARG inhibition prevents PAR removal → persistent PAR accumulation → replication fork collapse selectively in HR-deficient cells — a mechanism mechanistically distinct from PARP inhibitors.",
    upstream_event:
      "SDH loss → succinate accumulation → competitive inhibition of KDM4A/B (H3K9me3 demethylases) → H3K9me3 at DSBs → impaired HR (BRCAness anchor: Guo Q et al. 2026, PMID 41711310)",
    downstream_effects: [
      "BRCAness creates dependency on PARP1-generated PAR for replication fork stabilisation at stalled forks",
      "PARG inhibition prevents PAR removal → persistent PAR accumulation → trapping of PAR-binding repair proteins",
      "Replication fork collapse → irreparable DSBs → cell death selectively in HR-deficient context",
      "Mechanistically DISTINCT from PARP inhibitors: PARPi blocks PAR synthesis; PARGi blocks PAR removal — non-overlapping resistance profiles (PMID 29894693)",
      "Preclinical proof-of-concept: selective PARG inhibitor causes replication fork stalling and cancer cell death (PMID 31827085); synthetic lethality with ATM deficiency (PMID 42092965)",
    ],
    druggable: true,
    display_order: 60,
  },
  {
    name: "HDAC6-HSP90 Acetylation → VHL-independent HIF-1α Destabilization",
    slug: "hdac6-hsp90-vhl-independent-hif",
    description:
      "SDH loss → succinate → PHD/VHL pathway blocked → HIF-1α stability becomes HSP90-dependent via VHL-independent chaperone pathway. HDAC6 is the deacetylase that maintains HSP90 in its active conformation. HDAC6 inhibition → HSP90 hyperacetylation → impaired chaperoning → HIF-1α degradation — specifically targeting the VHL-independent stability mechanism that dominates in SDH-deficient cells.",
    upstream_event:
      "SDH loss → succinate accumulation → competitive PHD inhibition → VHL-independent HIF-1α stability becomes the dominant pathway; HSP90 chaperones HIF-1α even in VHL-null cells (PMID 12052835)",
    downstream_effects: [
      "HDAC6 inhibition → HSP90 hyperacetylation → impaired chaperoning → polyubiquitylation and proteasomal degradation of HSP90 client proteins (PMID 15937340); the acetylated residue is HSP90 Lys294, whose acetylation impairs ATP binding (Scroggins BT et al., Mol Cell 2007, PMID 17218278)",
      "HIF-1α is an HSP90 client; HSP90 inhibition degrades HIF-1α in a VHL-INDEPENDENT manner — directly tested in VHL-null RCC cells (PMID 12052835)",
      "In SDH-deficient cells, PHD/VHL pathway is blocked by succinate; HSP90-mediated VHL-independent stability is therefore the DOMINANT HIF-1α maintenance mechanism",
      "Selective amplification of effect in SDH-deficient vs. SDH-intact cells: PHD/VHL competent cells can re-stabilise HIF-1α even with HSP90 disruption; PHD/VHL-blocked cells cannot",
      "HDAC6 inhibition is associated with reduced HIF-1α gene expression in computational analysis, and ACY1215 reduced cardiac ischemia-reperfusion injury in rats possibly via HIF-1α modulation (PMID 32178737), consistent with an HDAC6 → HIF-1α regulatory axis",
    ],
    druggable: true,
    display_order: 61,
  },
  {
    name: "HIF-1α → HK2 Upregulation → Glycolytic Commitment Step",
    slug: "hk2-glycolytic-commitment",
    description:
      "SDH loss → constitutive HIF-1α pseudohypoxia → HIF-1α directly binds overlapping HRE/E-box elements in the hexokinase 2 (HK2) promoter, driving its transcriptional upregulation in cancer cells (Mathupala SP et al., J Biol Chem 2001, PMID 11557773). HK2 catalyzes the first irreversible committed step of glycolysis: glucose + ATP → glucose-6-phosphate + ADP. With OXPHOS irreparably lost through SDH complex II failure, SDH-deficient tumors are obligate Warburg glycolysers; HK2 activity is rate-limiting for ATP production, making these cells specifically dependent on HK2 for survival.",
    upstream_event:
      "SDH loss → succinate accumulation → PHD competitive inhibition → constitutive HIF-1α pseudohypoxia → HIF-1α binds HRE/E-box hybrid element in the distal HK2 promoter (PMID 11557773, Mathupala SP et al., J Biol Chem 2001) → ~3–7-fold HK2 transcriptional activation under hypoxia/glucose conditions",
    downstream_effects: [
      "HK2 overexpression commits glucose to glycolysis by producing glucose-6-phosphate, an allosteric inhibitor of glucokinase and a substrate committed to glycolytic flux — the irreversible gating step between GLUT1-mediated glucose import (hif-glut1-glucose-transport) and downstream glycolysis",
      "SDH-deficient tumors are obligate glycolysers: OXPHOS failure forces total ATP dependence on glycolytic flux, making HK2 a rate-limiting survival enzyme (distinct from SDH-intact cells that can sustain ATP via mitochondrial respiration)",
      "2-Deoxyglucose (2-DG) is phosphorylated by HK2 to 2-DG-6-phosphate, which cannot be metabolized by phosphoglucose isomerase; accumulating 2-DG-6-phosphate product-inhibits HK2, blocking glycolytic flux and depleting ATP selectively in OXPHOS-impaired SDH-deficient tumors",
      "Completes the glycolytic triad: GLUT1 (glucose import, Mechanism 65) → HK2 (glycolytic commitment, Mechanism 76) → LDHA (NAD⁺ regeneration, Mechanism 69) — blocking any node interrupts the entire Warburg programme",
      "HK2 is associated with the outer mitochondrial membrane (OMM) via VDAC1 interaction; this mitochondrial HK2 isoform preferentially uses mitochondrial ATP as substrate and is specifically upregulated in cancer (Mathupala SP et al., J Biol Chem 2001, PMID 11557773)",
    ],
    druggable: true,
    display_order: 62,
  },
  {
    name: "Succinate → T-Cell Exhaustion / TIM-3 Checkpoint",
    slug: "succinate-tim3-exhaustion",
    description:
      "SDH loss constitutively accumulates succinate, which directly suppresses T-cell cytolytic function (Gudgeon et al. Cell Rep 2022, PMID 35977513) and promotes T-cell exhaustion in the SDH-deficient tumor microenvironment (Pfefer T et al., Immunol Lett 2026 review, PMID 41724335). Persistent T-cell exhaustion drives progressive co-expression of multiple co-inhibitory checkpoint receptors — TIM-3 (T-cell Immunoglobulin and Mucin domain-containing protein 3; HAVCR2), LAG-3, and PD-1 — on tumor-infiltrating T cells. TIM-3+PD-1+ and TIM-3+LAG-3+ co-expression defines the most terminally exhausted, most deeply functionally impaired TIL subset. TIM-3 is mechanistically distinct from LAG-3 (Mechanism 52): different gene (HAVCR2 vs. LAG3), different ligands (galectin-9/CEACAM1/HMGB1/phosphatidylserine vs. MHC-II), different signaling (TIM-3 recruits BAT3/HLA-B-associated transcript 3; has distinct Bat3-dependent intracellular signaling), and broader cellular expression including NK cells, macrophages, and dendritic cells — not exclusively T cells. A second SDH-specific arm amplifies TIM-3 ligation directly: Selnø ATH et al. (Aging 2020, PMID 33295886) established in breast cancer, colorectal cancer, and AML cells that HIF-1 and AP-1 jointly drive TGF-β1 expression → autocrine TGF-β1 → Smad3 activation → galectin-9 (LGALS9; a key TIM-3 ligand) upregulation, specifically in malignant but not in non-transformed cells. In SDH-deficient tumors with constitutive HIF-1α pseudohypoxia, this axis predicts constitutive galectin-9 overproduction on tumor cells, further amplifying TIM-3 ligation on infiltrating exhausted T cells. Sabatolimab (MBG453, Novartis) is an investigational fully humanized IgG4 anti-TIM-3 monoclonal antibody that blocks galectin-9/TIM-3 and CEACAM1/TIM-3 interactions.",
    upstream_event:
      "SDH loss → succinate accumulation → T-cell functional suppression and exhaustion in immunosuppressive TME (Gudgeon et al. Cell Rep 2022, PMID 35977513; Pfefer T et al., Immunol Lett 2026 review, PMID 41724335) → (inferred, untested) TIM-3 upregulation on terminally exhausted TILs. Parallel arm: SDH loss → constitutive HIF-1α pseudohypoxia → HIF-1 → TGF-β1 → Smad3 → galectin-9 upregulation on tumor cells (Selnø ATH et al., Aging 2020, PMID 33295886) → galectin-9 ligates TIM-3 on TILs",
    downstream_effects: [
      "Extracellular succinate directly suppresses CD8⁺ T-cell cytolytic function in the TME (PMID 35977513)",
      "Succinate promotes T-cell exhaustion in the tumor microenvironment (PMID 41724335, review); TIM-3 upregulation in this setting is an inference, not shown by the cited work",
      "TIM-3 on exhausted TILs binds galectin-9/CEACAM1/HMGB1/phosphatidylserine on tumor cells, delivering co-inhibitory signals that reinforce terminal exhaustion; ligation of galectin-9 by TIM-3 triggers TIM-3 clustering and potent co-inhibitory signaling",
      "HIF-1 → TGF-β1 → Smad3 → galectin-9 upregulation in cancer cells provides a second SDH-specific TIM-3 ligation arm (Selnø ATH et al. 2020, PMID 33295886); demonstrated in breast cancer, colorectal cancer, and AML cells",
      "TIM-3 is also expressed on NK cells, macrophages, and dendritic cells — TIM-3 blockade may additionally restore innate immune function beyond T-cell-restricted effects",
      "Anti-TIM-3 blockade with sabatolimab restores T-cell effector function; combined TIM-3 + PD-1 blockade (NCT02608268) addresses the two dominant exhaustion checkpoints co-expressed on the most deeply exhausted TILs",
    ],
    druggable: true,
    display_order: 63,
  },
  {
    name: "ABCB1/MDR1 Silencing → Selective ABCB1-Substrate Drug Accumulation",
    slug: "sdh-abcb1-mdr1-silencing",
    description:
      "SDHB-deficient cells show markedly reduced expression of ABCB1 (MDR1; P-glycoprotein; UniProt P08183), the principal ATP-driven efflux pump for a broad class of chemotherapy agents including vinca alkaloids. Guo Q et al. (bioRxiv preprint Nov 2026, PMID 43060400) identified this vulnerability through high-throughput drug screening in isogenic SDHB-deficient UOK269 renal carcinoma cells: the compounds preferentially cytotoxic to SDHB-deficient cells were known ABCB1 substrates. Reduced ABCB1 expression was confirmed across human SDHB-deficient PPGL, RCC, and GIST samples and was absent in IDH- or FH-deficient tumors. KDM4A histone demethylase is downregulated in SDHB-deficient tumors, and KDM4A loss or inhibition is sufficient to reduce ABCB1 expression, globally increase H3K9me3, and sensitize cells to cytotoxic ABCB1 substrates. Loss of P-gp efflux causes intracellular accumulation of ABCB1-substrate drugs (vincristine and related vinca alkaloids) to cytotoxic concentrations specifically in SDHB-deficient cells. This pathway is distinct from the HRD/BRCAness arm (sdh-driven-hrd): it links SDHB deficiency to loss of drug efflux rather than to DNA-repair defects.",
    upstream_event:
      "SDHB loss → KDM4A downregulation → H3K9me3 increase → ABCB1 (MDR1) transcriptional silencing → loss of P-glycoprotein (ABCB1; MDR1) efflux pump expression (Guo Q et al., bioRxiv 2026, PMID 43060400)",
    downstream_effects: [
      "ABCB1/MDR1 expression markedly reduced in SDHB-deficient cell lines and confirmed across human SDHB-deficient PPGL, RCC, and GIST samples; absent in IDH- or FH-deficient tumors (PMID 43060400)",
      "Loss of P-gp efflux → intracellular accumulation of ABCB1-substrate drugs (vincristine, other vinca alkaloids) → preferential cytotoxicity in SDHB-deficient cells (PMID 43060400)",
      "KDM4A downregulation in SDHB-deficient tumors; KDM4A loss or inhibition reduces ABCB1 expression, increases H3K9me3, and sensitizes cells to ABCB1 substrates (PMID 43060400)",
      "TCGA: KDM4A and ABCB1 expression correlated in SDHB-deficient cancers; ABCB1 levels predict drug sensitivity across cancer cell lines (PMID 43060400)",
      "Retrospective clinical correlate: SDHB-mutant PPGL patients receiving vincristine-containing chemotherapy had significantly longer PFS vs. non-SDHB cases (PMID 43060400)",
      "Distinct from the HRD/BRCAness pathway (sdh-driven-hrd): links SDHB deficiency to drug-efflux loss (ABCB1) rather than DNA-repair defects",
    ],
    druggable: true,
    display_order: 64,
  },
  {
    name: "SDH-CIMP → LSD1/KDM1A H3K4me2 Demethylation at Silenced Tumor Suppressor Promoters",
    slug: "sdh-cimp-lsd1-h3k4-silencing",
    description:
      "SDH loss → succinate → TET2/TET3 inhibition → CIMP → hypermethylation of tumor suppressor gene promoters. At these silenced loci, LSD1/KDM1A (CoREST complex) demethylates the activating H3K4me2 mark → H3K4me0, reinforcing the repressed state. Iadademstat (LSD1 inhibitor) prevents H3K4me2 demethylation → partial reactivation of CIMP-silenced tumor suppressors. Mechanistically orthogonal to EZH2 inhibition (H3K27me3, Mechanism 72) and decitabine (DNA methylation, Mechanism 57).",
    upstream_event:
      "SDH loss → succinate → TET2 inhibition → CIMP → LSD1/KDM1A recruited to silenced promoters → H3K4me2 demethylation → H3K4me0 → reinforced repression of tumor suppressor genes",
    downstream_effects: [
      "LSD1 inhibition (iadademstat) → H3K4me2 retained at CIMP-silenced promoters → partial reactivation of aberrantly silenced tumor suppressor genes (SFRP family, GATA factors; PMID 17463086)",
      "Restoration of H3K4me2 and H3K9ac activating marks at silenced loci concurrent with reduction of repressive H3K9me1/me2 (PMID 17463086)",
      "Orthogonal to EZH2 inhibition (H3K27me3 removal, Mechanism 72): LSD1 operates at H3K4me2 not H3K27me3 — dual targeting may be synergistic at CIMP promoters",
      "Orthogonal to decitabine (Mechanism 57): iadademstat targets the histone modification arm of CIMP silencing rather than the DNA methylation arm",
    ],
    druggable: true,
    display_order: 65,
  },
  {
    name: "HIF-1α → COX-2 → PGE2 → EP4 Receptor T-Cell Immunosuppression",
    slug: "hif-cox2-pge2-ep4-t-cell-suppression",
    description:
      "SDH loss → constitutive HIF-1α pseudohypoxia → HIF-1α directly transcribes COX-2 (PTGS2) via a hypoxia-response element (HRE) in the COX-2 promoter. Kaidi A et al. (Cancer Res 2006, PMID 16818642, DOI 10.1158/0008-5472.CAN-06-0425) established by oligonucleotide pull-down and chromatin immunoprecipitation (ChIP) in colorectal adenoma/carcinoma cells that HIF-1α directly binds the COX-2 promoter HRE, driving COX-2 protein upregulation and increased PGE2 production — identifying COX-2 as a direct HIF-1 target gene. COX-2 overexpression → PGE2 production in the tumor microenvironment. PGE2 binds EP4 (PTGER4; Gαs-coupled GPCR) on T cells, NK cells, and dendritic cells → adenylyl cyclase → elevated cAMP → PKA activation → PKA phosphorylates CREB (activating immunosuppressive transcriptional program) and inhibits TCR/CD28 downstream signaling (NF-κB, PI3K, PLC-γ) → suppressed IL-2 and IFN-γ production, impaired T-cell proliferation, Treg expansion, and reduced dendritic cell IL-12 output. EP4 antagonism (E7046) blocks PTGER4, preventing cAMP/PKA-mediated T-cell suppression. This prostaglandin/GPCR/cAMP axis is mechanistically distinct from all other immune evasion pathways in the engine (PD-L1/PD-1, TIM-3, LAG-3, CD47, CD73/adenosine, IDO1/kynurenine, MCT1/succinate, TGF-β, CXCL8), which operate through direct receptor ligation, metabolite suppression, or cytokine-mediated exclusion — none through GPCR/cAMP signaling.",
    upstream_event:
      "SDH loss → succinate → PHD inhibition → constitutive HIF-1α stabilization → HIF-1α binds HRE in COX-2 (PTGS2) promoter (Kaidi A et al., Cancer Res 2006, PMID 16818642) → COX-2 transcriptional upregulation → PGE2 overproduction in TME",
    downstream_effects: [
      "PGE2 binds EP4 (PTGER4; Gαs-coupled receptor) on T cells and NK cells → adenylyl cyclase activation → elevated cAMP → PKA activation → suppressed IL-2 and IFN-γ production, impaired T-cell proliferation (classic cAMP/PKA immunosuppressive axis)",
      "PGE2/EP4 → FOXP3 upregulation → Treg expansion → additional immunosuppressive positive feedback loop in SDH-deficient TME",
      "PGE2/EP4/EP2 → PKA-mediated CD274 (PD-L1) upregulation on tumor cells → additional T-cell co-inhibitory layer synergizing with existing PD-1 checkpoint mechanisms",
      "PGE2 → EP4 on dendritic cells → impaired IL-12 production → reduced type 1 T-helper cell priming and reduced CD8+ cytotoxic T-cell generation",
      "EP4 antagonism (E7046) blocks PTGER4 → prevents cAMP elevation in TILs → restored TCR signaling → recovered T-cell effector function in PGE2-rich SDH-deficient TME",
      "COX-2/PGE2 axis also promotes angiogenesis (PGE2 → EP2/EP4 → VEGF upregulation via MAPK), consistent with the vascular biology of SDH-deficient tumors and complementary to the HIF-1α/VEGF pseudohypoxia pathway",
    ],
    druggable: true,
    display_order: 66,
  },
  {
    name: "SDH Loss → Extracellular Succinate → SUCNR1 (GPR91) → PI3K/HIF-1α Feed-Forward + ERK/STAT3/VEGF Angiogenesis",
    slug: "succinate-sucnr1-feedforward",
    description:
      "SDH loss → mitochondrial succinate overproduction → succinate secreted into the tumor microenvironment (TME) → SUCNR1 (GPR91; succinate receptor 1), a Gi-coupled GPCR expressed on tumor cells and stromal cells, is activated by extracellular succinate in an autocrine/paracrine loop. Kuo CC, Wu JY, and Wu KK (J Biomed Sci 2022, PMID 36344992, DOI 10.1186/s12929-022-00878-z) reviewed evidence from SDHx-mutant paraganglioma and other cancer models: SDHB/D mutations → matrix succinate accumulation and secretion → SUCNR1-mediated signaling drives cancer cell migration via PI3K → HIF-1α (a feed-forward loop amplifying pseudohypoxia beyond initial PHD inhibition) and induces VEGF upregulation via ERK1/2 and STAT3 (promoting tumor angiogenesis). Rabe P et al. (Cancer Lett 2022, PMID 34813893) further showed that SUCNR1 in glutamine-addicted cancer cells limits mitochondrial TCA throughput and ROS production — a pro-survival adaptation. SUCNR1 antagonism with NF-56-EJ40 (Haffke M et al., Nature 2019, PMID 31645725) blocks the receptor, cutting both the autocrine HIF-1α amplification loop and VEGF-driven angiogenesis.",
    upstream_event:
      "SDH loss → succinate accumulation in mitochondria → succinate efflux into cytoplasm and secretion → elevated extracellular succinate in SDH-deficient TME → SUCNR1 (GPR91; Gi-coupled GPCR) activation on tumor cells",
    downstream_effects: [
      "SUCNR1 → PI3K → HIF-1α: a feed-forward pseudohypoxia amplification loop beyond the primary PHD-inhibition axis — succinate simultaneously inhibits PHDs (intracellular) and activates SUCNR1-PI3K-HIF-1α (extracellular receptor-driven); dual-axis HIF-1α stabilization (Kuo et al. J Biomed Sci 2022, PMID 36344992)",
      "SUCNR1 → ERK1/2 and STAT3 → VEGF-A upregulation → tumor angiogenesis: extracellular succinate induces VEGF through SUCNR1-mediated ERK/STAT3 beyond HIF-1α-driven VEGF, adding a second angiogenic driver in SDH-deficient TME (PMID 36344992)",
      "SUCNR1 → enhanced cancer cell and macrophage migration/invasion in SDH-deficient PPGL models (SDHB/D mutant); SUCNR1 expression is upregulated in cancer cells treated with succinate, potentially creating a positive-feedback cycle (PMID 36344992)",
      "SUCNR1 limits mitochondrial TCA throughput and ROS production in glutamine-addicted cancer cells → pro-survival metabolic adaptation; SUCNR1 knockdown → increased mitochondrial respiration and superoxide → cancer cell death; combined with chemotherapy → enhanced cell death (Rabe et al. Cancer Lett 2022, PMID 34813893)",
      "NF-56-EJ40 (selective human SUCNR1 antagonist, Novartis) blocks SUCNR1 → interrupts autocrine succinate-driven HIF-1α feed-forward and angiogenic VEGF signaling; crystal structure of SUCNR1–NF-56-EJ40 complex determined (Nature 2019, PMID 31645725), enabling structure-based optimization",
    ],
    druggable: true,
    display_order: 67,
  },
  {
    name: "HIF-1α → PD-L1 + VEGF-A Dual Output → Bispecific Immunovascular Checkpoint",
    slug: "hif-pdl1-vegf-bispecific-immunovascular",
    description:
      "SDH loss → constitutive HIF-1α/HIF-2α pseudohypoxia. HIF-1α simultaneously transcribes both PD-L1 (CD274; via HRE in the CD274 promoter, PMID 26681673) and VEGF-A (via HRE in the VEGFA promoter), co-driving immune evasion and tumor angiogenesis from the same upstream driver. Ivonescimab (AK112) is a tetravalent bispecific antibody that blocks both PD-1 and VEGF-A with one molecule — the first agent in the engine designed to simultaneously interrupt both major immunovascular outputs of pseudohypoxic HIF-1α. Vascular normalization via VEGF-A blockade promotes T-cell infiltration into the immune-excluded SDH-deficient TME, synergizing with PD-1 checkpoint release. Active Phase 2 trials in PPGL (NCT06683846, NCT07743138); Phase 3 superiority over pembrolizumab monotherapy demonstrated in NSCLC (HARMONi-2, NCT05499390).",
    upstream_event:
      "SDH loss → succinate → PHD inhibition → constitutive HIF-1α pseudohypoxia → HIF-1α simultaneously transcribes CD274 (PD-L1) and VEGFA via hypoxia-response elements (HRE) in both promoters (PMID 26681673; Favier et al. PPGL Warburg phenotype, PMID 19763184)",
    downstream_effects: [
      "HIF-1α → PD-L1 (CD274) upregulation on tumor cells → PD-1 ligation on infiltrating T cells → T-cell exhaustion/exclusion in SDH-deficient TME (PMID 26681673; immunosuppressive TME in the SDHx pseudohypoxic PPGL cluster, PMID 43023874)",
      "HIF-1α → VEGF-A upregulation → VEGFR2 signaling on tumor endothelium → angiogenesis + immunosuppressive vascular remodelling (extreme PPGL vascularity driven by HIF-driven VEGF-A, PMID 19763184)",
      "VEGF-A blockade normalizes tumor vasculature → improved T-cell infiltration → synergy with PD-1 checkpoint blockade (vascular normalization–immune infiltration coupling)",
      "Ivonescimab (PD-1 × VEGF-A bispecific) addresses both HIF-1α immunovascular outputs simultaneously — Phase 3 superiority over pembrolizumab alone (PFS HR 0.51, HARMONi-2, NCT05499390)",
      "Active Phase 2 PPGL-specific trials: NCT06683846, NCT07743138",
    ],
    druggable: true,
    display_order: 68,
  },
  {
    name: "HIF-1α → SLC16A3 (MCT4) → Lactate Export + Immune Evasion",
    slug: "hif-mct4-lactate-immune-evasion",
    description:
      "SDH loss → constitutive HIF-1α pseudohypoxia → HIF-1α directly binds a hypoxia-response element (HRE) in the SLC16A3 promoter → transcriptional upregulation of monocarboxylate transporter 4 (MCT4; SLC16A3), the high-capacity, HIF-inducible lactate exporter. Choi SH et al. (Biochim Biophys Acta Gene Regul Mech 2019, PMID 31271899, DOI 10.1016/j.bbagrm.2019.06.004) confirmed HIF-1α binding to the SLC16A3 HRE by ChIP assay in cancer cells. Tiwari R et al. (J Clin Invest 2024, PMID 39621585, DOI 10.1172/JCI176207) demonstrated in kidney endothelium that postischemic inactivation of PHD enzymes (the same PHD axis inhibited by SDH-derived succinate) → HIF activation → SLC16A3/MCT4 upregulation; treating these mice with the MCT4 inhibitor syrosingopine restored adaptive kidney repair. Zuo S et al. (Balkan Med J 2026, PMID 42028950, DOI 10.4274/balkanmedj.galenos.2026.2026-1-247) showed in an in vivo CRISPR screen that MCT4/SLC16A3 is a top resistance gene to anti-PD-1 therapy in VHL-driven pseudohypoxic ccRCC (the most closely analogous HIF-driven tumor type), and that the MCT4 inhibitor MSC-4381 combined with anti-PD-1 markedly reduced tumor volume in immunocompetent mice. MCT4 is mechanistically distinct from MCT1 (SLC16A1; AZD3965 targets the T-cell succinate-import arm): MCT4 is the tumor-cell lactate exporter specifically induced by HIF-1α pseudohypoxia and absent from non-pseudohypoxic cells, creating a selective SDH-deficient vulnerability. VB124 is a preclinical MCT4-selective inhibitor; in T-ALL cells, VB124 (like the MCT4-selective inhibitor AZD0095) did not induce the intracellular L-lactate accumulation caused by the MCT1/2 inhibitor AZD3965 or MCT1 knockdown, consistent with MCT4 selectivity without MCT1 inhibition (PMID 42844160).",
    upstream_event:
      "SDH loss → succinate → PHD1/2/3 inhibition (same mechanism as PHD KO in PMID 39621585) → constitutive HIF-1α stabilization → HIF-1α binds HRE in SLC16A3 promoter (PMID 31271899) → MCT4 protein upregulation specifically in SDH-null/pseudohypoxic cells",
    downstream_effects: [
      "MCT4-mediated high-capacity lactate export from glycolytic SDH-deficient cells → sustained glycolytic flux without intracellular acidification (metabolic adaptation required for survival under SDH loss and loss of OXPHOS capacity; MCT4 export of lactate enables continued NAD+ regeneration via LDHA)",
      "Secreted lactate activates GPR81/HCAR1 on tumor-associated macrophages → ERK signaling → M2 macrophage polarization → reduced inflammatory cytokine production → immunosuppressive TME remodelling (Zuo S et al. PMID 42028950)",
      "Secreted lactate directly suppresses CD8+ T-cell cytotoxic effector function in the tumor microenvironment; CD8+ T-cell suppression confirmed in in vivo MCT4 inhibition experiments (PMID 42028950)",
      "MCT4 inhibition (VB124 or MSC-4381) → lactate accumulation in tumor cells → intracellular acidification → impaired glycolytic NAD+ regeneration → metabolic crisis in SDH-null cells that cannot compensate via OXPHOS (synthetic lethality with SDH loss)",
      "MCT4 inhibition + anti-PD-1 combination → tumor volume markedly reduced in immunocompetent ccRCC model (most analogous pseudohypoxic context; PMID 42028950); dual mechanism: tumor cell acidification + restored T-cell effector function in a less lactate-rich TME",
    ],
    druggable: true,
    display_order: 69,
  },
  {
    name: "ATRX Loss → ALT Telomeres → PML/APB Scaffold Dependency",
    slug: "atrx-alt-pml-apb-disruption",
    description:
      "Metastatic SDHB-PPGL is enriched for somatic ATRX loss-of-function alterations co-occurring with the SDH driver (PMID 42230482). ATRX loss activates the Alternative Lengthening of Telomeres (ALT) pathway, a recombination-based, telomerase-independent mechanism for telomere maintenance. ALT cells concentrate the recombination machinery — BRCA1, RAD51, BLM helicase, telomeric ssDNA — in PML nuclear bodies (also called APBs, ALT-associated PML bodies). APBs are obligatory physical scaffolds for ALT elongation: without them, recombination cannot proceed, telomeres progressively shorten, and the cell enters replicative crisis. Arsenic trioxide (ATO; Trisenox, FDA-approved for APL) induces SUMOylation of PML protein → recognition by RNF4 (SUMO-targeted ubiquitin E3 ligase) → ubiquitylation → proteasomal PML degradation → APB dissolution → ALT blocked. Gaela VM et al. (Nucleic Acids Res 2024, PMID 38752489) demonstrated that ATO abolished APB formation, ALT DNA synthesis, telomere sister chromatid exchange, and C-circle generation in ALT cancer cell lines, and abolished APB formation and ALT activity features in ALT cell-derived mouse xenografts. Mechanistically orthogonal to ceralasertib (ATR kinase inhibitor, exploits ALT replication-fork stress) and CX-5461 (G4 stabilizer, generates DSBs that BRCAness+ATRX cells cannot repair). ATO uniquely eliminates the APB scaffold itself — upstream of fork stress signaling and G4 damage.",
    upstream_event:
      "SDH-deficient PPGL (SDHB-driven metastatic) → somatic ATRX loss-of-function alterations enriched in metastatic disease (PMID 42230482) → ALT pathway activation → constitutive PML nuclear body (APB) formation as scaffold for recombination-based telomere elongation",
    downstream_effects: [
      "ATRX loss → accumulation of G4 structures and R-loops at telomeric repeats → recombination-based APB assembly at telomeres → ALT DNA synthesis and telomere sister chromatid exchange → telomere maintenance independent of telomerase",
      "APBs concentrate BRCA1, RAD51, BLM helicase, and telomeric ssDNA; without APBs, ALT elongation cannot proceed → ATO → PML degradation → APB dissolution → ALT blocked",
      "Arsenic trioxide (Trisenox, IV/oral; FDA-approved for APL) → SUMOylation of PML → RNF4-mediated ubiquitylation → proteasomal PML degradation → APB dissolution → ALT blocked → progressive telomere shortening → replicative crisis selectively in ALT/ATRX-null cells",
      "ATO abolished APB formation, ALT DNA synthesis, telomere sister chromatid exchange, and C-circle generation in ALT cell lines; abolished APB formation and ALT activity features in ALT cell-derived xenografts in vivo (Gaela VM et al., Nucleic Acids Res 2024, PMID 38752489)",
      "Normal somatic cells do not use ALT (they are telomerase-null and quiescent); TERT-promoter-mutant tumors use telomerase, not ALT → ATO selectively targets ATRX-null/ALT+ cells; non-redundant with imetelstat (telomerase inhibitor for TERT-promoter-mutant PPGL)",
    ],
    druggable: true,
    display_order: 71,
  },
  {
    name: "FASN-SDHB Synthetic Lethality via mtFAS/LIAS Disruption",
    slug: "fasn-sdhb-synthetic-lethality",
    description:
      "SDH-deficient cancers carry constitutive SDHB protein loss/destabilization from SDHx mutations. Cytoplasmic fatty acid synthase (FASN) supplies the substrate (malonyl-CoA/C2 units) for mitochondrial fatty acid synthesis (mtFAS), which produces the lipoic acid precursor used by Lipoyl Synthase (LIAS) to lipoylate mitochondrial 2-oxoacid dehydrogenase complexes; LIAS downregulation destabilizes SDHB protein. FASN inhibition → ↓mtFAS → ↓LIAS → ↓SDHB protein stability. Genetic dual loss of FASN and SDHB impairs tumor growth, while single loss of either does not — a classic synthetic lethal interaction (Wilfinger-Lutz N et al., Pharmacol Res 2026, PMID 41520938). In SDH-deficient cancers, SDHB is already constitutively null; FASN inhibition alone creates the dual-loss state, selectively killing SDH-deficient cells. Additional arm: FASN inhibition reduces palmitoylation of MHC-I → less lysosomal degradation → ↑MHC-I surface expression → ↑CD8+ T-cell killing (Huang J et al., Cancer Res 2024, PMID 38486485), addressing the immune-excluded SDH-deficient TME.",
    upstream_event:
      "SDH loss → constitutive SDHB protein destabilization/null state; FASN → mtFAS → LIAS → SDHB protein stability; FASN inhibition → ↓mtFAS → ↓LIAS → ↓SDHB protein stability (PMID 41520938)",
    downstream_effects: [
      "Dual FASN+SDHB loss impairs tumor cell growth; single FASN loss or single SDHB loss alone does not — synthetic lethality confirmed genetically across prostate cancer, neuroendocrine tumors, and renal carcinoma cell models including patient-derived cells (Wilfinger-Lutz N et al., Pharmacol Res 2026, PMID 41520938)",
      "In SDH-deficient cancers (SDHB already null from SDHx germline/somatic mutation), FASN inhibition alone creates the dual-loss state → synthetic lethality selectively in SDH-deficient vs. SDH-intact cells",
      "FASN inhibition → ↓palmitoylation of MHC-I → ↓lysosomal degradation of MHC-I → ↑MHC-I surface expression → ↑CD8+ T-cell-mediated tumor killing; TVB-2640 + anti-PD-L1 synergy demonstrated in hepatocellular carcinoma (Huang J et al., Cancer Res 2024, PMID 38486485)",
      "Denifanstat (TVB-2640), first-in-class oral selective FASN inhibitor, clinical-stage: Phase 1 completed in solid tumors (NCT02223247), Phase 2 active in KRAS NSCLC (NCT03808558) and HER2+ breast cancer (NCT03179904); no GIST/PPGL/RCC trial yet",
    ],
    druggable: true,
    display_order: 72,
  },
  {
    name: "HIF-1α → Macrophage ARG1 → Arginine Depletion → T-Cell Immunosuppression",
    slug: "hif-arg1-arginine-depletion",
    description:
      "SDH loss → constitutive HIF-1α pseudohypoxia. SDH-deficient tumor cells secrete succinate into the TME; bystander macrophages take up succinate, stabilizing HIF-1α (Tannahill GM et al., Nature 2013, PMID 23535595). HIF-1α in MDSCs/TAMs directly transcribes arginase 1 (ARG1; Corzo CA et al., J Exp Med 2010, PMID 20876310), depleting extracellular L-arginine required for T-cell TCR expression, proliferation, and cytolytic function. INCB001158 (Incyte), an oral arginase 1/2 inhibitor, blocks ARG1-mediated arginine hydrolysis, restoring arginine availability in the TME and relieving T-cell immunosuppression. Phase 1/2 RP2D 100 mg BID established; pharmacodynamic arginine recovery and ORR 24.2% in biliary tract cancer confirmed (NCT03314935, PMID 43054192).",
    upstream_event:
      "SDH loss → succinate accumulation and secretion → macrophage succinate uptake → HIF-1α stabilization in MDSCs/TAMs (PMID 23535595) → HIF-1α → ARG1 transcription (PMID 20876310) → arginine depletion from TME",
    downstream_effects: [
      "ARG1-mediated L-arginine depletion in the TME → T-cell TCR zeta-chain downregulation → impaired T-cell antigen recognition (amino acid starvation response)",
      "Arginine depletion → T-cell proliferative arrest and loss of cytolytic effector function → immunosuppressive niche selectively hostile to anti-tumor T-cell responses",
      "INCB001158 (oral arginase 1/2 inhibitor) → ARG1 blockade → arginine restoration → T-cell relief from metabolic suppression in the TME",
      "INCB001158 Phase 1/2 (NCT03314935): RP2D 100 mg BID; pharmacodynamic arginine recovery confirmed in blood and tumor; ORR 24.2% BTC, 16.7% OC (PMID 43054192)",
    ],
    druggable: true,
    display_order: 70,
  },
];
