import { Target } from "@/types/domain";

/**
 * Seed targets reference pathway slugs for linkage.
 * pathway_id will be resolved at seed time by matching slug.
 */
export type SeedTarget = Omit<Target, "id" | "pathway_id"> & {
  pathway_slug: string;
};

export const SEED_TARGETS: SeedTarget[] = [
  {
    gene_symbol: "HIF1A",
    name: "Hypoxia-inducible factor 1-alpha",
    uniprot_id: "Q16665",
    pathway_slug: "hif-pseudohypoxia",
    target_type: "direct",
    description:
      "Master transcription factor stabilized by PHD inhibition. Drives glycolytic shift and VEGF expression.",
  },
  {
    gene_symbol: "EPAS1",
    name: "Hypoxia-inducible factor 2-alpha (HIF-2α)",
    uniprot_id: "Q99814",
    pathway_slug: "hif-pseudohypoxia",
    target_type: "direct",
    description:
      "HIF-2α is the primary therapeutic target in pseudohypoxic tumors. Belzutifan (MK-6482) directly inhibits HIF-2α.",
  },
  {
    gene_symbol: "VEGFA",
    name: "Vascular endothelial growth factor A",
    uniprot_id: "P15692",
    pathway_slug: "vegf-signaling",
    target_type: "downstream",
    description:
      "Key HIF target gene driving tumor angiogenesis. Target of bevacizumab.",
  },
  {
    gene_symbol: "KDR",
    name: "VEGF receptor 2 (VEGFR2)",
    uniprot_id: "P35968",
    pathway_slug: "vegf-signaling",
    target_type: "downstream",
    description:
      "Primary VEGF receptor on endothelial cells. Target of sunitinib, regorafenib, and other multi-kinase inhibitors.",
  },
  {
    gene_symbol: "MTOR",
    name: "Mechanistic target of rapamycin",
    uniprot_id: "P42345",
    pathway_slug: "mtor-pi3k-akt",
    target_type: "downstream",
    description:
      "Central growth/metabolism regulator activated downstream of SDH loss. Target of everolimus and temsirolimus.",
  },
  {
    gene_symbol: "PIK3CA",
    name: "PI3K catalytic subunit alpha",
    uniprot_id: "P42336",
    pathway_slug: "mtor-pi3k-akt",
    target_type: "downstream",
    description:
      "Upstream kinase in PI3K/AKT/mTOR axis. Frequently activated in metabolically reprogrammed tumors.",
  },
  {
    gene_symbol: "GLS",
    name: "Glutaminase (kidney isoform)",
    uniprot_id: "O94925",
    pathway_slug: "glutamine-dependency",
    target_type: "metabolic",
    description:
      "Converts glutamine to glutamate for TCA anaplerosis. SDH-deficient cells are glutamine-addicted. Target of telaglenastat (CB-839).",
  },
  {
    gene_symbol: "DNMT1",
    name: "DNA methyltransferase 1",
    uniprot_id: "P26358",
    pathway_slug: "epigenetic-dysregulation",
    target_type: "downstream",
    description:
      "Maintenance DNA methyltransferase. Contributes to hypermethylation phenotype. Target of azacitidine and decitabine.",
  },
  {
    gene_symbol: "DNMT3A",
    name: "DNA methyltransferase 3A",
    uniprot_id: "Q9Y6K1",
    pathway_slug: "epigenetic-dysregulation",
    target_type: "downstream",
    description:
      "De novo DNA methyltransferase. Works with DNMT1 to establish aberrant methylation patterns.",
  },
  {
    gene_symbol: "TET2",
    name: "Tet methylcytosine dioxygenase 2",
    uniprot_id: "Q6N021",
    pathway_slug: "epigenetic-dysregulation",
    target_type: "direct",
    description:
      "α-KG-dependent DNA demethylase directly inhibited by succinate. Its inhibition drives the CIMP phenotype.",
  },
  {
    gene_symbol: "IDH1",
    name: "Isocitrate dehydrogenase 1",
    uniprot_id: "O75874",
    pathway_slug: "epigenetic-dysregulation",
    target_type: "metabolic",
    description:
      "Produces α-KG. IDH mutations produce 2-HG (oncometabolite analogous to succinate). Cross-pathway therapeutic insights.",
  },
  {
    gene_symbol: "LDHA",
    name: "Lactate dehydrogenase A",
    uniprot_id: "P00338",
    pathway_slug: "hif-pseudohypoxia",
    target_type: "downstream",
    description:
      "HIF target gene driving aerobic glycolysis (Warburg effect). Converts pyruvate to lactate.",
  },
  {
    gene_symbol: "PDK1",
    name: "Pyruvate dehydrogenase kinase 1",
    uniprot_id: "Q15118",
    pathway_slug: "hif-pseudohypoxia",
    target_type: "downstream",
    description:
      "HIF target that suppresses pyruvate entry into TCA cycle, reinforcing glycolytic shift. Target of dichloroacetate (DCA).",
  },
  {
    gene_symbol: "EGFR",
    name: "Epidermal growth factor receptor",
    uniprot_id: "P00533",
    pathway_slug: "mtor-pi3k-akt",
    target_type: "downstream",
    description:
      "Growth factor receptor upstream of PI3K/AKT. May be activated in some SDH-deficient tumors.",
  },
  {
    gene_symbol: "KIT",
    name: "KIT proto-oncogene receptor tyrosine kinase",
    uniprot_id: "P10721",
    pathway_slug: "mtor-pi3k-akt",
    target_type: "downstream",
    description:
      "Primary oncogene in most GISTs, but SDH-deficient GISTs typically have wild-type KIT. Some residual KIT signaling may persist.",
  },
  {
    gene_symbol: "PARP1",
    name: "Poly(ADP-ribose) polymerase 1",
    uniprot_id: "P09874",
    pathway_slug: "oxidative-stress-ros",
    target_type: "synthetic_lethal",
    description:
      "DNA repair enzyme activated by ROS-induced damage. PARP inhibition in ROS-elevated cells may cause synthetic lethality.",
  },
  {
    gene_symbol: "EZH2",
    name: "Enhancer of zeste homolog 2 (PRC2 catalytic subunit)",
    uniprot_id: "Q15910",
    pathway_slug: "epigenetic-dysregulation",
    target_type: "synthetic_lethal",
    description:
      "Histone H3K27 methyltransferase and catalytic subunit of PRC2. Succinate inhibits KDM6A (UTX) and KDM6B (JMJD3), the H3K27me3-erasing demethylases, causing H3K27me3 accumulation in SDH-deficient tumors. EZH2 inhibition prevents further H3K27me3 deposition, potentially reactivating silenced differentiation and tumor suppressor programs. Target of tazemetostat.",
  },
  {
    gene_symbol: "BECN1",
    name: "Beclin-1",
    uniprot_id: "Q14457",
    pathway_slug: "autophagy-survival",
    target_type: "downstream",
    description:
      "Core autophagy initiation protein; part of the PIK3C3/VPS34 complex that nucleates autophagosomes. In SDH-deficient tumors, chronic metabolic stress from TCA disruption upregulates autophagy via BECN1. Lysosomal inhibitors (chloroquine, hydroxychloroquine) block the terminal step of autophagic flux, depriving tumor cells of this survival mechanism.",
  },
  {
    gene_symbol: "NAMPT",
    name: "Nicotinamide phosphoribosyltransferase",
    uniprot_id: "P43490",
    pathway_slug: "nad-metabolism",
    target_type: "metabolic",
    description:
      "Rate-limiting enzyme in the NAD⁺ salvage pathway; converts nicotinamide to NMN, the immediate NAD⁺ precursor. SDH-deficient cells with elevated PARP1 activity and impaired ETC-mediated NAD⁺ regeneration upregulate NAMPT as an adaptive survival response, creating a dependency exploitable by NAMPT inhibitors such as daporinad (FK866).",
  },
  {
    gene_symbol: "FGFR1",
    name: "Fibroblast growth factor receptor 1",
    uniprot_id: "P11362",
    pathway_slug: "fgfr-signaling",
    target_type: "downstream",
    description:
      "Receptor tyrosine kinase that mediates FGF3/FGF4 signaling. In SDH-deficient GIST, aberrant FGF3/FGF4 overexpression driven by DNA-hypermethylation-induced insulator disruption activates FGFR1 in an autocrine loop. Target of rogaratinib (pan-FGFR inhibitor) in the Phase 2 trial showing 41.7% ORR (Nat Med 2026, PMID 42191879).",
  },
  {
    gene_symbol: "FGFR2",
    name: "Fibroblast growth factor receptor 2",
    uniprot_id: "P21802",
    pathway_slug: "fgfr-signaling",
    target_type: "downstream",
    description:
      "Second FGFR subtype co-expressed in SDH-deficient tumors; pan-FGFR inhibitors including rogaratinib and erdafitinib target FGFR1-4. Inhibited by rogaratinib in the SDH-deficient GIST Phase 2 trial and by erdafitinib (FDA-approved pan-FGFR, urothelial carcinoma).",
  },
  {
    gene_symbol: "SAT1",
    name: "Spermidine/spermine N1-acetyltransferase 1",
    uniprot_id: "P21673",
    pathway_slug: "polyamine-metabolism",
    target_type: "metabolic",
    description:
      "Rate-limiting enzyme of polyamine catabolism and the principal intracellular target induced by polyamine analogues including DENSPM. SAT1 acetylates spermidine and spermine, targeting them for export or oxidation by polyamine oxidase (PAOX), thereby depleting intracellular polyamine pools. Elevated SSAT/SAT1 activity in response to DENSPM treatment drives further ROS generation via SMOX, creating a toxic cycle in SDH-deficient cells already under oxidative stress.",
  },
  {
    gene_symbol: "ODC1",
    name: "Ornithine decarboxylase 1",
    uniprot_id: "P11926",
    pathway_slug: "polyamine-metabolism",
    target_type: "metabolic",
    description:
      "Rate-limiting enzyme of polyamine biosynthesis, catalyzing the decarboxylation of ornithine to putrescine — the obligate precursor for spermidine and spermine. Eflornithine (DFMO) is a mechanism-based irreversible suicide inhibitor of ODC1: it is decarboxylated as a substrate mimic and generates a reactive electrophile that permanently modifies the active-site Cys360, permanently inactivating the enzyme. Polyamine levels (spermidine, spermine) are significantly elevated in SDHx-mutated PCC/PGL tissue and SDHB-knockdown cells versus wild-type counterparts (Rai et al., Metabolism 2020, PMID 32562798), implicating the ODC1-driven synthesis pathway as upregulated by SDH loss. ODC1 inhibition with eflornithine prevents replenishment of the polyamine pools depleted by SAT1/SSAT-mediated catabolism (the mechanism of DENSPM), making ODC1 the synthesis-side complement to SAT1 in a combined polyamine depletion strategy.",
  },
  {
    gene_symbol: "SLC16A1",
    name: "Monocarboxylate transporter 1 (MCT1)",
    uniprot_id: "P53985",
    pathway_slug: "succinate-immune-evasion",
    target_type: "downstream",
    description:
      "Bidirectional plasma-membrane transporter for small monocarboxylates including lactate, pyruvate, and succinate. In the SDH-deficient tumor microenvironment, high extracellular succinate is transported into tumor-infiltrating CD4+ and CD8+ T cells via MCT1, inhibiting succinyl-CoA synthetase and impairing TCA-cycle glucose oxidation; the net effect is suppressed IFN-γ secretion and degranulation — demonstrated in human T cells at physiological tumor-associated succinate concentrations (PMID 35977513). MCT1 inhibition would block this immunosuppressive succinate uptake in T cells while also disrupting metabolic symbiosis between glycolytic and oxidative tumor cells (lactate recycling). Target of AZD3965.",
  },
  {
    gene_symbol: "IDO1",
    name: "Indoleamine 2,3-dioxygenase 1",
    uniprot_id: "P14902",
    pathway_slug: "succinate-immune-evasion",
    target_type: "downstream",
    description:
      "Rate-limiting enzyme in tryptophan catabolism via the kynurenine pathway. IDO1 degrades tryptophan to N-formylkynurenine → kynurenine, depleting this essential amino acid from the TME and producing immunosuppressive kynurenine metabolites that exhaust effector T cells and expand FoxP3+ regulatory T cells. In SDH-deficient tumors, the pseudohypoxic HIF-1α program (driven by succinate-mediated PHD inhibition) is known to upregulate IDO1 expression; aberrant kynurenine pathway activity has been confirmed in metastatic SDHB-driven PPGL by multi-omics analysis (PMID 42230482). Target of IDO1 inhibitors including epacadostat.",
  },
  {
    gene_symbol: "UBE2F",
    name: "Ubiquitin-conjugating enzyme E2 F (neddylation E2)",
    uniprot_id: "Q969M7",
    pathway_slug: "neddylation",
    target_type: "synthetic_lethal",
    description:
      "NEDD8-specific E2 conjugating enzyme that cooperates with RBX2 to neddylate cullin-5-based RING E3 ligases. Identified in an unbiased CRISPR screen as a selective synthetic lethal dependency in SDHB-deficient chromaffin cells: loss of UBE2F suppressed growth specifically in SDH-deficient cells, while loss of its related enzyme UBE2M promoted growth. Upstream NAE1/UBA3 inhibitors (e.g., pevonedistat) block the entire neddylation cascade (PMID 42181244).",
  },
  {
    gene_symbol: "KDM4A",
    name: "Lysine demethylase 4A (JMJD2A)",
    uniprot_id: "O75164",
    pathway_slug: "sdh-driven-hrd",
    target_type: "direct",
    description:
      "α-KG-dependent Jumonji-domain histone demethylase that erases the repressive H3K9me3 mark. Competitively inhibited by succinate, which binds the catalytic iron-binding site shared with α-KG. At DNA double-strand break sites, KDM4A/B-mediated H3K9me3 removal is required for TIP60 acetyltransferase recruitment and subsequent ATM activation and DNA end-resection; succinate-driven inhibition causes H3K9me3 hypermethylation at breaks, impairing HR initiation (Sulkowski et al., Nature 2020, PMID: 32494005).",
  },
  {
    gene_symbol: "KDM4B",
    name: "Lysine demethylase 4B (JMJD2B)",
    uniprot_id: "O94953",
    pathway_slug: "sdh-driven-hrd",
    target_type: "direct",
    description:
      "Primary α-KG-dependent H3K9me3 demethylase at DNA break sites. KDM4B is the demethylase whose oncometabolite-mediated inhibition was identified as the mechanistic basis for HR deficiency in succinate-accumulating (SDH-deficient) and fumarate-accumulating (FH-deficient) tumors. Sulkowski et al. (Nature 2020, PMID: 32494005) showed that 2-HG, succinate, and fumarate all inhibit KDM4B, causing H3K9me3-masked DNA breaks that cannot recruit the HR machinery; restoration of KDM4B activity rescued HR competence. Together with KDM4A, KDM4B constitutes the α-KG-dependent chromatin checkpoint for DNA end-resection.",
  },
  {
    gene_symbol: "ATR",
    name: "Ataxia telangiectasia and Rad3-related protein kinase",
    uniprot_id: "Q13535",
    pathway_slug: "atrx-alt-replication-stress",
    target_type: "synthetic_lethal",
    description:
      "The primary replication stress checkpoint kinase. Phosphorylates and activates CHK1, stabilizes stalled replication forks, and coordinates origin firing suppression under genotoxic stress. In ATRX-loss/ALT cells, constitutive telomeric G-quadruplex formation and R-loop accumulation generate persistent stalled replication forks that require ATR signaling for resolution; ALT cells are therefore dependent on ATR for survival. Flynn et al. (Science 2015, PMID 25614623) established that ATR inhibition is synthetically lethal with ALT in multiple cancer types with ATRX or DAXX loss, showing 10–30× greater sensitivity in ALT-positive versus ALT-negative cells.",
  },
  {
    gene_symbol: "BRD4",
    name: "Bromodomain-containing protein 4",
    uniprot_id: "O60885",
    pathway_slug: "epigenetic-dysregulation",
    target_type: "synthetic_lethal",
    description:
      "BET (Bromodomain and Extra-Terminal) family protein that binds acetylated histones — particularly H3K27ac at active enhancers and super-enhancers — and recruits Mediator and P-TEFb to drive RNA Pol II pause-release and transcriptional elongation. In SDH-deficient tumors, succinate-mediated inhibition of KDM6A/B causes global H3K27me3 accumulation that compresses residual active chromatin into denser, fewer super-enhancer hubs; the Nat Med 2026 Phase 2 trial (PMID 42191879) provided direct evidence of such ectopic super-enhancer formation in SDH-deficient GIST (at the FGF3/FGF4 locus). BRD4-dependent transcription at these compressed, ectopic super-enhancers becomes disproportionately sensitive to BET inhibitors, which preferentially displace BRD4 from super-enhancers over typical enhancers (Loven et al., Cell 2013, PMID 23582323). Target of birabresib (OTX015) and molibresib (GSK525762).",
  },
  {
    gene_symbol: "BIRC5",
    name: "Baculoviral IAP repeat-containing protein 5 (Survivin)",
    uniprot_id: "O15392",
    pathway_slug: "hif-driven-survivin-apoptosis",
    target_type: "synthetic_lethal",
    description:
      "IAP (inhibitor of apoptosis) family protein encoded by BIRC5. Survivin inhibits caspase-3/7-mediated apoptotic execution and serves as a core subunit of the Chromosomal Passenger Complex (CPC) governing mitotic fidelity. Its promoter contains canonical hypoxia-response elements (HREs) directly activated by HIF-1α, making BIRC5 a transcriptional target of the pseudohypoxic program that is constitutively active in all SDH-deficient tumors. SDH-deficient cells with elevated Survivin depend on BIRC5 to evade apoptosis despite accumulated DNA damage from BRCAness; BIRC5 knockdown or inhibition with Ym155 shows selective susceptibility in SDH-deficient cancer cell lines (PMID 41711310).",
  },
  {
    gene_symbol: "DHODH",
    name: "Dihydroorotate dehydrogenase (mitochondrial)",
    uniprot_id: "Q02127",
    pathway_slug: "pyrimidine-synthesis-vulnerability",
    target_type: "synthetic_lethal",
    description:
      "Mitochondrial inner-membrane flavoenzyme catalyzing the fourth step of de novo pyrimidine synthesis: dihydroorotate → orotate (coupled to the reduction of ubiquinone). DHODH is the only step in pyrimidine biosynthesis that is mitochondrially located and strictly dependent on a functional electron transport chain to re-oxidize FMNH2. In SDH-deficient cells, de novo pyrimidine synthesis is already suppressed by the succinate-mediated block at ATCase (step 2), leaving residual pathway flux dependent on DHODH at step 4. Inhibiting DHODH compounds this pre-existing block, selectively depleting SDH-deficient cells of UMP and downstream pyrimidines. Normal cells, with intact ATCase and adequate aspartate supply, have substantially more reserve to tolerate DHODH inhibition. Targeted by brequinar (DUP-785) and by leflunomide/teriflunomide (FDA-approved for rheumatoid arthritis / relapsing MS). Primary anchor reference: Hart et al., Nat Metab 2026, PMID 42082831.",
  },
  {
    gene_symbol: "POLQ",
    name: "DNA polymerase theta",
    uniprot_id: "O75417",
    pathway_slug: "polq-tmej-backup-repair",
    target_type: "synthetic_lethal",
    description:
      "DNA polymerase theta (POLQ) is the effector enzyme of Pol θ-mediated end-joining (TMEJ, also called MMEJ), the major backup pathway for DNA double-strand break repair in homologous recombination (HR)-deficient cells. POLQ extends from short microhomology sequences exposed after resection, bridging and ligating the break ends in an error-prone manner. Ceccaldi et al. (Nature 2015, PMID 25642963) established the synthetic lethal relationship between HR deficiency and POLQ in ovarian cancer: POLQ expression is elevated in HR-deficient tumors, POLQ depletion selectively kills HR-deficient cells, and the combination of HR deficiency + POLQ loss is non-viable. In SDH-deficient tumors, succinate-mediated inhibition of KDM4A/KDM4B creates a universal (all-DSB, all-SDH-deficient-cell) HR deficiency (Sulkowski et al., Nat Genet 2018, PMID 30013182; Nature 2020, PMID 32494005); this should drive compensatory POLQ/TMEJ upregulation, creating synthetic lethality with POLQ inhibitors. ART558 (Artios Pharma) is the first-in-class selective, oral POLQ inhibitor; it is in Phase 1 clinical development in solid tumors with DNA-damage-response defects.",
  },
  {
    gene_symbol: "SSTR2",
    name: "Somatostatin receptor type 2",
    uniprot_id: "P30874",
    pathway_slug: "sstr2-somatostatin-vulnerability",
    target_type: "direct",
    description:
      "Gi-coupled G protein-coupled receptor for somatostatin and synthetic analogues. Highly expressed in SDH-deficient pheochromocytoma and paraganglioma; full agonist activation (BIM-23120) selectively suppresses proliferation and induces apoptosis in SDHB-deficient versus wild-type cells (PMID 41928014). High SSTR2 expression in SDH-deficient PPGL enables targeted peptide receptor radionuclide therapy (PRRT) with 177Lu-DOTATATE, which combines high-affinity SSTR2 binding with intratumoural β-radiation delivery. Partial agonists (cold SSAs: octreotide, lanreotide) bind SSTR2 but do not recapitulate the selective cytotoxicity observed with full agonism or PRRT. Target of Lutathera (177Lu-DOTATATE).",
  },
  {
    gene_symbol: "FASN",
    name: "Fatty acid synthase",
    uniprot_id: "P49327",
    pathway_slug: "de-novo-lipogenesis",
    target_type: "metabolic",
    description:
      "Multifunctional cytoplasmic enzyme catalyzing de novo synthesis of long-chain fatty acids from acetyl-CoA and malonyl-CoA. In SDH-deficient cells, the truncated TCA cycle forces acetyl-CoA generation via reductive carboxylation of glutamine (reverse IDH1/2 reaction: α-KG → isocitrate → citrate; ACLY cleavage: citrate → acetyl-CoA), making FASN the terminal effector of a glutamine-dependent lipid supply route. FASN products also feed mitochondrial fatty acid synthesis (mtFAS), which produces the lipoic acid cofactor required by pyruvate dehydrogenase and α-ketoglutarate dehydrogenase complexes; in cells already compromised at Complex II, additional impairment of mtFAS via FASN inhibition compounds mitochondrial dysfunction. A direct FASN-SDHB synthetic lethal interaction was demonstrated using G28UCM (a FASN KS-domain inhibitor) in SDHB-knockout cell lines: G28UCM impaired FASN activity and mitochondrial fatty acid synthesis more profoundly in SDHB-deficient cells than in WT controls (Rodríguez-Flores et al., Pharmacol Res 2026, PMID 41520938). Primary clinical candidate: denifanstat (TVB-2640).",
  },
  {
    gene_symbol: "MET",
    name: "MET proto-oncogene (hepatocyte growth factor receptor, HGFR)",
    uniprot_id: "P08581",
    pathway_slug: "hif-met-axl-signaling",
    target_type: "downstream",
    description:
      "Receptor tyrosine kinase for hepatocyte growth factor (HGF). MET transcription is directly activated by HIF-1α via canonical hypoxia-response elements (HREs) in the MET promoter — established by Pennacchietti et al. (Cancer Cell 2003, PMID 12726861) as the mechanism by which hypoxia promotes invasive growth. In SDH-deficient tumors, constitutive pseudohypoxic HIF-1α stabilization drives MET overexpression independent of oxygen tension. MET activation by HGF initiates a PI3K/AKT/mTOR → HIF-1α positive-feedback loop that amplifies pseudohypoxic signaling. MET is a primary target of cabozantinib (IC50 ~1.3 nM), which provided ORR 25% and median PFS 16.6 months in metastatic SDH-deficient PPGL (Natalie trial, Lancet Oncol 2024, PMID 38608693; SDHB-enriched cohort up to 50%).",
  },
  {
    gene_symbol: "AXL",
    name: "AXL receptor tyrosine kinase",
    uniprot_id: "P30530",
    pathway_slug: "hif-met-axl-signaling",
    target_type: "downstream",
    description:
      "TAM (TYRO3/AXL/MERTK) family receptor tyrosine kinase activated by the ligand GAS6. AXL is upregulated in pseudohypoxic and immunosuppressive tumor microenvironments downstream of HIF-1α stabilization. AXL signaling promotes tumor cell survival, epithelial-to-mesenchymal transition (EMT), metastasis, and innate immune evasion. In SDH-deficient tumors, constitutive pseudohypoxia creates conditions that elevate AXL expression. AXL is co-inhibited by cabozantinib alongside VEGFR2 and MET, contributing to the drug's multi-pronged activity against the HIF-driven receptor tyrosine kinase landscape in these tumors.",
  },
  {
    gene_symbol: "CD274",
    name: "Programmed death-ligand 1 (PD-L1 / B7-H1)",
    uniprot_id: "Q9NZQ7",
    pathway_slug: "hif-pdl1-checkpoint-evasion",
    target_type: "downstream",
    description:
      "Type I transmembrane protein and ligand of PD-1 (PDCD1). CD274 promoter contains canonical hypoxia-response elements (HREs) directly activated by HIF-1α, making PD-L1 a transcriptional output of the pseudohypoxic program constitutively active in SDH-deficient tumors. Noman et al. (J Exp Med 2014, PMID 24493797) demonstrated that hypoxia, via HIF-1α, drives PD-L1 expression on tumor cells and that PD-L1 upregulation mediates immune evasion in hypoxic tumor microenvironments. In SDH-deficient tumors, constitutive HIF-1α stabilization via succinate-mediated PHD inhibition creates a persistent pseudohypoxic state that continuously drives CD274 transcription. This HIF-driven PD-L1 expression enables tumor cells to engage PD-1 on cytotoxic T cells and suppress anti-tumor immunity — a second immune-evasion mechanism complementary to the succinate-MCT1 and HIF-IDO1 arms (Mechanism 11). Blocked by PD-1 antibodies (pembrolizumab, nivolumab) which prevent PD-L1/PD-1 engagement.",
  },
  {
    gene_symbol: "AKT1",
    name: "AKT serine/threonine kinase 1 (Protein kinase B alpha)",
    uniprot_id: "P31749",
    pathway_slug: "mtor-pi3k-akt",
    target_type: "downstream",
    description:
      "Central serine/threonine kinase in the PI3K/AKT/mTOR axis, activated downstream of receptor tyrosine kinases (IGF1R, MET) that are transcriptionally upregulated by HIF-1α in SDH-deficient pseudohypoxic tumors. AKT is recruited to the plasma membrane via its pleckstrin homology (PH) domain by PIP3 generated by PI3K, then activated by PDK1 (Thr308) and mTORC2 (Ser473). Active AKT phosphorylates TSC2 to release Rheb-GTP and activate mTORC1. Target of capivasertib (Truqap, FDA-approved), which inhibits all three AKT isoforms (AKT1/2/3) via allosteric PH-domain binding, preventing the paradoxical AKT reactivation that limits mTORC1 inhibitor (everolimus) durability in SDH-deficient tumors.",
  },
  {
    gene_symbol: "CDK4",
    name: "Cyclin-dependent kinase 4",
    uniprot_id: "P11802",
    pathway_slug: "cdkn2a-cdk46-cell-cycle",
    target_type: "downstream",
    description:
      "Serine/threonine kinase that, in complex with cyclin D proteins (cyclin D1/D2/D3), phosphorylates RB1 (retinoblastoma protein) at multiple residues to drive the G1→S cell cycle transition. CDK4 (and its paralog CDK6) is physiologically inhibited by p16/INK4A (encoded by CDKN2A), which occupies the CDK4/6 allosteric binding site that cyclin D requires, preventing catalytic activation and keeping RB1 in its growth-suppressive hypophosphorylated state. In SDH-deficient GIST, CIMP-driven promoter hypermethylation silences CDKN2A — identified by Killian et al. (Cancer Discov 2013, PMID 23550148) among ~85,000 hypermethylated CpG sites specific to SDH-deficient GIST (vs ~8,400 in KIT/PDGFRA GIST). Loss of p16/INK4A removes the physiological CDK4/6 brake, enabling constitutive CDK4/6 activity, chronic RB1 hyperphosphorylation, and unrestrained E2F-driven S-phase entry — a cell cycle deregulation downstream of the SDH-CIMP cascade. CDK4/6 inhibitors (palbociclib/Ibrance, ribociclib/Kisqali, abemaciclib/Verzenio) pharmacologically reimpose CDK4/6 inhibition that p16/INK4A silencing ablated, restoring RB1 hypophosphorylation and G1 arrest in RB1-proficient tumor cells.",
  },
  {
    gene_symbol: "ENPP1",
    name: "Ectonucleotide pyrophosphatase/phosphodiesterase 1 (ENPP1/NPC-PDE1α)",
    uniprot_id: "P22413",
    pathway_slug: "cgas-sting-innate-immune",
    target_type: "synthetic_lethal",
    description:
      "Type II transmembrane ectonucleotidase and the dominant extracellular phosphodiesterase responsible for degrading 2'3'-cyclic GMP-AMP (cGAMP) — the immunotransmitter produced by cGAS upon sensing cytosolic double-stranded DNA, including chromatin fragments and micronuclei generated from BRCAness-driven unresolved DSBs in SDH-deficient tumor cells. ENPP1 hydrolyzes cGAMP to 5'-AMP + GMP, terminating its STING-agonist activity before cGAMP can engage STING on surrounding dendritic cells, NK cells, and T cells. Carozza et al. (Cell 2022, PMID 36265508) identified ENPP1 as the primary cGAMP-degrading enzyme in the tumor extracellular matrix and demonstrated that ENPP1 inhibition increases extracellular cGAMP levels, enhances STING signaling in immune cells, increases intratumoral CD8+ T-cell infiltration, and suppresses tumor growth in syngeneic models. ENPP1 inhibition therefore converts the BRCAness-driven cytosolic DNA burden constitutively present in SDH-deficient tumors into a sustained, immune-activating cGAMP signal — complementary to the PD-1/PD-L1 checkpoint arm (pembrolizumab, Mechanism 22) and distinct from the metabolic immune suppression axes (AZD3965/MCT1, epacadostat/IDO1, Mechanism 11). RBS2418 (uzaribat, Riboscience) is the clinical-stage ENPP1 inhibitor in Phase 1/2 evaluation.",
  },
  {
    gene_symbol: "CHEK1",
    name: "Checkpoint kinase 1 (CHK1)",
    uniprot_id: "O14757",
    pathway_slug: "chk1-brcas-replication-checkpoint",
    target_type: "synthetic_lethal",
    description:
      "Serine/threonine kinase and primary effector of the ATR-mediated replication stress response. CHK1 is phosphorylated by ATR at Ser317/Ser345 in response to single-stranded DNA (ssDNA) coated by RPA, which accumulates at stalled replication forks. Activated CHK1 inactivates CDC25A (by phosphorylation → ubiquitin-mediated degradation) to suppress CDK2 activity and arrest S-phase progression, and inactivates CDC25C to prevent premature CDK1 activation and mitotic entry. CHK1 also stabilizes stalled replication forks by limiting new origin firing and promoting fork restart.\n\nIn SDH-deficient tumors, the BRCAness phenotype (Sulkowski et al. Nat Genet 2018, PMID 30013182; Nature 2020, PMID 32494005) — epigenetic HR deficiency driven by succinate-mediated KDM4A/KDM4B inhibition and H3K9me3 accumulation at DSB sites — generates constitutive replication stress from stalled forks that cannot be efficiently repaired by HR. This creates an acute CHK1 dependency: BRCAness-positive SDH-deficient cells must rely on CHK1 to tolerate ongoing replication stress, whereas HR-proficient SDH-intact cells have redundant fork protection mechanisms.\n\nSynthetic lethality rationale: CHK1 inhibition in BRCAness-positive cells causes (1) unscheduled origin firing (origin dormancy is CHK1-regulated), (2) replication catastrophe from collision of active forks with unresolved stalled forks, (3) ssDNA accumulation and RPA exhaustion, and (4) premature mitotic entry of cells with under-replicated DNA → mitotic catastrophe and cell death. This mechanism applies to all BRCAness-positive SDH-deficient tumors, distinct from ceralasertib (ATR inhibitor, Mechanism 13) which is further restricted to the ATRX-null/ALT subset. Prexasertib (LY2606368, Eli Lilly) is the clinical-stage CHK1/CHK2 inhibitor with Phase 2 data in HR-deficient solid tumors.",
  },
  {
    gene_symbol: "TERT",
    name: "Telomerase reverse transcriptase",
    uniprot_id: "O14746",
    pathway_slug: "tert-telomerase-reactivation",
    target_type: "direct",
    description:
      "The catalytic reverse transcriptase subunit of the telomerase holoenzyme (TERT/TERC complex). TERT adds telomeric TTAGGG repeats to chromosome ends using the RNA template component TERC, maintaining replicative capacity in stem cells, germ cells, and cancers. In somatic cells, TERT is silenced; TERT promoter hotspot mutations (C228T/c.-124C>T and C250T/c.-146C>T) create de novo ETS transcription factor binding sites that constitutively reactivate TERT expression, restoring telomerase activity in cancer cells. Batini et al. (Arch Endocrinol Metab 2026, PMID 42155081) identified TERT promoter C228T in 16.7% of SDHB-germline-positive metastatic PPGL — co-occurring exclusively with SDHB pathogenic variants — establishing TERT reactivation as a recurrent genomic alteration in the most malignant SDH-deficient tumor subset. TERT-promoter-mutant tumors depend on active telomerase (telomerase-dependent telomere maintenance), mechanistically distinct from ATRX-null/ALT tumors which use recombination-based, telomerase-independent telomere maintenance. Imetelstat (Rytelo; FDA-approved June 2024 for lower-risk MDS) is a 13-mer thio-phosphoramidate oligonucleotide that binds the TERT active site as a competitive RNA-template antagonist, directly inhibiting telomerase activity.",
  },
  {
    gene_symbol: "SLC6A2",
    name: "Solute carrier family 6 member 2 (Norepinephrine transporter, NET)",
    uniprot_id: "P23975",
    pathway_slug: "mibg-net-targeted-radiation",
    target_type: "direct",
    description:
      "Norepinephrine transporter (NET), encoded by SLC6A2, is a 12-transmembrane Na⁺/Cl⁻-dependent monoamine transporter selectively expressed on sympathetic neurons and chromaffin-lineage cells including pheochromocytoma and paraganglioma. NET mediates norepinephrine reuptake and is the molecular basis for selective MIBG uptake: iobenguane (meta-iodobenzylguanidine) and its astatinated analog [²¹¹At]MABG are structural guanethidine analogs actively transported by NET into catecholamine-storing vesicles, delivering ionizing radiation preferentially to NET-expressing tumor cells. Panobinostat (HDAC inhibitor, already in this engine) upregulates SLC6A2 expression and MIBG uptake in PPGL cells at nanomolar concentrations (Martiniova et al., Endocr Relat Cancer 2011, PMID 21098082), providing a pharmacological handle to enhance MIBG delivery in tumors with low baseline NET expression.",
  },
  {
    gene_symbol: "PRKDC",
    name: "DNA-dependent protein kinase catalytic subunit (DNA-PKcs)",
    uniprot_id: "P78527",
    pathway_slug: "nhej-dnapk-backup-repair",
    target_type: "synthetic_lethal",
    description:
      "Serine/threonine kinase and catalytic subunit of the DNA-PK holoenzyme (DNA-PKcs + Ku70/Ku80 heterodimer). DNA-PKcs is recruited to DNA double-strand break (DSB) ends by the Ku70/Ku80 ring, synapses the DSB ends to initiate the NHEJ repair complex, and phosphorylates multiple substrates including H2AX (γ-H2AX chromatin mark), ARTEMIS nuclease (activating it for 5'/3' overhang processing), and itself (autophosphorylation at Thr2609/Ser2056 regulates complex disassembly). DNA-PKcs coordinates XRCC4-DNA ligase IV-XLF ligation of processed DSB ends to complete NHEJ. In BRCAness-positive HR-deficient SDH-deficient tumors (where succinate-driven KDM4A/KDM4B inhibition constitutively impairs HR: Sulkowski et al. Nat Genet 2018, PMID 30013182; Nature 2020, PMID 32494005), DNA-PKcs-mediated NHEJ becomes the primary DSB repair mechanism. Inhibiting DNA-PKcs with peposertib (M3814) therefore creates synthetic lethality with the BRCAness phenotype — distinct from POLQ inhibition (targets alt-EJ/TMEJ backup) and CHK1 inhibition (targets replication checkpoint, not repair pathway itself).",
  },
  {
    gene_symbol: "STING1",
    name: "Stimulator of interferon genes protein (STING; TMEM173)",
    uniprot_id: "Q86WV6",
    pathway_slug: "cgas-sting-innate-immune",
    target_type: "downstream",
    description:
      "ER-resident transmembrane adaptor protein (also known as TMEM173, MPYS, MITA, ERIS). STING binds cyclic dinucleotides including cGAMP (produced by cGAS upon cytoplasmic dsDNA sensing) and bacterial CDNs, then translocates to the Golgi where it recruits and activates TBK1. TBK1 phosphorylates IRF3, which dimerises and translocates to the nucleus to drive IFN-β and type I interferon-stimulated gene (ISG) transcription. STING also activates NF-κB for pro-inflammatory cytokine expression. In SDH-deficient tumors, the BRCAness phenotype generates chromosomal instability and micronuclei that activate cGAS → STING (Mackenzie et al. Nature 2017, PMID 28738408). Pharmacological STING agonists (ulevostinag/MK-1454; Merck) directly bind and activate STING, bypassing upstream cGAS and amplifying innate immune signaling in the tumour microenvironment. Clinical Phase I/II (NCT03010176) demonstrated dose-dependent STING target engagement (IP-10, IFNγ, IL-6 transient elevation) and manageable tolerability in advanced solid tumors (Harrington et al. Clin Cancer Res 2025, PMID 40499147).",
  },
  {
    gene_symbol: "CXCR4",
    name: "C-X-C chemokine receptor type 4",
    uniprot_id: "P61073",
    pathway_slug: "hif-cxcr4-chemokine-metastasis",
    target_type: "downstream",
    description:
      "G protein-coupled receptor (GPCR) for the CXCL12 (SDF-1) chemokine ligand. CXCR4 expression is transcriptionally regulated by HIF-1α via hypoxia-response elements (HREs) in its promoter, establishing a direct link between pseudohypoxic HIF-1α stabilization and chemokine-directed metastatic behavior. The VHL/HIF→CXCR4 axis was defined by Staller et al. (Nature 2003, PMID 13679920) in VHL-deficient renal cell carcinoma — the same pseudohypoxic HIF-1α stabilization mechanism operative in SDH-deficient tumors. Upon CXCL12 binding, CXCR4 signals through Gαi, Gβγ, and β-arrestin pathways to activate PI3K/AKT, MAPK/ERK, and JAK/STAT3 — promoting chemotactic migration toward CXCL12-rich organ microenvironments (bone marrow stroma, lymph node cortex, lung parenchyma), survival signaling, and proliferation at metastatic sites.\n\nRelevance to SDH-deficient PPGL: SDHB-mutant paraganglioma/pheochromocytoma carries the highest metastatic risk among SDH-deficient tumor types (~30–70% of SDHB-mutant cases develop metastatic disease). Constitutive HIF-1α-driven CXCR4 overexpression (through the SDH→succinate→PHD→HIF-1α pseudohypoxia pathway) may contribute to the characteristic organotropism of metastatic SDHB PPGL toward bone, lymph nodes, and liver — each a CXCL12-rich microenvironment.\n\nDrug target: Plerixafor (AMD3100/Mozobil; Sanofi) is an FDA-approved bicyclam CXCR4 antagonist that competitively inhibits CXCL12 binding and downstream CXCR4 signaling, approved for hematopoietic stem cell mobilization (NCT00186966). Clinical-stage repositioning rationale: CXCR4 antagonism to disrupt CXCL12-driven metastatic chemotaxis in HIF-high, pseudohypoxic SDHB-deficient PPGL.",
  },
  {
    gene_symbol: "FDX1",
    name: "Ferredoxin-1",
    uniprot_id: "Q14213",
    pathway_slug: "cuproptosis-lipoylation-mtfas",
    target_type: "direct",
    description:
      "Mitochondrial ferredoxin-1 (FDX1; UniProt Q14213) is an iron-sulfur [2Fe-2S] electron-transfer protein located in the mitochondrial inner membrane space. FDX1 serves as the proximal electron donor for adrenal steroidogenesis (CYP11A1, CYP11B1) and is required for Fe-S cluster biogenesis. Tsvetkov et al. (Science 2022, PMID 35588000) identified FDX1 as the essential mediator of copper ionophore-induced cuproptosis: FDX1 reduces Cu²⁺ → Cu⁺, and Cu⁺ directly attacks lipoylated TCA cycle proteins — principally DLAT (E2 subunit of pyruvate dehydrogenase) and DLST (E2 subunit of α-ketoglutarate dehydrogenase) — triggering their toxic aggregation and proteotoxic cell death. FDX1 knockdown confers cuproptosis resistance; FDX1 overexpression sensitizes cells.\n\nRelevance to SDH-deficient tumors: SDH loss drives FASN upregulation (Rodríguez-Flores et al. Cancer Res 2026, PMID 41520938), and FASN supplies mtFAS with octanoyl-ACP, the obligate lipoic acid precursor. Elevated lipoic acid biosynthesis in SDH-deficient mitochondria increases the lipoylated DLAT/DLST pool available for FDX1-mediated Cu⁺ attack, mechanistically predicting reduced cuproptosis threshold relative to SDH-intact cells. PPGL may be particularly relevant given high intrinsic FDX1 expression in adrenocortical/chromaffin-origin tissue (adrenal steroidogenesis). FDX1 is a predictive biomarker of cuproptosis sensitivity rather than a conventional pharmacological target; copper ionophores (elesclomol) are the drug class that engages FDX1 catalytic activity to generate cytotoxic Cu⁺.",
  },
  {
    gene_symbol: "ACLY",
    name: "ATP-citrate lyase",
    uniprot_id: "P53396",
    pathway_slug: "reductive-carboxylation",
    target_type: "metabolic",
    description:
      "Cytoplasmic enzyme that cleaves citrate into acetyl-CoA and oxaloacetate, consuming one ATP. ACLY is the obligate gateway converting mitochondrially exported (or reductively carboxylated) citrate into cytoplasmic acetyl-CoA for de novo fatty acid synthesis (FASN/ACC), histone acetylation, and cholesterol biosynthesis.\n\nIn SDH-deficient tumors, ACLY becomes the critical bottleneck of an altered metabolic flow. SDH (Complex II) inactivation truncates the forward TCA cycle at succinate → fumarate, blocking canonical glucose → citrate synthesis. SDH-deficient cells compensate via reductive carboxylation: glutamine → glutamate → α-KG → isocitrate → citrate (reverse IDH2, NADPH-dependent). This reductively generated mitochondrial citrate is exported to the cytoplasm via SLC25A1 and cleaved by ACLY. Mullen et al. (Nature 2012, PMID 22101431) established by 13C isotopic tracing that ETC-deficient cells — including fumarate hydratase-deficient cells (enzyme immediately downstream of SDH) — rely on reductive carboxylation as the dominant citrate source, with ACLY as the committed cleavage step.\n\nBecause SDH-deficient cells cannot access forward-TCA-derived acetyl-CoA, their ACLY activity is non-redundant — it is the primary cytoplasmic acetyl-CoA source for lipid synthesis and proliferative demand. ACLY overexpression correlates with tumor grade in multiple cancer types (Migita et al., Cancer Res 2008, PMID 18922930). Bempedoic acid (ETC-1002/Nexletol), FDA-approved for LDL-lowering, inhibits ACLY via its active CoA thioester metabolite and is the clinical-stage candidate for oncologic ACLY inhibition in SDH-deficient tumors.",
  },
  {
    gene_symbol: "AURKA",
    name: "Aurora kinase A (AURKA; STK15; BTAK)",
    uniprot_id: "O14965",
    pathway_slug: "aurora-kinase-hif-feedback",
    target_type: "direct",
    description:
      "Serine/threonine kinase regulating mitotic entry, centrosome maturation, and bipolar spindle assembly. A nuclear pool of AURKA directly binds HIF1β (ARNT — the constitutively expressed, oxygen-insensitive HIF heterodimer partner) and recruits CBP/p300 coactivators and TFIIB/RNA Pol II to HRE-containing promoters, co-activating HIF target gene transcription under normoxic conditions without requiring HIF1α protein stabilization (Whately et al. Oncogene 2021, PMID 34326467).\n\nIn SDH-deficient tumors, constitutive HIF1α/2α stabilization via succinate-mediated PHD inhibition creates a pseudohypoxic transcriptional dependency. AURKA overexpression adds a reinforcing second axis: while canonical pseudohypoxia acts through HIF1α/2α stabilization, nuclear AURKA acts through the constitutive HIF1β/ARNT subunit, amplifying the same HIF target gene program from a mechanistically independent node. The two axes converge at HRE-containing promoters, making the combined HIF transcriptional output greater than either arm alone.\n\nSecond oncogenic axis relevant to PPGL: AURKA phosphorylates MYCN at Thr58, masking the FBXW7 ubiquitin ligase recognition site and preventing MYCN proteasomal degradation. MYCN stabilization drives aggressive neuroendocrine transcriptional programs; in neural crest-derived PPGL, AURKA inhibition simultaneously abrogates HIF co-activation and MYCN stabilization.\n\nAURKA selectivity: alisertib (MLN8237) achieves >300-fold selectivity for AURKA (IC50 1.2 nM) over AURKB (IC50 396 nM), permitting AURKA-specific targeting without broad mitotic kinase ablation.",
  },
  {
    gene_symbol: "IGF1R",
    name: "Insulin-like growth factor 1 receptor (IGF-1R; CD221)",
    uniprot_id: "P08069",
    pathway_slug: "hif-igf2-igf1r-growth-signaling",
    target_type: "downstream",
    description:
      "Single-pass transmembrane receptor tyrosine kinase (RTK) that binds IGF1 and IGF2 with high affinity, and insulin with lower affinity. Upon ligand binding, IGF1R undergoes conformational change → transautophosphorylation of Tyr1158/Tyr1162/Tyr1163 in the activation loop → full kinase activation → phosphorylation of insulin receptor substrate 1/2 (IRS1/IRS2) → PI3K/AKT/mTOR (survival, growth) and RAS/RAF/MEK/ERK (proliferation) pathway activation.\n\nIn SDH-deficient pseudohypoxic tumours, IGF2 is massively overexpressed through two reinforcing mechanisms: (1) HIF-1α/2α constitutively transcribes IGF2 via HREs in its promoter (same mechanism as VEGF and CAIX); and (2) CIMP-driven methylation of the H19 imprinting control region silences H19, de-repressing the adjacent IGF2 locus and enabling biallelic IGF2 expression (loss of imprinting). The result is an autocrine/paracrine IGF2 loop that constitutively activates IGF1R in SDH-deficient tumour cells.\n\nFounding observation: Nielsen et al. (Endocr Relat Cancer 2015, PMID 26400872) showed IGF2 overexpression in 100% of pheochromocytomas in a 10-PCC cohort, and 85% of adrenocortical carcinomas — both adrenal tumour types with IGF2/H19 locus dysregulation. Methylation of the H19 ICR correlated directly with IGF2 overexpression in PCCs, establishing the epigenetic mechanism.\n\nTherapeutic rationale: IGF1R is the druggable effector of this autocrine loop. Linsitinib (OSI-906; Astellas) is a potent, oral, selective dual IGF1R/IR-A kinase inhibitor (IGF1R IC50 ~35 nM; IR IC50 ~75 nM). It was evaluated in a Phase 3 randomised controlled trial in adrenocortical carcinoma (NCT00924989; Fassnacht et al. Lancet Oncol 2015, PMID 25795408) — an IGF2-overexpressing tumour with an analogous driving mechanism — establishing clinical-grade pharmacology, tolerability, and biomarker data.",
  },
  {
    gene_symbol: "HSP90AA1",
    name: "Heat shock protein HSP 90-alpha (HSP90α)",
    uniprot_id: "P07900",
    pathway_slug: "hsp90-hif-client-chaperone",
    target_type: "direct",
    description:
      "Constitutively expressed cytoplasmic ATP-dependent molecular chaperone that maintains client proteins in stable, functionally competent conformations. HSP90α (encoded by HSP90AA1) is required for folding, stabilization, and activation of ~200 client proteins including kinases (HER2, BCR-ABL, CDK4), transcription factors, and critically HIF-1α and HIF-2α.\n\nHIF-1α is an obligate HSP90 client protein: HSP90 maintains the HIF-1α PAS-B domain in a conformation competent for VHL interaction under normoxia, and in an active transcription-competent conformation under hypoxia. Isaacs et al. demonstrated that HSP90 inhibition disrupts HIF-1α stability via a VHL-independent, proteasome-dependent pathway — distinct from the canonical PHD/VHL oxygen-sensing route. Minet et al. (Biochem Biophys Res Commun 2000, PMID 10930466) established the HSP90-HIF-1α physical interaction, and Katschinski et al. (Cell Physiol Biochem 2004, PMID 15989551) confirmed HSP90α as the dominant chaperone isoform maintaining HIF-1α client stability.\n\nCritical dose-response nuance (Ibrahim et al. Cancer Res 2005, PMID 16322259): low-dose HSP90 inhibition can paradoxically increase HIF-1α protein levels by impairing the VHL binding interface while not achieving the threshold required for proteasomal client routing; high-dose inhibition drives net HIF-1α reduction through a post-translational, proteasome-dependent mechanism. Ganetespib (STA-9090), a second-generation resorcinol-based HSP90 inhibitor, achieves high-affinity HSP90 occupancy (Kd ~1 nM) and demonstrated HIF-1α client degradation at pharmacologically achievable concentrations in preclinical models, without the hepatotoxicity of first-generation benzoquinone ansamycin agents (geldanamycin, 17-AAG).\n\nIn SDH-deficient tumors, constitutive PHD inhibition by accumulated succinate locks HIF-1α/2α in a permanently stabilized, transcriptionally active state — making the HSP90 chaperone machinery that maintains this active pseudohypoxic proteome an obligate survival dependency. NCT01039519 (Phase 2 ganetespib in imatinib-refractory GIST, n=27, completed) is the most direct clinical anchor for HSP90 inhibition in GIST.",
  },
  {
    gene_symbol: "NT5E",
    name: "Ecto-5'-nucleotidase (CD73)",
    uniprot_id: "P21589",
    pathway_slug: "hif-cd73-adenosine-immunosuppression",
    target_type: "downstream",
    description:
      "GPI-anchored cell-surface ectonucleotidase encoded by NT5E that dephosphorylates extracellular AMP to adenosine. The NT5E promoter contains a canonical hypoxia-response element (HRE) directly activated by HIF-1α; Synnestvedt et al. (J Clin Invest 2002, PMID 12370277) established HIF-1α as the transcriptional regulator of CD73 and demonstrated that HIF-1α binding to this site drives NT5E transcription under hypoxic conditions via luciferase reporter and antisense-oligonucleotide experiments. Samanta et al. (PNAS 2018, PMID 29367423) extended this finding to cancer cells, showing HIF-1α co-induces CD73, CD47, and PD-L1 in tumor cells — establishing CD73 induction as part of the canonical HIF-1α immunosuppressive transcriptional program. In SDH-deficient tumors, constitutive PHD inhibition by accumulated succinate locks HIF-1α in a permanently active state, making NT5E/CD73 upregulation constitutive and oxygen-independent. Elevated CD73 enzymatic activity increases extracellular adenosine, which suppresses effector T-cell and NK-cell activity via A2A/A2B receptor signaling. Pharmacological target of oleclumab (MEDI9447), an anti-CD73 IgG1 monoclonal antibody that blocks CD73 enzymatic activity.",
  },
  {
    gene_symbol: "MTHFD2",
    name: "Bifunctional methylenetetrahydrofolate dehydrogenase/cyclohydrolase, mitochondrial (MTHFD2)",
    uniprot_id: "P13995",
    pathway_slug: "one-carbon-folate-nucleotide-synthesis",
    target_type: "metabolic",
    description:
      "Mitochondrial NAD⁺-dependent bifunctional enzyme that catalyzes two sequential reactions of the mitochondrial one-carbon folate cycle: (1) oxidation of 5,10-methylene-THF to 5,10-methenyl-THF (methylenetetrahydrofolate dehydrogenase activity, EC 1.5.1.15); (2) hydrolysis of 5,10-methenyl-THF to 10-formyl-THF (cyclohydrolase activity, EC 3.5.4.9). These reactions generate 10-formyl-THF, the folate cofactor required by GART and ATIC for de novo purine synthesis, and feed back 5,10-methylene-THF to TYMS for thymidylate synthesis. MTHFD2 is the rate-limiting enzyme of the mitochondrial one-carbon cycle and is broadly overexpressed in cancer relative to normal adult tissues (Nilsson et al. Nat Commun 2014; TCGA pan-cancer atlas), making it a validated metabolic oncology target.\n\nIn SDH-deficient cells, the mechanistic case for MTHFD2 dependency arises from two convergent routes: (1) TCA truncation depletes the OAA/aspartate pool, limiting aspartate availability for pyrimidine synthesis (CAD); (2) accumulated succinate directly inhibits ATCase (the CAD complex), the first committed enzyme of de novo pyrimidine synthesis — established by Hart et al. (2025, PMID 42082831). The combined nucleotide stress activates the Integrated Stress Response (ISR) via GCN2 or HRI kinases (eIF2α phosphorylation → ATF4 selective translation), and ATF4 transcriptionally upregulates MTHFD2 as a compensatory one-carbon adaptation. Inhibiting MTHFD2 collapses this compensatory pathway and simultaneously depletes both purine and thymidylate branches, compounding the nucleotide depletion already imposed by SDH loss.\n\nCorrection (2026-10-07): the former LY3410738 pairing was incorrect. LY3410738 is a mutant IDH1/IDH2 inhibitor (PMID 41026608; NCT04521686), not an MTHFD2/MTHFD1L inhibitor. No replacement drug was verified. The SDH-specific dependency proposed above remains an unvalidated hypothesis.",
  },
  {
    gene_symbol: "CDK9",
    name: "Cyclin-dependent kinase 9 (CDK9; P-TEFb catalytic subunit)",
    uniprot_id: "P50750",
    pathway_slug: "cdk9-super-enhancer-elongation",
    target_type: "synthetic_lethal",
    description:
      "Serine/threonine kinase that functions as the catalytic subunit of the Positive Transcription Elongation Factor b (P-TEFb) complex (CDK9 + Cyclin T1/T2). CDK9 phosphorylates Ser2 of the heptapeptide repeat (Y₁S₂P₃T₄S₅P₆S₇) in the C-terminal domain (CTD) of the largest subunit of RNA polymerase II (RPB1), releasing Pol II from promoter-proximal pausing imposed by the DSIF (SPT4/SPT5) and NELF (negative elongation factor) complexes. This pause release is the rate-limiting step in productive transcriptional elongation through gene bodies, making CDK9 a master regulator of mRNA synthesis for genes whose expression depends on releasing paused Pol II.\n\nAt super-enhancers — densely clustered genomic regions marked by high H3K27ac occupancy, large Mediator co-activator condensates, and multiple transcription factor binding sites — P-TEFb/CDK9 is the obligate elongation kinase. BRD4 binds acetylated H3K27 at super-enhancers via its bromodomains and directly recruits P-TEFb/CDK9 via an interaction domain on Cyclin T1. Consequently, super-enhancer-driven oncogenes are disproportionately dependent on CDK9 activity relative to constitutively expressed housekeeping genes, which are driven by smaller enhancers with lower Pol II pausing indices.\n\nRelevance to SDH-deficient GIST: Merriam et al. (Nat Med 2026, PMID 42191879) directly established that SDH loss in GIST drives CIMP-dependent methylation of CTCF insulator sequences, disrupting chromatin boundaries and enabling formation of an ectopic FGF3/FGF4 super-enhancer that is absent in KIT/PDGFRA-mutant GIST. This SDH-deficient-GIST-specific super-enhancer activates FGF3/FGF4 transcription at high levels, representing a defined oncogenic output of the CIMP-driven chromatin remodeling. CDK9 is the downstream kinase required for elongation of all Pol II paused at this ectopic super-enhancer's driven genes — an SDH-deficient-GIST-selective transcriptional dependency not present in the SDH-intact KIT/PDGFRA-mutant GIST subtype.\n\nPharmacological targeting: KB-0742 (Kronos Bio) is a highly selective CDK9 inhibitor that completed a Phase 1 trial (NCT04718675) in relapsed/refractory AML/MDS, establishing clinical pharmacology and tolerability. CDK9 inhibition with KB-0742 selectively downregulates high-output super-enhancer-driven genes (including MCL1, MYC) while sparing housekeeping gene transcription — the mechanistic basis for a therapeutic window in tumors with super-enhancer-dependent transcriptional programs, such as SDH-deficient GIST.",
  },
  {
    gene_symbol: "EP300",
    name: "Histone acetyltransferase p300",
    uniprot_id: "Q09472",
    pathway_slug: "cbp-p300-hat-coactivator",
    target_type: "downstream",
    description:
      "p300 (encoded by EP300; UniProt Q09472) is a multidomain transcriptional co-activator and histone acetyltransferase (HAT). Its bromodomain binds acetylated lysine residues on histones and transcription factors; its KIX domain docks transactivation domains including the HIF-1α/2α C-TAD; its HAT domain transfers the acetyl group from acetyl-CoA onto histone H3K18 and H3K27, creating H3K27ac — the canonical active enhancer mark. The CBP paralogue (CREBBP; encoded by CREBBP/CBP) shares >60% sequence identity with p300 and is functionally redundant in the HIF co-activation context; both are grouped under the 'CBP/p300' druggable node.\n\nRelevance to SDH-deficient tumors: HIF-1α/2α require CBP/p300 as obligate co-activators to activate transcription at hypoxia-response elements (HREs). Arany et al. (PNAS 1996, PMID 8917528) established the direct physical interaction between the HIF-1α C-TAD (residues 813–826) and the CH1/cysteine-histidine-rich domain of CBP/p300. In SDH-deficient pseudohypoxic tumors, constitutive PHD inhibition by accumulated succinate locks HIF-1α/2α in their active conformations, creating chronic CBP/p300 co-activator dependency for HIF target gene transcription.\n\nMerriam et al. (Nat Med 2026, PMID 42191879) demonstrated in SDH-deficient GIST that succinate-driven CIMP disrupts CTCF insulator elements flanking the FGF3/FGF4 locus, creating ectopic super-enhancers. Super-enhancers are defined by their high H3K27ac density — directly produced by p300/CBP HAT activity at these loci. CBP/p300 therefore writes the histone acetylation code that maintains the GIST super-enhancer program. This makes p300 not merely a HIF co-activator but an active chromatin-remodeling enzyme at ectopic super-enhancers specific to SDH-deficient tumors.\n\nDruggable node: CCS1477 (inobrodib; CellCentric/Ono Pharmaceutical) is a selective p300/CBP bromodomain inhibitor that competitively displaces acetylated-lysine binding and prevents CBP/p300 co-activator recruitment to HIF-α C-TAD. Bromodomain inhibition is mechanistically distinct from HAT catalytic domain inhibition (A-485) and from BRD4/BET bromodomain inhibitors (targeting the H3K27ac reader, not writer). CCS1477 is in Phase 1/2 clinical development (NCT04068597; Phase 1b/2 in haematological malignancies and prostate cancer) with tolerability data established.",
  },
  {
    gene_symbol: "CA9",
    name: "Carbonic anhydrase IX (CAIX)",
    uniprot_id: "Q16790",
    pathway_slug: "hif-ca9-ph-regulation",
    target_type: "downstream",
    description:
      "Transmembrane zinc metalloenzyme (UniProt Q16790) encoded by the CA9 gene at chr9p13.3. CA9 has an extracellular catalytic domain that converts CO₂ + H₂O → H⁺ + HCO₃⁻, an intracellular proteoglycan-like domain, and a single transmembrane anchor. The CA9 gene contains a HIF-1-dependent hypoxia-response element (HRE) in its minimal promoter; Wykoff et al. (Cancer Res 2000, PMID 11156414) demonstrated that CA9 is among the most tightly HIF-1-regulated genes — in VHL-deficient renal carcinoma cells (constitutive HIF-1α), CA9 is constitutively upregulated independent of oxygen levels, and this VHL/HIF regulation was recapitulated in a variety of non-VHL tumour lines under hypoxia. In SDH-deficient tumours, the same PHD inhibition mechanism that drives VHL-independent HIF-1α/2α stabilisation (succinate → PHD2/PHD3 inhibition) constitutively drives CA9 expression, making CA9 a bystander reporter of the pseudohypoxic HIF-α activation state and a functional contributor to tumour pH dysregulation. CAIX membranous staining correlates with the pseudohypoxic (cluster 1) subset of PPGLs (Mete et al. Am J Surg Pathol 2021, PMID 33826547), confirming constitutive CA9 expression in SDHx/VHL-related neuroendocrine tumours. SLC-0111 (WBI-5111) is a potent, selective, orally bioavailable small-molecule inhibitor of CA9 and CA12 (two of the four transmembrane carbonic anhydrase isoforms), with >100-fold selectivity over cytosolic CA1 and CA2, that completed Phase 1 clinical testing in solid tumours (NCT02215850).",
  },
  {
    gene_symbol: "LAG3",
    name: "Lymphocyte Activation Gene 3 Protein",
    uniprot_id: "P18627",
    pathway_slug: "succinate-lag3-exhaustion",
    target_type: "downstream",
    description:
      "LAG-3 (Lymphocyte Activation Gene 3; UniProt P18627) is a type I transmembrane protein structurally homologous to CD4, expressed predominantly on activated and exhausted CD8⁺ cytotoxic T cells, CD4⁺ helper T cells, NK cells, and plasmacytoid dendritic cells. Its extracellular domain binds MHC class II molecules (on antigen-presenting cells and tumor cells expressing MHC-II) with approximately 100-fold higher affinity than CD4, delivering a potent co-inhibitory signal that suppresses T-cell proliferation, cytokine production, and cytolytic function. LAG-3 is a hallmark marker of the T-cell exhaustion program: co-expression of LAG-3 with PD-1 and TIM-3 defines the most functionally impaired tumor-infiltrating lymphocyte (TIL) subset.\n\nRelevance to SDH-deficient tumors — succinate-driven exhaustion axis: Gudgeon et al. (Cell Rep 2022, PMID 35977513) demonstrated that extracellular succinate directly suppresses CD8⁺ T-cell cytolytic function in vitro and in the TME, establishing succinate as an immunosuppressive oncometabolite in addition to its epigenetic (TET/KDM4 inhibition) roles. Pfefer T et al. (Immunol Lett 2026 review, PMID 41724335) extended this mechanism, reporting that succinate promotes T-cell exhaustion in the tumor microenvironment — a process generally linked to co-inhibitory checkpoint receptor expression (LAG-3 upregulation here is inferred, not shown by the cited work). In SDH-deficient tumors, constitutive succinate overproduction from the blocked ETC complex II creates a persistent, high-succinate TME, potentially sustaining chronic T-cell exhaustion and LAG-3 upregulation.\n\nRelatlimab (BMS-986016) is a fully human IgG4 anti-LAG-3 monoclonal antibody developed by Bristol-Myers Squibb. It blocks LAG-3/MHC-II interactions, relieving the co-inhibitory brake on exhausted TILs. Opdualag (relatlimab 160 mg + nivolumab 480 mg, fixed-dose combination) was FDA-approved in March 2022 for unresectable or metastatic melanoma based on the RELATIVITY-047 trial (NCT03470922), becoming the first LAG-3 checkpoint inhibitor to receive regulatory approval. The RELATIVITY-047 data (Tawbi HA et al., NEJM 2022) demonstrated a significant progression-free survival benefit of dual LAG-3 + PD-1 blockade over PD-1 monotherapy, establishing that LAG-3 is a clinically validated non-redundant checkpoint target alongside PD-1.",
  },
  {
    gene_symbol: "CD47",
    name: "Integrin-Associated Protein (CD47; IAP)",
    uniprot_id: "Q08722",
    pathway_slug: "hif-cd47-phagocytosis-evasion",
    target_type: "downstream",
    description:
      "CD47 (Cluster of Differentiation 47; also known as Integrin-Associated Protein, IAP; UniProt Q08722) is a ubiquitously expressed 5-pass transmembrane protein encoded by the CD47 gene at chr3q13.1-q13.2. CD47 serves as the ligand for SIRPα (Signal Regulatory Protein alpha; SIRPA/CD172a), an ITIM-bearing inhibitory receptor expressed on macrophages, neutrophils, monocytes, and dendritic cells. CD47-SIRPα ligation delivers a 'don't eat me' signal that suppresses myeloid-cell phagocytosis: SIRPα ITIM phosphorylation recruits SHP-1 and SHP-2 phosphatases, which dephosphorylate and inactivate myosin IIA — a motor protein required for phagosome formation and cytoskeletal reorganization during engulfment. Tumour cells exploit this axis to evade phagocytosis by tumour-associated macrophages (TAMs) and neutrophils.\n\nRelevance to SDH-deficient tumours — HIF-driven CD47 overexpression: Samanta et al. (PNAS 2018, PMID 29367423) reported, in chemotherapy-enriched triple-negative breast cancer cells (a non-SDH model), that HIF-1α simultaneously co-induces CD47, CD73, and PD-L1 on cancer cells under hypoxia via direct HRE-driven transcriptional activation. The CD47 gene contains a canonical HIF-1α-responsive hypoxia response element (HRE) in its promoter; in tumour cells under hypoxia, HIF-1α binding to this HRE directly drives CD47 transcription, dramatically upregulating the 'don't eat me' signal and suppressing macrophage phagocytosis. In SDH-deficient tumours, where succinate-driven PHD2/PHD3 inhibition creates constitutive, oxygen-independent HIF-1α/2α stabilisation (pseudohypoxia), CD47 is predicted to be constitutively overexpressed via this same HRE — creating a permanent, tumour-cell-intrinsic phagocytosis-evasion signal independent of the local oxygen concentration.\n\nThis represents the first macrophage phagocytosis-checkpoint mechanism described for SDH-deficient tumours. It is mechanistically distinct from all T-cell checkpoint axes in the engine (PD-1/PD-L1, LAG-3) and from metabolic T-cell suppression axes (succinate direct suppression, adenosine/CD73/ADORA2A, IDO1/kynurenine). Magrolimab (Hu5F9-G4; Gilead) is an investigational anti-CD47 IgG4 monoclonal antibody (Gilead stopped the Phase 3 ENHANCE-3 AML study for futility and the FDA placed a clinical hold on magrolimab AML/MDS studies in February 2024) that blocks CD47-SIRPα interactions, permitting macrophage-mediated phagocytosis of tumour cells; Phase 1b solid tumour data are available from NCT02216409.",
  },
  {
    gene_symbol: "ADORA2A",
    name: "Adenosine A2A receptor (A2AR)",
    uniprot_id: "P29274",
    pathway_slug: "hif-cd73-adenosine-immunosuppression",
    target_type: "downstream",
    description:
      "ADORA2A (UniProt P29274) encodes the adenosine A2A receptor, a Gs-coupled G-protein-coupled receptor (GPCR) expressed at high density on CD8⁺ cytotoxic T cells, CD4⁺ helper T cells, NK cells, and regulatory T cells (Tregs). Adenosine binding to ADORA2A activates Gs → adenylyl cyclase → elevated intracellular cAMP → protein kinase A (PKA) activation → phosphorylation of CREB and suppression of NF-κB/AP-1-driven effector transcription → reduced IFN-γ, perforin, and granzyme B production; impaired TCR signaling; and blunted cytotoxic T-cell killing. Simultaneously, ADORA2A signaling on Tregs potentiates FoxP3+ Treg immunosuppressive function. In the tumor microenvironment (TME), this constitutes a major adenosine-mediated T-cell exhaustion checkpoint.\n\nIn SDH-deficient tumors, the SDH loss → succinate accumulation → PHD inhibition → constitutive HIF-1α stabilization → HIF-1α transcriptional activation of NT5E (CD73) → elevated tumor-surface CD73 enzymatic activity → AMP→adenosine conversion → elevated extracellular adenosine → ADORA2A engagement on infiltrating T cells creates a constitutive, pseudohypoxia-driven adenosine immunosuppression loop. This loop operates downstream of the HIF→CD73 axis (Mechanism 42; supported in non-SDH models only); CD73 blockade (oleclumab) targets the upstream enzyme that makes adenosine, while ADORA2A blockade targets the receptor that transduces the adenosine signal on T-cells — two mechanistically distinct points of therapeutic intervention in the same pathway.\n\nEtrumadenant (AB928; Arcus Biosciences) is a potent, orally bioavailable dual ADORA2A/ADORA2B antagonist that directly blocks adenosine receptor signaling on immune cells. It does not reduce adenosine production (as oleclumab does) but prevents the immunosuppressive cAMP response in T-cells and NK cells regardless of extracellular adenosine concentration — a mechanistically complementary and potentially combinable intervention. Phase 1 first-in-human data (NCT03629756; multiple solid tumors; n=48; completed) and Phase 2 activity (NCT04262856; NSCLC; n=151; completed) establish clinical pharmacology and tolerability.",
  },
  {
    gene_symbol: "CTLA4",
    name: "Cytotoxic T-lymphocyte antigen 4 (CTLA-4; CD152)",
    uniprot_id: "P16410",
    pathway_slug: "ido1-kynurenine-treg-ctla4",
    target_type: "downstream",
    description:
      "SDH applicability is hypothetical. PMID 42230482 is Zhou et al.'s 2026 review of metastatic PPGL multi-omics, including aberrant kynurenine metabolism and immunosuppression, not primary confirmation of HIF-driven IDO1 overexpression or a CTLA-4/Treg dependency in SDHB tumors. The proposed SDH -> kynurenine -> Treg -> CTLA-4 chain needs direct validation. Ipilimumab blocks CTLA-4 interactions with CD80/CD86, augmenting T-cell activation; reduced Treg function may contribute (Yervoy prescribing information). Fc-dependent Treg depletion is supported in human-Fc-receptor mouse models (Arce Vargas et al., PMID 29576375), but human tumor studies found no significant FOXP3+ Treg depletion (Sharma et al., PMID 30054281). It must not be described as a proven dominant human mechanism or demonstrated in SDH-deficient tumors. DART (NCT02834013) includes GIST and pheochromocytoma/paraganglioma cohorts, but histology-based eligibility is not a dedicated SDH-deficient cohort or proof of benefit in that molecular subgroup. Final overall DART results are Patel et al., 2026, PMID 41997295; combination outcomes do not establish ipilimumab monotherapy efficacy.",

  },
  {
    gene_symbol: "TIGIT",
    name: "T-cell immunoreceptor with Ig and ITIM domains",
    uniprot_id: "Q495A1",
    pathway_slug: "hif-cd155-tigit-exhaustion",
    target_type: "downstream",
    description: "TIGIT is the direct target of tiragolumab; CD155/PVR is its ligand, not the antibody target. The TIGIT-tiragolumab complex and UniProt identity are documented by RCSB 8JEO. Unvalidated SDH research hypothesis: succinate-associated pseudohypoxia might alter CD155/PVR expression and TIGIT checkpoint activity. Neither this chain nor selective benefit from TIGIT blockade is established in SDH-deficient cancers by the sources reviewed. No SDH-specific tiragolumab result was verified in this review. This is a research lead, not a treatment recommendation. Eskandari et al. (PMID 42160101, Effect of HIF-1\u03b1 and LDHA Blockade on Gene Expression of Tumor Immune Evasion in Myeloid Leukemia Cell Lines) treated HL-60 and K-562 leukemia cells with silibinin or sodium oxamate for 48 hours. Silibinin reduced CD155 mRNA in HL-60 but not K-562; sodium oxamate did not significantly change CD155 expression. The authors call these pharmacologically induced associations, not direct evidence of HIF-1\u03b1 or LDHA pathway blockade. They do not establish CD155 protein changes, immune-cell function, direct HIF-promoter binding or an SDH-specific dependency. Completed Phase 3 SKYSCRAPER-01 (NCT04294810) tested tiragolumab plus atezolizumab against placebo plus atezolizumab in previously untreated PD-L1-high advanced NSCLC. The final publication (PMID 42507968, J Clin Oncol 2026) reported no statistically significant progression-free or overall survival benefit under the study criteria. Combination results do not establish tiragolumab monotherapy benefit or SDH-specific efficacy. Sources: https://pubmed.ncbi.nlm.nih.gov/42160101/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13535869/ ; https://pubmed.ncbi.nlm.nih.gov/42507968/ ; https://clinicaltrials.gov/study/NCT04294810 ; https://www.rcsb.org/structure/8JEO ; https://db.antibodysociety.org/db0/1038 .",
  },
  {
    gene_symbol: "TXNRD1",
    name: "Thioredoxin reductase 1 (cytoplasmic)",
    uniprot_id: "P35354",
    pathway_slug: "sdhb-ros-txnrd1-antioxidant",
    target_type: "downstream",
    description:
      "Cytoplasmic selenoprotein that regenerates reduced thioredoxin (TXN) from its oxidised form using NADPH, sustaining the peroxiredoxin (PRDX) hydrogen peroxide scavenging system. NRF2 transcriptionally activates TXNRD1 via antioxidant response elements (AREs) in its promoter. In SDHB/C/D-deficient cells with elevated baseline ROS (PMID 17967865) and activated NRF2, TXNRD1 expression is predicted to be constitutively elevated, creating heightened dependency on TXNRD1 for redox homeostasis. Auranofin (Ridaura) inhibits TXNRD1 by forming a covalent adduct with the penultimate selenocysteine (Sec498) in the enzyme's C-terminal CX\u2082SecG active site, accumulating oxidised TXN and collapsing the peroxiredoxin-thioredoxin ROS-scavenging axis.",
  },
  {
    gene_symbol: "DNMT1",
    name: "DNA methyltransferase 1",
    uniprot_id: "P26358",
    pathway_slug: "succinate-tet-cimp-dnmt",
    target_type: "downstream",
    description:
      "DNMT1 is the principal maintenance DNA methyltransferase, responsible for copying parental CpG methylation patterns to daughter strands during replication. In SDH-deficient tumours, succinate-mediated competitive inhibition of TET2/TET3 (2-OG-dependent demethylases) suppresses active DNA demethylation, allowing DNMT1 to act unopposed and perpetuate CpG island hypermethylation (CIMP) through successive cell cycles. Decitabine (5-aza-2'-deoxycytidine; Dacogen; FDA-approved for MDS/AML) is incorporated into DNA during S-phase as a false substrate, trapping DNMT1 in a covalent adduct, depleting functional enzyme, and allowing passive demethylation over subsequent divisions. Letouz\u00e9 et al. (Cancer Cell 2013, PMID 23707781) demonstrated directly that decitabine treatment reversed the SDH-deficiency-driven migratory phenotype in SDH-deficient mouse chromaffin cells.",
  },
  {
    gene_symbol: "SLC7A11",
    name: "Cystine-glutamate transporter (xCT; system Xc- light chain)",
    uniprot_id: "Q9UPY5",
    pathway_slug: "sdh-coq-ferroptosis-sensitization",
    target_type: "downstream",
    description:
      "SLC7A11 (xCT; UniProt Q9UPY5) is the light chain of the heterodimeric system Xc- cystine-glutamate antiporter (paired with SLC3A2/4F2hc). It mediates electroneutral 1:1 exchange of extracellular cystine for intracellular glutamate, providing the rate-limiting cysteine supply for reduced glutathione (GSH) biosynthesis. GSH is the essential co-substrate for GPX4 (glutathione peroxidase 4), the sole enzymatic reducer of phospholipid hydroperoxides \u2014 the defining step in ferroptosis prevention. SLC7A11 inhibition (by sulfasalazine, erastin, or IKE) blocks cystine import \u2192 depletes intracellular cysteine \u2192 impairs GSH synthesis \u2192 GPX4 cannot reduce lipid hydroperoxides \u2192 lipid peroxide accumulation \u2192 iron-dependent ferroptotic cell death.\n\nIn SDH-deficient tumours, the CoQ-ubiquinol radical-trapping arm of lipid ROS defence is constitutively impaired (SDH cannot reduce CoQ \u2192 less ubiquinol on membranes; Jain C et al., Cell Metab 2026, PMID 42202783), forcing cells to rely on the SLC7A11/GSH/GPX4 axis as their primary lipid ROS defence. This creates a therapeutic dependency: SLC7A11 inhibition removes the compensatory defence in cells whose CoQ-mediated protection is already absent due to SDH loss.",
  },
  {
    gene_symbol: "WEE1",
    name: "Wee1 G2 checkpoint kinase",
    uniprot_id: "P30291",
    pathway_slug: "sdh-brcaness-wee1-g2m-checkpoint",
    target_type: "downstream",
    description:
      "WEE1 (Wee1 G2 checkpoint kinase; UniProt P30291) is the serine/threonine kinase responsible for phosphorylating and thereby inactivating CDK1 (cyclin-dependent kinase 1) at Tyr15. This inhibitory phosphorylation is the primary molecular gate of the G2/M checkpoint: it prevents CDK1-Cyclin B from activating until DNA damage repair is complete, ensuring cells do not enter mitosis with unrepaired double-strand breaks (DSBs). In HR-deficient (BRCAness) cells — including SDH-deficient tumours where succinate-mediated KDM4A/B inhibition blocks HR repair (Guo et al., Endocr Relat Cancer 2026, PMID 41711310) — WEE1 maintains the G2/M checkpoint for longer than in HR-proficient cells because DSBs remain unrepaired. This extended WEE1-dependent delay becomes a critical survival dependency: without it, HR-deficient cells would enter mitosis before any available repair can occur, triggering mitotic catastrophe and apoptosis. WEE1 inhibition by adavosertib (AZD1775) eliminates this checkpoint, selectively killing BRCAness cells that cannot repair DSBs rapidly enough once the G2/M gate is removed.",
  },
  {
    gene_symbol: "SLC1A5",
    name: "Neutral amino acid transporter B(0) (ASCT2; glutamine importer)",
    uniprot_id: "Q15758",
    pathway_slug: "glutamine-dependency",
    target_type: "downstream",
    description:
      "SLC1A5 (ASCT2; Alanine-Serine-Cysteine Transporter 2; UniProt Q15758) is a Na\u207a-coupled neutral amino acid exchanger on the plasma membrane that serves as the primary glutamine importer in most solid tumour cells. In SDH-deficient tumours, SLC1A5 is mechanistically upstream of GLS1 (the telaglenastat target in this engine): it controls glutamine entry into the cell before GLS1 can act on it. SDH loss truncates the TCA cycle at the succinate \u2192 fumarate step, forcing reductive carboxylation of glutamine as the dominant route to cytoplasmic acetyl-CoA and lipid precursors \u2014 a pathway whose first step is glutamine import via SLC1A5. This metabolic bottleneck was established by Mullen et al. (Nature 2012, PMID 22101431) in ETC-deficient cell lines and provides the foundational anchor for the glutamine-dependency pathway in this engine.\n\nCritical 2026 finding: Wei et al. (Cancer Sci 2026, PMID 42460777, DOI 10.1111/cas.70437) demonstrated in prostate cancer models that SLC1A5/ASCT2 inhibition (using the research compound V-9302) induces ROS accumulation \u2192 NRF2 nuclear translocation \u2192 transcriptional upregulation of SLC7A11/xCT as an adaptive survival mechanism. This NRF2-driven SLC7A11 compensation is especially relevant in SDHB/C/D-deficient tumours, which already have constitutively elevated NRF2 activity driven by normoxic ROS (Guzy et al. Mol Cell Biol 2008, PMID 17967865). The upshot is a predictable combination vulnerability: SLC1A5 inhibition + SLC7A11 inhibition (sulfasalazine, already in this engine, Mechanism 59) synergistically suppresses cell viability by blocking both the glutamine supply and the adaptive xCT compensatory arm.\n\nNo clinical-stage SLC1A5 inhibitor is available as of October 2026. V-9302 is a research tool compound only, not FDA-approved and without a verified clinical trial. This target entry is documented as a research lead with a well-grounded mechanistic rationale, prepared for future drug addition if a clinical-stage SLC1A5 inhibitor enters development.",
  },
  {
    gene_symbol: "TGFBR1",
    uniprot_id: "P36897",
    name: "TGF-beta receptor type-1 (ALK5)",
    pathway_slug: "hif-furin-tgfbeta-immunosuppression",
    target_type: "downstream",
    description:
      "TGFBR1 (TGF-β receptor type I; ALK5; UniProt P36897) is a transmembrane serine/threonine kinase receptor that, when bound by active TGF-β1 in complex with TGFBR2, is transphosphorylated and in turn phosphorylates the intracellular signalling mediators SMAD2 and SMAD3. Phospho-SMAD2/3 heterodimerises with SMAD4 and translocates to the nucleus to drive transcription of immune-exclusion and stromal-remodelling genes. In SDH-deficient pseudohypoxic tumours, the pathway is constitutively primed by HIF-1α-driven furin overexpression: furin proteolytically activates latent pro-TGF-β1 to active TGF-β1 (McMahon et al., J Biol Chem 2005, PMID 15611046), creating a constitutive TGFBR1/SMAD2/3 signalling loop. Galunisertib (LY2157299) is a selective, ATP-competitive TGFBR1 kinase inhibitor (IC₅₀ ~56 nM) that blocks SMAD2/3 phosphorylation and abrogates the entire downstream immune-exclusion programme. Completed Phase 2 clinical trials in hepatocellular carcinoma (NCT01246986) and glioblastoma (NCT01722825) established tolerability and target engagement, using an intermittent 2-week on / 2-week off schedule to manage a class-related cardiac safety signal associated with continuous dosing.",
  },
  {
    gene_symbol: "JAK1",
    uniprot_id: "P23458",
    name: "Tyrosine-protein kinase JAK1",
    pathway_slug: "ppgl-il6-jak-stat3-hif-amplification",
    target_type: "downstream",
    description:
      "JAK1 (Janus kinase 1; UniProt P23458) is a receptor-associated non-receptor tyrosine kinase constitutively bound to the cytoplasmic domain of IL-6 receptor family members (gp130/IL6ST) and interferon receptors. Upon IL-6 binding to the IL-6R/gp130 complex, JAK1 transphosphorylates JAK2 and phosphorylates gp130 Tyr residues, creating docking sites for STAT3 SH2 domains → JAK1 phosphorylates STAT3 at Tyr705 → STAT3 dimerises, translocates to the nucleus, and drives transcription of HIF-1α, VEGF, Mcl-1, Cyclin D1, and other oncogenic targets. Xu et al. (Oncogene 2005, PMID 16007214) established that STAT3 is required for HIF-1α expression, creating a feedforward loop in IL-6-secreting PPGL: SDH loss → pseudohypoxia → IL-6 secretion → JAK1 → STAT3 → more HIF-1α mRNA. Ruxolitinib (Jakafi; Incyte) is a competitive ATP-site JAK1/JAK2 inhibitor (IC₅₀ ~3.3 nM JAK1) that blocks STAT3 phosphorylation; FDA-approved for myelofibrosis, polycythemia vera, and GVHD.",
  },
  {
    gene_symbol: "SLC2A1",
    name: "Solute carrier family 2, member 1 (GLUT1; glucose transporter type 1)",
    uniprot_id: "P11166",
    pathway_slug: "hif-glut1-glucose-transport",
    target_type: "downstream",
    description:
      "SLC2A1 (GLUT1; Glucose Transporter 1; UniProt P11166) is the ubiquitously expressed facilitative glucose transporter responsible for basal glucose uptake across the plasma membrane. In SDH-deficient tumours, SLC2A1/GLUT1 is constitutively over-expressed through canonical HIF-1α transcriptional activation: HIF-1α binds hypoxia-response elements (HREs) in the SLC2A1 promoter and drives high-level GLUT1 expression regardless of oxygen availability (Ebert BL, Firth JD & Ratcliffe PJ, J Biol Chem 1995, PMID 7493931; the Glut-1 enhancer's hypoxia response is mediated by a functionally critical HIF-1 binding site, a regulation since extended to solid tumours). SDH loss truncates the TCA cycle at succinate → fumarate, forcing cells into Warburg metabolism (anaerobic glycolysis) as the dominant ATP-generating route. With OXPHOS inoperative, GLUT1-mediated glucose import becomes rate-limiting for survival — SDH-deficient tumours cannot fall back to oxidative phosphorylation when glucose supply is restricted, a rescue route available to normal cells. GLUT1 over-expression in SDH-deficient GIST and PPGL is well-established in pathology practice as an IHC marker of the pseudohypoxic state (alongside CAIX and SDHB loss itself).\n\nKL-11743 (Kadmon Corporation) is a potent, orally bioavailable, glucose-competitive inhibitor of class I glucose transporters (GLUT1 IC₅₀ ~115 nM; GLUT1-4 range 68-137 nM). It is preclinical only, with no registered clinical trials, but has direct in vivo evidence in SDH-deficient cancer: patient-derived xenograft models of SDHA-deficient cancers are specifically sensitive to KL-11743, and GLUT1 inhibition is synthetically lethal with disruption of mitochondrial metabolism (Olszewski et al., Cell Chem Biol 2022, PMID 34715056). The rationale rests on the mechanistic chain: SDH loss → constitutive GLUT1 over-expression (via HIF-1α → HRE) → glycolytic dependency without OXPHOS fallback → selective vulnerability to GLUT1 blockade.\n\nMechanistic distinction from other metabolic drugs in this engine:\n- AZD3965/MCT1 (monocarboxylate transporter 1): blocks lactate EXPORT; downstream of glycolysis; GLUT1 inhibition is upstream (blocks glucose IMPORT)\n- SLC-0111/CA9 (carbonic anhydrase 9): blocks pH regulation (CO₂ → HCO₃⁻) in hypoxic cells; downstream of glycolysis\n- Telaglenastat/GLS1: blocks glutamine → glutamate conversion; glutaminolysis pathway — distinct metabolic substrate\n- GLUT1 inhibition is the only entry in this engine targeting the glucose import step",
  },
  {
    gene_symbol: "JAK2",
    uniprot_id: "O60674",
    name: "Tyrosine-protein kinase JAK2",
    pathway_slug: "ppgl-il6-jak-stat3-hif-amplification",
    target_type: "downstream",
    description:
      "JAK2 (Janus kinase 2; UniProt O60674) is a non-receptor tyrosine kinase that pairs with JAK1 in the IL-6/gp130/STAT3 signalling complex. In PPGL, IL-6 secreted directly by tumour cells (confirmed by IHC: Rusconi et al. BMJ Case Rep 2026, PMID 41991230; Minetto et al. J Endocrinol Invest 2003, PMID 12906374) signals through gp130 → JAK1/JAK2 tandem kinases → STAT3 Tyr705 phosphorylation. STAT3 then amplifies HIF-1α transcription (Xu et al. Oncogene 2005, PMID 16007214), reinforcing the pseudohypoxic state in SDH-deficient PPGL. Ruxolitinib inhibits JAK1 and JAK2 with comparable potency (IC₅₀ ~2.8 nM JAK2), abrogating IL-6-driven STAT3 phosphorylation and breaking the IL-6 → JAK/STAT3 → HIF-1α amplification loop.",
  },
  {
    gene_symbol: "CXCR2",
    uniprot_id: "P25025",
    name: "C-X-C chemokine receptor type 2 (IL-8RB; CXCR2)",
    pathway_slug: "hif-cxcl8-cxcr2-neutrophil-immunosuppression",
    target_type: "downstream",
    description:
      "CXCR2 (CXC chemokine receptor 2, also IL-8RB; UniProt P25025) is a G protein-coupled receptor (GPCR) of the chemokine receptor family that binds CXCL8/IL-8, CXCL1, CXCL2, CXCL5, CXCL6, CXCL7, and GROα/β/γ. It is expressed primarily on neutrophils, monocytes, mast cells, and some epithelial cancer cells. CXCR2 activation by CXCL8 triggers Gαi/Gβγ-mediated ERK1/2, PI3K/AKT, and PLCβ/PKC signalling cascades, driving neutrophil chemotaxis and degranulation. In the tumour microenvironment, CXCR2-mediated recruitment of tumor-associated neutrophils (TANs) leads to N2 pro-tumour polarisation characterised by TGF-β secretion, immunosuppressive cytokine production, and suppression of CD8+ cytotoxic T-cell function.\n\nIn SDH-deficient tumours, constitutive HIF-1α pseudohypoxia — driven by succinate-mediated PHD inhibition — promotes NF-κB co-activation and CXCL8/IL-8 upregulation (NF-κB/AP-1 drive IL-8/CXCL8 transcription: Bobrovnikova-Marjon et al., Cancer Res 2004, PMID 15256456), creating a sustained CXCL8-rich tumour microenvironment that constitutively recruits CXCR2+ neutrophils. Waugh and Wilson (Clin Cancer Res 2008, PMID 18980965) reviewed that elevated CXCL8/CXCR1/CXCR2 expression correlates with tumour angiogenesis, metastasis, and poor prognosis across multiple solid tumour types.\n\nAZD5069 (AstraZeneca) is an orally bioavailable, selective CXCR2 antagonist that blocks CXCL8-induced CXCR2 signalling. In ARID1A-deficient pancreatic cancer, CXCR2 blockade reduced CXCR2+ TAN infiltration, suppressed tumour growth, and augmented anti-PD-L1 efficacy in syngeneic mouse models (Kuo et al., Cancer Immunol Immunother 2026, PMID 42479087). No SDH-deficient specific data exist.",
  },
  {
    gene_symbol: "APEX1",
    uniprot_id: "P27695",
    name: "DNA-(apurinic or apyrimidinic site) endonuclease / Redox effector factor 1 (APE1/Ref-1)",
    pathway_slug: "apex1-ref1-hif-redox-activation",
    target_type: "downstream",
    description:
      "APEX1 (APE1/Ref-1; AP endonuclease 1 / Redox Effector Factor 1; UniProt P27695) is a multifunctional nuclear protein with two distinct biochemical activities residing in spatially separable domains: (1) DNA base excision repair (BER) AP endonuclease activity — cleaves the phosphodiester backbone 5′ of abasic (AP) sites, the central step in BER; (2) redox co-activator (Ref-1) activity — reduces disulfide bonds and cysteine residues in sequence-specific transcription factors via a thioredoxin-like mechanism centred on Cys65, enabling their DNA binding and transcriptional activity. The two activities are functionally independent and can be pharmacologically dissociated.\n\nThe Ref-1 redox function is the therapeutically targeted activity in this engine. Key transcription factors that require APE1/Ref-1-mediated cysteine reduction for activity include: HIF-1α (Cys800 in the C-terminal transactivation domain; required for CBP/p300 co-activator interaction and transcription of VEGF, GLUT1, and the full hypoxia gene programme), AP-1 (FOS/JUN Cys residues), NF-κB (p50 Cys62), STAT3, CREB, PAX-8. Gangwar P et al. (Biochem Biophys Res Commun 2026, PMID 42476069), reviewing thiol-system redox regulation, document that APE1/Ref-1 activates HIF-1α by mediating thiol reduction of HIF-1α Cys800.\n\nIn SDH-deficient tumours, constitutive HIF-1α stabilisation (via succinate → PHD inhibition → VHL escape) creates a chronic, high-output dependency on APE1/Ref-1 redox co-activation to sustain HIF-1α transcriptional output. This APE1/Ref-1 dependency is compounded by the constitutively elevated ROS in SDHB/C/D-deficient tumours (Guzy RD et al. Mol Cell Biol 2008, PMID 17967865) — cells operating under greater oxidative stress have a higher thioredoxin pathway demand and are more reliant on APE1/Ref-1 redox buffering. The combination of constitutive HIF-1α (needing Ref-1 co-activation) and elevated ROS (loading the redox machinery) creates a context-specific APEX1 vulnerability in SDH-deficient tumours.\n\nAPX3330 (E3330; Apexian Pharmaceuticals / Indiana University, Kelley MR group) is the first selective, orally bioavailable small molecule inhibitor of APE1/Ref-1 redox function. It blocks the Cys65-mediated reduction of transcription factor cysteines WITHOUT inhibiting APE1 BER/AP endonuclease activity — a critical selectivity property that limits genotoxic liability. APX3330 completed a Phase 1 trial in advanced solid tumours (NCT03375086; Kelley MR et al. The Oncologist 2026, PMID 41423797): n=19 evaluable; RP2D 600 mg/day oral BID; 6/19 (32%) stable disease; no treatment-related SAEs; dose-limiting toxicity was grade 3 maculopapular rash at 720 mg/day. No SDH-specific clinical or preclinical efficacy data exist.",
  },
  {
    gene_symbol: "CPT1A",
    name: "Carnitine palmitoyltransferase 1A (liver isoform; CPT1A)",
    uniprot_id: "P50416",
    pathway_slug: "sdh-fao-cpt1-dependency",
    target_type: "downstream",
    description:
      "CPT1A (Carnitine palmitoyltransferase 1A; liver isoform; UniProt P50416) is an outer mitochondrial membrane enzyme that catalyzes the rate-limiting step of long-chain fatty acid β-oxidation: the acyl-transfer from long-chain acyl-CoA to carnitine, forming acylcarnitine for transport across the inner mitochondrial membrane by CACT (SLC25A20) to the mitochondrial matrix, where β-oxidation generates acetyl-CoA, NADH, and FADH₂. CPT1A is allosterically inhibited by malonyl-CoA — the physiological switch suppressing FAO when acetyl-CoA and malonyl-CoA are abundant (anabolic/fed state). CPT1B (muscle isoform) and CPT1C (brain isoform) are the other CPT1 paralogs with different expression patterns and malonyl-CoA sensitivities; CPT2 is the inner mitochondrial membrane enzyme performing the reverse acylcarnitine → acyl-CoA step.\n\nIn SDH-deficient PPGL chromaffin cells, TCA cycle truncation and OXPHOS failure drive a cell-type-specific FAO upregulation directly demonstrated by stable isotope tracing and pharmacologic FAO inhibition in SDH-loss immortalized mouse chromaffin cells (imCCs) — the PPGL-origin cell type — but not in SDH-loss fibroblasts (Zhou SX et al., J Biol Chem 2026, PMID 42982179). CPT1A is the critical gatekeeper: without CPT1 activity, long-chain fatty acids cannot access the mitochondrial β-oxidation machinery. Blocking CPT1A with perhexiline (CPT1A/CPT1B/CPT2 inhibitor, anti-anginal) would suppress the compensatory FAO pathway that SDH-deficient chromaffin cells depend on for energy maintenance, while OXPHOS from TCA NADH/FADH₂ is already unavailable due to SDH/Complex II non-functionality.",
  },
  {
    gene_symbol: "CSF1R",
    uniprot_id: "P07333",
    name: "Macrophage colony-stimulating factor 1 receptor (CSF1R; CD115; c-FMS)",
    pathway_slug: "hif-csf1-csf1r-m2-tam-immunosuppression",
    target_type: "downstream",
    description:
      "CSF1R (macrophage colony-stimulating factor 1 receptor; CD115; c-FMS; UniProt P07333) is a receptor tyrosine kinase (RTK) of the PDGFR family expressed on myeloid lineage cells — monocytes, macrophages, dendritic cells, and their bone marrow progenitors. It binds two ligands: CSF1 (M-CSF) and IL-34, both activating the same receptor with overlapping but non-identical downstream signaling profiles. CSF1R activation by ligand induces receptor dimerization and trans-autophosphorylation on multiple intracellular tyrosines, activating downstream cascades including PI3K/AKT, RAS/MAPK/ERK, JAK1/STAT1/STAT5, and PLCγ/PKC. These cascades collectively drive macrophage survival (AKT-mediated BCL-XL upregulation), proliferation (ERK/cyclin D1), and M2-phenotype differentiation (STAT5/STAT6 driving IL-10, arginase-1, CD206, TGF-β1 expression).\n\nIn the tumor microenvironment, CSF1/CSF1R signaling is the dominant autocrine and paracrine driver of tumor-associated macrophage (TAM) accumulation and M2 polarization. M2-TAMs suppress adaptive anti-tumor immunity by secreting IL-10 and TGF-β (suppressing T-cell activation and promoting Treg differentiation), producing arginase-1 (depleting L-arginine required for T-cell function), and expressing checkpoint ligands (PD-L1, PD-L2).\n\nIn SDH-deficient tumors, constitutive HIF-1α/2α pseudohypoxia (driven by succinate-mediated PHD inhibition) constitutively drives CSF1 transcription — HIF activity is specifically required for CSF1 gene transcription in cancer cells (Chaturvedi et al., PNAS 2014, PMID 24799675) — creating a sustained CSF1-rich TME that provides continuous survival and M2-polarization signals to CSF1R+ TAMs. The αKG/HIF1α → CSF1 axis is additionally supported in HCC (He et al., Hepatology 2021, PMID 34288020), where SDH-loss-like αKG depletion drives the same HIF1α → CSF1 output.\n\nPexidartinib (PLX3397, Turalio; FDA-approved for TGCT) is a selective, orally bioavailable CSF1R inhibitor (also inhibits KIT and FLT3) that blocks ligand-mediated CSF1R autophosphorylation. In SDH-deficient GIST and PPGL (KIT/PDGFRA-wildtype), only the CSF1R/TAM-depletion mechanism applies (the KIT arm provides no benefit in KIT-wildtype SDH tumors). Kim et al. (Clin Cancer Res 2014, PMID 24583793) showed that in KIT-mutant GIST murine models, CSF1R inhibition alone did not enhance imatinib efficacy — the PLX3397 superiority was via KIT — an important caveat for the SDH-GIST repurposing rationale.",
  },
  {
    gene_symbol: "CCR2",
    name: "C-C chemokine receptor type 2 (CCR2; MCP-1 receptor; CD192)",
    uniprot_id: "P41597",
    pathway_slug: "hif-ccl2-ccr2-tam-monocyte",
    target_type: "downstream",
    description:
      "CCR2 (C-C chemokine receptor type 2; CD192; UniProt P41597) is a G-protein-coupled receptor (GPCR) of the CC chemokine receptor family expressed primarily on inflammatory monocytes, dendritic cell precursors, plasmacytoid DCs, NK cells, and a subset of T cells. Its principal ligands are CCL2 (MCP-1), CCL7 (MCP-3), CCL8 (MCP-2), and CCL12 (MCP-5), with CCL2 being the most potent and best-characterized. Ligand binding activates Gαi/Gβγ signaling → adenylyl cyclase inhibition, PI3Kγ/AKT activation, and β-arrestin-mediated internalization → cytoskeletal reorganization and directed migration toward the CCL2 gradient.\n\nIn the tumor microenvironment, CCR2+ inflammatory monocytes (Ly6C-high in mice, CD14++CD16- in humans) are the dominant precursor pool for tumor-associated macrophages (TAMs). TAM accumulation in solid tumors — driven by CCL2-mediated monocyte recruitment — correlates with worse prognosis across multiple cancer types and contributes to immunosuppression, angiogenesis, and treatment resistance.\n\nIn SDH-deficient tumors, constitutive HIF-1α pseudohypoxia (driven by succinate-mediated PHD inhibition) activates both HIF-1 and NF-κB transcriptional programs. Cycling hypoxia/HIF-1/NF-κB co-activation drives CCL2/MCP-1 transcription in tumor cells (Korbecki et al., IJMS 2021, PMID 34639040: HIF-1 and NF-κB co-activation → CCL2/MCP-1 and other chemokines → monocyte/neutrophil recruitment → TAM/TAN formation). The CCL2 → CCR2+ monocyte → TAM axis is comprehensively reviewed in Korbecki et al. (IJMS 2020, PMID 32781743: hypoxia/HIF upregulates CCL2 and CCR2 expression across tumor types). The HIF-1 → monocyte CCR2-dependent chemotaxis link is demonstrated in Hara et al. (PNAS 2017, PMID 28507122: APBA3-dependent HIF-1 activation in CCR2+ inflammatory monocytes drives CCL2-directed chemotaxis and metastatic niche formation).\n\nCCR5 (P51681), the partner target of BMS-813160, is expressed on Tregs, M2-polarized TAMs, and CCR5+ monocyte subsets. CCR5 blockade reduces Treg trafficking into the TME and directly modulates M2 macrophage chemotaxis, adding orthogonal immunosuppression relief beyond CCR2 alone.\n\nMechanistic distinction from CSF1R (Mechanism 68): CSF1R/pexidartinib targets EXISTING TAM survival and M2 polarization (downstream of monocyte differentiation); CCR2/BMS-813160 blocks MONOCYTE-TO-TAM RECRUITMENT (upstream of differentiation). These are non-redundant nodes in the TAM biology cascade.",
  },
  {
    gene_symbol: "PSEN1",
    name: "Presenilin-1 (PSEN1; γ-secretase catalytic subunit)",
    uniprot_id: "P49768",
    pathway_slug: "hif-nicd-notch-coactivation",
    target_type: "direct",
    description:
      "PSEN1 (Presenilin-1; UniProt P49768) is the catalytic aspartyl-protease subunit of the γ-secretase complex. γ-Secretase cleaves the transmembrane domain of Notch receptors, releasing the Notch intracellular domain (NICD) that translocates to the nucleus and drives transcription of Notch target genes including Hey2 and Hes1. Under hypoxia/pseudohypoxia, stabilised HIF-1α physically associates with NICD at Notch-responsive promoters, constitutively co-activating Notch target genes even in the absence of canonical Delta/Jagged ligand engagement (Gustafsson MV et al., Dev Cell 2005, PMID 16256737, DOI 10.1016/j.devcel.2005.09.010). Nirogacestat (PF-03084014), the first FDA-approved γ-secretase inhibitor, blocks PSEN1-mediated NICD cleavage, eliminating the substrate for HIF-1α co-activation.",
  },
  {
    gene_symbol: "LDHA",
    name: "L-lactate dehydrogenase A chain (LDHA; LDH-5; LDH muscle subunit)",
    uniprot_id: "P00338",
    pathway_slug: "hif-ldha-warburg-glycolysis-nad",
    target_type: "downstream",
    description:
      "LDHA (L-lactate dehydrogenase A chain; LDH-5; UniProt P00338) is the NAD⁺-dependent enzyme that catalyzes the terminal step of anaerobic glycolysis: pyruvate + NADH ⇌ L-lactate + NAD⁺. The forward reaction (pyruvate → lactate) regenerates NAD⁺, enabling continued GAPDH activity and uninterrupted glycolytic flux. LDHA is a homotetrameric enzyme (LDH-5) or component of heterotetramers (LDH-1 through LDH-4) with distinct tissue distributions; in rapidly proliferating cancer cells the LDH-5 homotetramer (all LDHA subunits) predominates.\n\nIn SDH-deficient tumors, two converging pressures create an obligate LDHA dependency: (1) HIF-1α, constitutively stabilized by succinate-mediated PHD inhibition, transcriptionally activates LDHA via hypoxia response elements (HREs) in the LDHA promoter — directly demonstrated by Semenza GL et al. (J Biol Chem 1996, PMID 8955077), who showed HIF-1 binds HREs in aldolase A, enolase 1, and LDHA promoters; (2) SDH/Complex II dysfunction impairs OXPHOS, forcing cells to rely on glycolysis for ATP generation. Without LDHA-mediated NAD⁺ regeneration, the NADH pool would be exhausted, GAPDH would stall, and glycolysis would arrest — eliminating the primary energy source in OXPHOS-impaired SDH-deficient cells.\n\nFantin VR et al. (Cancer Cell 2006, PMID 16766262) demonstrated that LDH-A suppression compromises hypoxic proliferation, links the glycolytic program to mitochondrial physiology, and suppresses tumor maintenance in cancer models. FX11 (Le A et al., PNAS 2010, PMID 20133848), a small molecule LDHA inhibitor, reduces ATP, induces oxidative stress, and inhibits cancer xenograft progression — establishing LDHA as a pharmacologically tractable therapeutic target in glycolysis-dependent cancers.",
  },
  {
    gene_symbol: "EZH1",
    name: "Histone-lysine N-methyltransferase EZH1",
    uniprot_id: "Q92800",
    pathway_slug: "ezh1-ezh2-dual-prc2-dependency",
    target_type: "direct",
    description:
      "EZH1 (UniProt Q92800) is the catalytic SET-domain methyltransferase of the alternative EZH1-PRC2 complex, which trimethylates histone H3 at lysine 27 (H3K27me3). Unlike EZH2, EZH1-PRC2 is ubiquitously expressed in post-mitotic and quiescent cells. When EZH2 is inhibited (e.g., by tazemetostat), EZH1-PRC2 compensates to maintain residual H3K27me3 at target gene loci, limiting the therapeutic effect of EZH2-only inhibition (Shen X et al., Mol Cell 2008, PMID 19026780, DOI 10.1016/j.molcel.2008.09.016). Valemetostat (DS-3201b) is a dual EZH1+EZH2 inhibitor that blocks both PRC2 complexes simultaneously, eliminating this compensatory escape.",
  },
  {
    gene_symbol: "GLP1R",
    name: "Glucagon-like peptide-1 receptor (GLP-1R; GLP1R)",
    uniprot_id: "P43220",
    pathway_slug: "glp1r-pka-hif-destabilization",
    target_type: "direct",
    description:
      "GLP1R (Glucagon-like peptide-1 receptor; UniProt P43220) is a class B Gs-coupled GPCR expressed on pancreatic β-cells, intestinal L-cells, kidney, lung, heart, and select neuroendocrine/PPGL cells. Agonist binding (GLP-1 peptide or pharmacologic agonists such as semaglutide) activates Gs → adenylyl cyclase → cAMP elevation → PKA and EPAC activation. Beyond its canonical incretin effects on insulin secretion, GLP-1R/PKA signaling has been proposed to phosphorylate and destabilise HIF-1α in pseudohypoxic cells. Wang et al. (Endocr Relat Cancer 2026, PMID 42847129; PROSPHEO prospective trial NCT03344016) demonstrated cluster-dependent antitumour effects of semaglutide in PPGL patient-derived primary cultures: significant antitumour activity specifically in cluster 1 (pseudohypoxia-driven, SDHx/VHL) tumours, with no antitumour effect in cluster 2/3 (kinase-driven) tumours — high-dose semaglutide instead showed tumour-promoting effects in three germline RET-mutant (MEN2) tumours. The cluster 1 specificity is consistent with HIF-dependent vulnerability, since SDH-deficient and VHL-deficient PPGLs (cluster 1) share constitutive HIF-1α/2α pseudohypoxia as the defining molecular feature. GLP1R expression in PPGL is supported by the neuroendocrine cell lineage of chromaffin cells and paraganglia, which express multiple GPCRs including GLP1R.",
  },
  {
    gene_symbol: "PARG",
    name: "Poly(ADP-ribose) glycohydrolase (PARG)",
    uniprot_id: "Q86W56",
    pathway_slug: "brcaness-parg-par-trap",
    target_type: "direct",
    description:
      "PARG (Poly(ADP-ribose) glycohydrolase; UniProt Q86W56) is the dominant enzyme removing poly(ADP-ribose) (PAR) chains synthesised by PARP1 at sites of DNA damage. PAR removal is essential for the cyclic PARylation→dePARylation signalling that regulates PARP1-mediated DNA damage responses: PARP1 generates PAR to recruit repair factors and stabilise stalled replication forks; PARG removes PAR to allow repair completion.\n\nIn SDH-deficient tumors, the PARG dependency emerges through the BRCAness axis. SDH loss → succinate → KDM4A/B competitive inhibition → H3K9me3 at DSBs → impaired HR (BRCAness; Guo Q et al., Endocr Relat Cancer 2026, PMID 41711310, DOI 10.1530/ERC-25-0397). In HR-deficient cells, PAR cycling at stalled replication forks becomes a critical survival mechanism. PARG inhibition causes PAR accumulation, trapping repair intermediates at damaged forks → replication catastrophe — selectively lethal in HR-deficient cells.\n\nSelective PARG inhibitor PDD00017273 causes replication fork stalling and cancer cell death in vitro (Houl JH et al., Nat Commun 2019, PMID 31827085, DOI 10.1038/s41467-019-13508-4), and is synthetic lethal with ATM deficiency in prostate cancer (Zhou X et al., J Transl Med 2026, PMID 42092965, DOI 10.1186/s12967-026-08208-9). ATM-loss DDR impairment and BRCAness are mechanistically analogous.\n\nPARG inhibition is mechanistically DISTINCT from PARP inhibition: PARPi blocks PAR synthesis (PARP1 trapping); PARGi blocks PAR removal (PAR trap) — non-overlapping resistance profiles. PARG loss is a documented PARPi resistance mechanism (Gogola E et al., Cancer Cell 2018, PMID 29894693, DOI 10.1016/j.ccell.2018.05.008): PARG-deficient cells lose sensitivity to PARPi, predicting PARGi utility in PARPi-resistant SDH-deficient tumors.\n\nNo clinical-stage PARG inhibitor has yet entered clinical trials; PDD00017273 is a validated preclinical tool compound. This target entry is infrastructure for future clinical PARG inhibitor candidates.",
  },
  {
    gene_symbol: "HK2",
    name: "Hexokinase 2 (HK2; Hexokinase type II)",
    uniprot_id: "P52789",
    pathway_slug: "hk2-glycolytic-commitment",
    target_type: "direct",
    description:
      "HK2 (Hexokinase 2; UniProt P52789) is a 102 kDa bifunctional enzyme that catalyzes the first and rate-limiting committed step of glycolysis: glucose + ATP → glucose-6-phosphate (G6P) + ADP. HK2 is the dominant hexokinase isoform in rapidly proliferating cancer cells and is preferentially associated with the outer mitochondrial membrane (OMM) via VDAC1, where it has privileged access to mitochondrial ATP.\n\n**HIF-1α → HK2 transcriptional regulation (PMID 11557773):**\nMathupala SP, Rempel A, and Pedersen PL (J Biol Chem 2001;276(46):43407-12, PMID 11557773, DOI 10.1074/jbc.M108181200) demonstrated that the distal region of the hepatoma HK2 promoter contains overlapping HIF-1 response element (HRE) and E-box sequences. Hypoxic conditions activated the HK2 promoter ~3-fold, approaching ~7-fold with simultaneous glucose stimulation, with a significant fraction of this activation mapping to the distal HRE/E-box region by reporter gene analysis with nested deletion mutants. DNase I footprint analysis confirmed nuclear protein binding to these elements. HIF-1 protein induction under hypoxia was confirmed in parallel. This established a direct transcriptional link between HIF-1α pseudohypoxia and HK2 upregulation in glycolytic cancer cells.\n\n**SDH-deficiency relevance:**\nIn SDH-deficient tumors, constitutive HIF-1α pseudohypoxia (driven by succinate-mediated PHD inhibition) replicates hypoxic conditions constitutively. HK2 is therefore constitutively upregulated via the same HRE/E-box mechanism demonstrated in hepatoma cells. Because SDH complex II dysfunction eliminates OXPHOS capacity, SDH-deficient cells rely entirely on Warburg glycolysis for ATP production, making HK2 rate-limiting and essential for survival. This creates a glycolytic commitment dependency specific to OXPHOS-impaired tumor cells.\n\n**Mechanistic position in glycolytic triad:**\nHK2 sits between GLUT1 (glucose import; hif-glut1-glucose-transport pathway, Mechanism 65) and LDHA (NAD⁺ regeneration; hif-ldha-warburg-glycolysis-nad pathway, Mechanism 69). Blocking HK2 halts glycolysis after glucose import but before G6P and all downstream glycolytic ATP generation — cutting ATP production at its committed step.\n\n**Pharmacological inhibition:**\n2-Deoxyglucose (2-DG) is a glucose analog phosphorylated by HK2 to 2-DG-6-phosphate (2-DG-6P), which cannot be metabolized by phosphoglucose isomerase (PGI). Accumulating 2-DG-6P product-inhibits HK2, blocking glycolytic flux. In OXPHOS-impaired SDH-deficient cells, this ATP depletion exceeds the threshold for cell death, while SDH-intact cells with functional OXPHOS can partially compensate.",
  },
  {
    gene_symbol: "HDAC6",
    name: "Histone deacetylase 6 (HDAC6; HD6; KIAA0901)",
    uniprot_id: "Q9UBN7",
    pathway_slug: "hdac6-hsp90-vhl-independent-hif",
    target_type: "direct",
    description:
      "HDAC6 (UniProt Q9UBN7) is a class IIb, cytoplasmic HDAC with two deacetylase domains. Unlike nuclear class I HDACs (HDAC1/2/3), HDAC6 is predominantly cytoplasmic and deacetylates non-histone substrates including α-tubulin (TUBA1A) and HSP90 (Lys294). Bali P et al. (J Biol Chem 2005, PMID 15937340, DOI 10.1074/jbc.C500186200) established that HDAC6 is the HSP90 deacetylase: HDAC6 inhibition → HSP90 hyperacetylation → impaired chaperone function → polyubiquitylation and proteasomal degradation of HSP90 client proteins including AKT, CDK4, and RAF1. The acetylated residue is HSP90 Lys294; its acetylation impairs ATP binding and client interaction (Scroggins BT et al., Mol Cell 2007, PMID 17218278).\n\nIsaacs JS et al. (J Biol Chem 2002, PMID 12052835, DOI 10.1074/jbc.M204733200) showed that HSP90 chaperones HIF-1α via a VHL-INDEPENDENT pathway: in VHL-null RCC cells, HSP90 inhibition (geldanamycin) promotes HIF-1α degradation that is resistant to mutations blocking VHL-dependent hydroxylation. This VHL-independent stability mechanism becomes the DOMINANT HIF-1α maintenance pathway in SDH-deficient cells, where PHD/VHL-mediated hydroxylation is blocked by succinate accumulation.\n\nIn SDH-deficient tumors: SDH loss → succinate → competitive PHD inhibition → HIF-1α cannot be hydroxylated/VHL-ubiquitinated → PHD/VHL pathway is non-functional → HSP90-mediated VHL-independent stability is the dominant mechanism keeping HIF-1α stable. HDAC6 inhibition → HSP90 Lys294 hyperacetylation → impaired HIF-1α chaperoning → proteasomal degradation. The selectivity for SDH-deficient cells arises because PHD/VHL-competent cells have a redundant HIF-1α stabilisation pathway that partially compensates for HSP90 disruption, while SDH-deficient cells do not.\n\nRicolinostat (ACY-1215) is an oral, selective HDAC6 inhibitor (IC50 5 nM vs HDAC6; >10-fold selectivity over HDAC1). Lin CF et al. (BMC Pharmacol Toxicol 2020, PMID 32178737, DOI 10.1186/s40360-020-0400-0) reported, via computational gene-expression analysis, that HDAC6 inhibition is associated with decreased HIF-1α gene expression, and that ACY1215 reduced infarct size in a rat cardiac ischemia-reperfusion model, possibly through HIF-1α modulation — consistent with an HDAC6 → HIF-1α regulatory axis.",
  },
  {
    gene_symbol: "HAVCR2",
    name: "T-cell immunoglobulin and mucin domain-containing protein 3 (TIM-3; CD366)",
    uniprot_id: "Q8TDQ0",
    pathway_slug: "succinate-tim3-exhaustion",
    target_type: "direct",
    description:
      "TIM-3 (T-cell Immunoglobulin and Mucin domain-containing protein 3; HAVCR2; CD366; UniProt Q8TDQ0) is a type I transmembrane protein of the TIM family expressed on terminally exhausted CD8⁺ and CD4⁺ T cells, NK cells, macrophages, and dendritic cells. Its extracellular IgV domain binds four ligands: galectin-9 (LGALS9), CEACAM1 (Carcinoembryonic Antigen-Related Cell Adhesion Molecule 1), HMGB1 (High Mobility Group Box 1 protein), and phosphatidylserine (PS) on apoptotic cells. TIM-3 ligation delivers a potent co-inhibitory signal that suppresses T-cell effector function, cytokine production, and cytolytic activity. TIM-3+PD-1+ and TIM-3+LAG-3+ co-expression defines the most terminally exhausted TIL subset — more severely functionally impaired than cells expressing only PD-1 or only LAG-3.\n\nTIM-3 is mechanistically distinct from LAG-3 (Mechanism 52) in multiple dimensions: (1) different gene (HAVCR2 vs. LAG3); (2) different ligands — TIM-3 binds galectin-9/CEACAM1/HMGB1/PS, while LAG-3 binds MHC-II; (3) different intracellular signaling — TIM-3 recruits BAT3/HSPA1A through its cytoplasmic tail, with Bat3 displacement upon galectin-9 binding triggering the co-inhibitory signal; (4) broader cellular expression — TIM-3 is additionally expressed on NK cells, macrophages, and DCs, suggesting dual roles in adaptive exhaustion and innate immune suppression.\n\nRelevance to SDH-deficient tumors — dual mechanism:\n1. Succinate-driven T-cell exhaustion axis: Gudgeon et al. (Cell Rep 2022, PMID 35977513) demonstrated that extracellular succinate suppresses CD8⁺ T-cell cytolytic function in the TME. Pfefer T et al. (Immunol Lett 2026 review, PMID 41724335) extended this, reporting that succinate promotes T-cell exhaustion — a process characterised by progressive TIM-3, LAG-3, and PD-1 upregulation on TILs. In SDH-deficient tumors with constitutive succinate accumulation, persistent T-cell exhaustion is predicted to drive sustained TIM-3 upregulation (inferred, not shown in the cited work).\n2. HIF-1 → galectin-9 ligand axis: Selnø ATH et al. (Aging 2020, PMID 33295886, DOI 10.18632/aging.202343) established in breast cancer, colorectal cancer, and AML cells that HIF-1 and AP-1 jointly drive TGF-β1 expression → autocrine TGF-β1 → Smad3 activation → galectin-9 (LGALS9) upregulation specifically in cancer but not in non-transformed cells. In SDH-deficient tumors with constitutive pseudohypoxic HIF-1α, this axis predicts constitutive galectin-9 overproduction, increasing TIM-3 ligand availability and reinforcing TIM-3-mediated co-inhibitory signaling on infiltrating T cells.\n\nSabatolimab (MBG453; Novartis) is an investigational fully humanized IgG4 anti-TIM-3 monoclonal antibody that blocks galectin-9/TIM-3 and CEACAM1/TIM-3 interactions, relieving the co-inhibitory brake on exhausted TILs. Its clinical development program includes STIMULUS-MDS1 (NCT03946670; sabatolimab + hypomethylating agents in higher-risk MDS) and NCT02608268 (sabatolimab +/- spartalizumab [anti-PD-1] in advanced solid tumors).",
  },
  {
    gene_symbol: "ABCB1",
    name: "ATP-binding cassette transporter B1 (MDR1; P-glycoprotein; P-gp; CD243)",
    uniprot_id: "P08183",
    pathway_slug: "sdh-abcb1-mdr1-silencing",
    target_type: "synthetic_lethal",
    description:
      "ABCB1 (MDR1; P-glycoprotein; P-gp; CD243; UniProt P08183) is a 170 kDa ATP-binding cassette (ABC) transporter that functions as an ATP-driven efflux pump exporting a broad range of hydrophobic compounds, including cytotoxic agents such as vinca alkaloids (vincristine, vinblastine, vinorelbine), taxanes, and anthracyclines. ABCB1 overexpression in cancer cells is a canonical multidrug-resistance (MDR) mechanism.\n\nIn SDH-deficient biology, ABCB1 silencing is a synthetic-lethal-style vulnerability (Guo Q et al., bioRxiv preprint Nov 2026, PMID 43060400, DOI 10.64898/2026.10.29.761968):\n\n1. SDHB-deficient cells show markedly reduced ABCB1 expression, confirmed across human SDHB-deficient PPGL, RCC, and GIST samples (absent in IDH- or FH-deficient tumors)\n2. KDM4A histone demethylase is downregulated in SDHB-deficient tumors; KDM4A loss or inhibition reduces ABCB1 expression and globally increases H3K9me3\n3. Loss of P-gp surface expression → inability to efflux ABCB1-substrate drugs\n4. ABCB1-substrate drugs (e.g., vincristine) accumulate to cytotoxic intracellular concentrations specifically in SDHB-deficient cells; SDHB-intact cells retain efflux capacity\n\nKey evidence (PMID 43060400):\n- High-throughput drug screen in isogenic SDHB-deficient vs. reconstituted UOK269 RCC cells: preferentially cytotoxic compounds were known ABCB1 substrates\n- ABCB1 downregulation confirmed in SDHB-deficient cell lines and human SDHB-deficient PPGL, RCC, and GIST samples\n- KDM4A loss/inhibition sufficient to reduce ABCB1, increase H3K9me3, and sensitize cells to ABCB1 substrates\n- TCGA: KDM4A-ABCB1 expression correlated in SDHB-deficient cancers; ABCB1 levels predict drug sensitivity\n- Retrospective clinical data: SDHB-mutant PPGL patients on vincristine-containing chemotherapy had significantly longer PFS vs. non-SDHB cases\n\nNote on target_type: ABCB1 is classified as 'synthetic_lethal' here because vincristine does not target ABCB1 directly (it binds tubulin); ABCB1 silencing in SDHB-deficient cells creates the selective vulnerability.",
  },
  {
    gene_symbol: "SUCNR1",
    name: "Succinate receptor 1 (GPR91; SUCNR1)",
    uniprot_id: "Q9BXA5",
    pathway_slug: "succinate-sucnr1-feedforward",
    target_type: "direct",
    description:
      "SUCNR1 (Succinate Receptor 1; GPR91; UniProt Q9BXA5) is a Gi-coupled G protein-coupled receptor (GPCR) whose endogenous ligand is succinate (Km ~50 µM). It couples to Gi/o proteins (reducing cAMP) and in some cell types also activates Gq/11 (raising Ca2+). SUCNR1 is expressed in kidney proximal tubules, retina, liver, intestine, platelets, macrophages, dendritic cells, and multiple cancer cell types including gastric, lung, and pancreatic carcinoma cell lines.\n\nIn SDH-deficient biology, SUCNR1 is the receptor for the pathologically elevated extracellular succinate produced by SDHx-mutant tumors. Kuo CC, Wu JY, and Wu KK (J Biomed Sci 2022, PMID 36344992, DOI 10.1186/s12929-022-00878-z) reviewed evidence that in hereditary SDHx (SDHB/D) paraganglioma and other cancers, tumor-secreted succinate activates SUCNR1 on tumor cells, driving: (1) migration via SUCNR1 → PI3K → HIF-1α (a feed-forward pseudohypoxia amplification loop independent of the primary PHD inhibition axis); (2) VEGF upregulation via ERK1/2 and STAT3 → tumor angiogenesis. SUCNR1 expression is upregulated in cancer cells treated with exogenous succinate, potentially creating a positive-feedback cycle. Serum succinate is elevated in cancer patients and may serve as a biomarker for selecting patients for SUCNR1 antagonist therapy (PMID 36344992). Crystal structure of human SUCNR1 in complex with the selective antagonist NF-56-EJ40 has been determined at high resolution (Haffke M et al., Nature 2019, PMID 31645725, DOI 10.1038/s41586-019-1663-8), enabling structure-based drug optimization.",
  },
  {
    gene_symbol: "KDM1A",
    name: "Lysine-specific histone demethylase 1A (LSD1; KDM1A; AOF2; BHC110)",
    uniprot_id: "O60341",
    pathway_slug: "sdh-cimp-lsd1-h3k4-silencing",
    target_type: "direct",
    description:
      "LSD1 (Lysine-Specific Demethylase 1; KDM1A; AOF2; UniProt O60341) is a flavin adenine dinucleotide (FAD)-dependent amine oxidase that catalyzes the demethylation of H3K4me2→H3K4me1→H3K4me0 and H3K9me2→H3K9me1→H3K9me0 on histone H3. LSD1 is a core subunit of the CoREST and NuRD co-repressor complexes, which maintain gene silencing at target promoters. At actively silenced gene promoters, LSD1 removes the activating H3K4me2 mark, contributing to chromatin compaction and stable transcriptional repression.\n\nHuang Y, Greene E, Murray Stewart T, Goodwin AC, Baylin SB, Woster PM, and Casero RA (PNAS 2007, PMID 17463086, DOI 10.1073/pnas.0700720104) demonstrated in human colon carcinoma cells that polyamine-analogue LSD1 inhibitors caused reexpression of multiple aberrantly silenced genes (SFRP1/2/4/5; GATA4/5) with restoration of H3K4me2 and H3K9ac marks at previously silenced promoters. This established LSD1 as a required co-repressor in cancer epigenetic gene silencing machinery.\n\nIn SDH-deficient cancers, the SDH→LSD1 link is indirect: SDH loss → succinate → TET2/TET3 inhibition → CIMP (CpG island methylator phenotype) → hypermethylation at tumor suppressor promoters (established in SDH-deficient GIST, Killian JK et al. Cancer Discov 2013, PMID 23550148; and in SDH-deficient PPGL, Letouzé E et al. Cancer Cell 2013, PMID 23707781). At these CIMP-silenced loci, LSD1/CoREST removes H3K4me2, reinforcing the repressed state. Iadademstat inhibition of LSD1 prevents H3K4me2 demethylation, partially reactivating CIMP-silenced tumor suppressor genes.\n\nNote: LSD1 uses FAD (not 2-oxoglutarate) as cofactor, so succinate does not directly inhibit LSD1. The SDH-relevance is via CIMP (the downstream epigenetic program created by succinate-TET inhibition), not via direct succinate-LSD1 enzyme inhibition.",
  },
  {
    gene_symbol: "FASN",
    name: "Fatty acid synthase (FASN; FAS; OA-519)",
    uniprot_id: "P49327",
    pathway_slug: "fasn-sdhb-synthetic-lethality",
    target_type: "synthetic_lethal",
    description:
      "FASN (Fatty Acid Synthase; UniProt P49327) is a 270 kDa multifunctional enzyme that catalyzes the de novo synthesis of long-chain fatty acids (primarily palmitate/C16:0) from acetyl-CoA and malonyl-CoA in the cytoplasm. FASN is overexpressed in many solid tumors relative to normal tissue and has been pursued as an oncology target. Beyond its canonical cytoplasmic lipogenesis role, FASN also feeds carbon units into mitochondrial fatty acid synthesis (mtFAS), which produces the acyl carrier protein (ACP)-linked intermediates required by Lipoyl Synthase (LIAS) for lipoic acid production. Lipoic acid is an essential cofactor that is covalently attached (lipoylated) to critical mitochondrial enzyme complexes including SDHB (Complex II subunit B), PDH (E2 subunit), α-KGDH, and BCKADH.\n\nWilfinger-Lutz N, Schreiber NF, Hauber I, et al. (Pharmacol Res 2026;224:108087, PMID 41520938, DOI 10.1016/j.phrs.2026.108087) demonstrated that the FASN inhibitor G28UCM impairs not only cytoplasmic FASN but also mtFAS, reducing LIAS levels and destabilizing SDHB protein. Critically, they demonstrated by genetic experiments (double knockdown/knockout of FASN + SDHB) that dual loss of FASN and SDHB — but not single loss of either — impairs tumor cell growth across prostate cancer, neuroendocrine tumor, and renal carcinoma cell models including patient-derived cells. The paper's abstract explicitly states this interaction has 'particular relevance to cancers associated with malignant SDHB mutations.'\n\nThe synthetic lethality mechanism: FASN inhibition in SDH-deficient cells (which already have SDHB null/depleted from SDHx germline or somatic mutations) → ↓mtFAS → ↓LIAS → further SDHB protein destabilization, creating the dual FASN+SDHB loss state that the genetic experiments showed is growth-impairing. SDH-intact cells retain SDHB protein and tolerate FASN inhibition; SDH-deficient cells do not.\n\nSecondary mechanism: Huang J et al. (Cancer Res 2024;84(6):855-871, PMID 38486485) demonstrated in hepatocellular carcinoma that FASN inhibition reduces palmitoylation of MHC-I complex → prevents HLA-A/B/C lysosomal degradation → ↑MHC-I surface expression → ↑CD8+ T-cell-mediated killing; TVB-2640 + anti-PD-L1 showed combinatorial efficacy in vivo. This addresses the immune-excluded TME of SDH-deficient tumors.",
  },
  {
    gene_symbol: "ARG1",
    name: "Arginase 1 (liver-type arginase)",
    uniprot_id: "P05089",
    pathway_slug: "hif-arg1-arginine-depletion",
    target_type: "downstream",
    description:
      "ARG1 (Arginase 1; liver-type arginase; UniProt P05089) is a manganese-metalloenzyme that catalyzes the hydrolysis of L-arginine to L-ornithine and urea, the terminal step of the urea cycle. Outside the liver, ARG1 is expressed in myeloid cells — particularly M2-polarized macrophages and MDSCs — where its activity depletes extracellular L-arginine, suppressing T-cell function in the tumor microenvironment.\n\nIn SDH-deficient biology, ARG1 expression in TAMs/MDSCs is driven downstream of HIF-1α, which is stabilized in macrophages by SDH-derived tumor-secreted succinate taken up from the SDH-deficient TME (Tannahill GM et al., Nature 2013, PMID 23535595, DOI 10.1038/nature11986). Corzo CA et al. (J Exp Med 2010, PMID 20876310, DOI 10.1084/jem.20100587) demonstrated that tumor microenvironment-driven HIF-1α is primarily responsible for rapid ARG1 upregulation in tumor-infiltrating MDSCs, and that HIF-1α deletion in MDSCs abolished ARG1 induction, directly linking pseudohypoxic HIF-1α to arginine catabolism-mediated immunosuppression. INCB001158 (Incyte) is an oral arginase 1 and arginase 2 inhibitor evaluated in Phase 1/2 trials (NCT03314935); at RP2D 100 mg BID it restores arginine levels in blood and tumor tissue, confirming on-target activity in patients (PMID 43054192).",
  },
  {
    gene_symbol: "SLC16A3",
    name: "Monocarboxylate transporter 4 (MCT4; SLC16A3)",
    uniprot_id: "O15427",
    pathway_slug: "hif-mct4-lactate-immune-evasion",
    target_type: "downstream",
    description:
      "SLC16A3 (MCT4; UniProt O15427) encodes monocarboxylate transporter 4, a proton-coupled plasma-membrane transporter that exports lactate (and other monocarboxylates) from cells with high glycolytic flux. It is the dominant efflux transporter in highly glycolytic tissues and in HIF-1α-driven tumor cells.\n\nMCT4 is a transcriptional target of HIF-1α: Ullah MS, Davies AJ, and Halestrap AP (J Biol Chem 2006, PMID 16452478, DOI 10.1074/jbc.M511397200) demonstrated direct HIF-1α binding to conserved hypoxia-response elements (HREs) in the SLC16A3 proximal promoter by electrophoretic mobility shift assay (EMSA) and supershift analysis, establishing SLC16A3 as a bona fide HIF-1α target gene. Because SDH loss causes constitutive PHD1/2/3 inhibition → constitutive HIF-1α pseudohypoxia, SLC16A3/MCT4 is predicted to be constitutively upregulated in SDH-deficient tumor cells — the same mechanism confirmed when postischemic inactivation of endothelial PHD1/2/3 was shown to upregulate HIF-1α → SLC16A3 in kidney (Tiwari R et al. J Clin Invest 2024, PMID 39621585).\n\nMCT4 inhibition is mechanistically distinct from AZD3965/MCT1 inhibition already in the engine: MCT1 (SLC16A1) is targeted to block succinate import into T cells (PMID 35977513 rationale); MCT4 is targeted to block lactate export from SDH-deficient glycolytic tumor cells — different gene, different expression regulation (HIF-1α-driven), and different biological output (tumor metabolic crisis + immune evasion reversal). VB124 (Voronoi) is a preclinical MCT4-selective inhibitor; in T-ALL cells it did not induce the intracellular L-lactate accumulation caused by MCT1/2 inhibition, consistent with MCT4 selectivity without MCT1 inhibition (PMID 42844160).",
  },
];
