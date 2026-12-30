export type PaperTopic =
  | "Review / Overview"
  | "Diagnosis & Pathology"
  | "Genetics & Syndromes"
  | "Tumor Biology"
  | "Treatment & Trials"
  | "Case Reports";

export type CuratedPaper = {
  title: string;
  /** Abbreviated: "Smith A, Jones B, et al." */
  authors: string;
  /** ISO journal abbreviation */
  journal: string;
  year: number;
  /** Bare DOI, no https://doi.org/ prefix */
  doi: string;
  topic: PaperTopic;
  /** 1-2 sentence plain-language summary */
  description: string;
  pmid?: string;
  /** YYYY-MM publication date — used to surface papers in "Most recent" section */
  date?: string;
};

export const PAPERS: CuratedPaper[] = [
  {
    title:
      "Fibroblast growth factor receptor inhibition for succinate dehydrogenase-deficient gastrointestinal stromal tumors: a phase 2 trial",
    authors: "Merriam P, Morrow JJ, Mazzola E, et al.",
    journal: "Nat Med",
    year: 2026,
    doi: "10.1038/s41591-026-04376-9",
    topic: "Treatment & Trials",
    description:
      "Phase 2 trial of rogaratinib (pan-FGFR inhibitor) in 24 patients with advanced SDH-deficient GIST achieved a 41.7% objective response rate and 31-month median progression-free survival — the strongest prospective efficacy signal yet reported for this rare disease. The mechanistic basis is that SDH-loss-driven DNA hypermethylation disrupts genomic insulator elements at the FGF3/FGF4 locus, aberrantly activating these ligands and creating an autocrine FGFR1 signaling loop selectively in SDH-deficient tumor cells.",
    pmid: "42191879",
    date: "2026-05",
  },
  {
    title:
      "Unbiased CRISPR synthetic lethal screening for genetic vulnerabilities in a succinate dehydrogenase-loss model of paraganglioma",
    authors: "Al Khazal FJ, Emch MJ, Correia C, et al.",
    journal: "iScience",
    year: 2026,
    doi: "10.1016/j.isci.2026.115885",
    topic: "Tumor Biology",
    description:
      "Genome-wide CRISPR-Cas9 synthetic lethality screen in immortalized SDHB-deficient chromaffin cells identified the neddylation pathway — specifically the ubiquitin-conjugating enzyme UBE2F — as a selective vulnerability absent in normal cells. Neddylation inhibitors pevonedistat (MLN4924) and HA-9104 preferentially suppressed growth of SDHB-deficient cells, nominating the cullin-RING ligase neddylation axis as a new, unbiased drug target.",
    pmid: "42181244",
    date: "2026-04",
  },
  {
    title:
      "Cytoreductive Surgery in Patients With Metastatic Succinate Dehydrogenase-Deficient Gastrointestinal Stromal Tumors",
    authors: "Chen KY, Antkowiak M, Sharma AK, et al.",
    journal: "J Surg Oncol",
    year: 2026,
    doi: "10.1002/jso.70259",
    topic: "Treatment & Trials",
    description:
      "Retrospective series of 9 patients with metastatic SDH-deficient GIST who underwent complete (CC-0) cytoreductive surgery showed a median time to recurrence of 26.1 months post-CRS versus 3.4 months on the last systemic therapy before surgery. While the sample is small and patient selection was stringent, the data suggest surgical debulking may offer meaningful disease control where systemic options have exhausted.",
    pmid: "42003827",
    date: "2026-04",
  },
  {
    title:
      "The Role of the Surgical Pathologist in the Recognition of Hereditary SDH-Deficient Tumor Syndromes",
    authors: "Juhlin CC, Mete O.",
    journal: "Adv Anat Pathol",
    year: 2026,
    doi: "10.1097/PAP.0000000000000541",
    topic: "Diagnosis & Pathology",
    description:
      "Practical pathology-focused review of the full SDH-deficient tumor spectrum — paraganglioma-pheochromocytoma syndromes (PGL1–5), SDH-deficient GIST, SDH-deficient renal cell carcinoma, Carney-Stratakis syndrome, and Carney triad — with a stepwise diagnostic workflow integrating SDHB/SDHA IHC, morphologic cues, and molecular testing, plus guidance on which cases warrant urgent genetic counseling and family surveillance.",
    pmid: "42281449",
    date: "2026-06",
  },
  {
    title:
      "Targeted lipidomics between hPheo1 and SDHB KD cells reveal changes in bioactive lipids and PKC with polyamine pathway inhibition",
    authors: "Alli AA, Bala N, Xu Y, et al.",
    journal: "Physiol Rep",
    year: 2026,
    doi: "10.14814/phy2.70894",
    topic: "Tumor Biology",
    description:
      "Targeted lipidomics in SDHB-knockdown pheochromocytoma cells revealed distinct baseline ether-phospholipid and sphingomyelin signatures versus wild-type cells; treatment with the polyamine pathway inhibitor DENSPM (N1,N11-diethylnorspermine) induced far greater lipid remodeling and caspase-3-dependent apoptosis in SDHB-deficient cells, suggesting polyamine metabolism as a previously unrecognized SDH-specific metabolic vulnerability.",
    pmid: "42249664",
    date: "2026-06",
  },
  {
    title:
      "Multi-omics insights into metastatic pheochromocytomas and paragangliomas: Mechanisms, signatures, and prediction models",
    authors: "Zhou Y, Cui Y, Li T, Tong A.",
    journal: "Hormones (Athens)",
    year: 2026,
    doi: "10.1007/s42000-026-00792-1",
    topic: "Review / Overview",
    description:
      "Comprehensive review synthesizing multi-omics signatures in metastatic PPGL, confirming SDHB-driven pseudohypoxia and CIMP hypermethylation as primary metastatic drivers and cataloguing novel co-occurring alterations: ATRX/TERT mutations, elevated tumor mutational burden, aberrant kynurenine metabolic pathway activity, and an immunosuppressive microenvironment — all emerging as both biomarkers and candidate therapeutic targets.",
    pmid: "42230482",
    date: "2026-06",
  },
  {
    title:
      "Expression Patterns of Succinate Dehydrogenase B: An Immunohistochemical Study of 57 Tumors With Known Germline Pathogenic Alterations",
    authors: "Ornstead MJ, Sirohi D, Albertson DJ, et al.",
    journal: "Int J Surg Pathol",
    year: 2026,
    doi: "10.1177/10668969261439732",
    topic: "Diagnosis & Pathology",
    description:
      "IHC study of 57 SDH-related tumors (paraganglioma, pheochromocytoma, RCC, GIST, seminoma) from patients with confirmed germline SDH pathogenic variants found that 49% showed aberrant retained SDHB staining — divided into four atypical patterns including fine granular blush and focal retention — underscoring that SDHB IHC loss alone cannot exclude SDH deficiency and that any amount of abnormal staining should prompt genetic testing.",
    pmid: "41985045",
    date: "2026-04",
  },
  {
    title:
      "Functional profiling of somatostatin receptors identifies somatostatin receptor subtype 2 as a vulnerability in Succinate Dehydrogenase SDHB-deficient pheochromocytomas and paragangliomas",
    authors: "García-Vioque V, Pedraza-Arevalo S, Moreno-Montilla MT, et al.",
    journal: "Mol Biomed",
    year: 2026,
    doi: "10.1186/s43556-026-00440-5",
    topic: "Tumor Biology",
    description:
      "Systematic functional screening of somatostatin receptor agonists in SDHB-knockdown versus wild-type pheochromocytoma/paraganglioma cell lines found that SDHB-deficient cells exhibit stronger membrane SSTR2 expression and receptor internalization, and that the selective SSTR2-full agonist BIM-23120 — but not octreotide or pasireotide — selectively reduced proliferation and induced apoptosis in SDHB-deficient cells by dephosphorylating pro-survival kinase cascades. Providing a mechanistic explanation for why cold somatostatin analogs have historically failed in PPGL clinical trials while PRRT (which relies on SSTR2 binding) succeeds: SDHB deficiency specifically sensitizes tumor cells to SSTR2 full agonism, identifying this receptor subtype as a selective pharmacological vulnerability in the SDHB-deficient subset.",
    pmid: "41928014",
    date: "2026-04",
  },
  {
    title:
      "The clinical landscape of HIF2α inhibitors in oncology",
    authors: "Saad E, Machaalani M, McDermott DF, Choueiri TK.",
    journal: "Nat Rev Clin Oncol",
    year: 2026,
    doi: "10.1038/s41571-026-01145-y",
    topic: "Review / Overview",
    description:
      "Comprehensive Nat Rev Clin Oncol review of HIF-2α biology and the clinical milestones of belzutifan from VHL disease through sporadic clear-cell RCC to pheochromocytoma and paraganglioma, directly validating the pseudohypoxic mechanism as a cross-tumor therapeutic target. Covers the structural basis for HIF-2α druggability, resistance mechanisms, and the rationale for extending HIF-2α inhibition to SDH-deficient and other pseudohypoxic tumor types.",
    pmid: "42050152",
    date: "2026-04",
  },
  {
    title:
      "Succinate dehydrogenase loss suppresses pyrimidine biosynthesis via succinate-mediated inhibition of aspartate transcarbamylase",
    authors: "Hart ML, Sokolov D, Danquah S, Zheng E, Doan AD, Davidsen K, et al.",
    journal: "Nat Metab",
    year: 2026,
    doi: "10.1038/s42255-026-01524-w",
    topic: "Tumor Biology",
    description:
      "In cells with SDH inhibition, pyrimidine biosynthesis is suppressed through a dual mechanism: aspartate depletion (as oxidative aspartate synthesis via the TCA cycle is lost) and direct succinate-mediated inhibition of aspartate transcarbamylase (ATCase), the enzyme committing aspartate to the pyrimidine de novo synthesis pathway. Unlike other models of aspartate limitation, SDH inhibition produces an unexpected aspartate rebound that still fails to rescue proliferation, suggesting the succinate-ATCase block is the dominant anti-proliferative mechanism — a new metabolic vulnerability with potential implications for nucleotide-synthesis-targeted therapy in SDH-deficient cancers.",
    pmid: "42082831",
    date: "2026-05",
  },
  {
    title: "Epigenetics and disease progression in neuroendocrine neoplasms",
    authors: "Lobato EC, Lafranchi AF, Freitas-Castro F, et al.",
    journal: "Endocr Rev",
    year: 2026,
    doi: "10.1210/endrev/bnag005",
    topic: "Review / Overview",
    description:
      "Comprehensive Endocrine Reviews synthesis of epigenetic regulation across all major neuroendocrine neoplasm types — including detailed coverage of pheochromocytomas and paragangliomas — cataloguing SDHx-driven CIMP hypermethylation, ATRX/TERT alterations governing metastatic risk, histone modification patterns, and non-coding RNA dysregulation as both prognostic markers and therapeutic targets. Reviews methylation-based classifiers and circulating epigenetic biomarkers as emerging precision tools, and covers DNA methyltransferase inhibitors, HDAC inhibitors, and RNA-modifying enzyme modulators under active investigation in neuroendocrine malignancies.",
    pmid: "41693399",
    date: "2026-07",
  },
  {
    title:
      "Molecular Imaging and Radioligand Therapies in Pheochromocytomas and Paragangliomas",
    authors: "Hernandez-Felix JH, Golagha M, Jha A, Varghese D, Grozinsky-Glasberg S, Riechelmann R, et al.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0036",
    topic: "Treatment & Trials",
    description:
      "Authoritative review of molecular imaging and radioligand therapy in PPGL, explaining how germline genotype (SDHx, VHL, RET, NF1, TMEM127/MAX) shapes selection among 68Ga/64Cu-DOTATATE, 18F-FDOPA, 18F-FDG, and 123I/131I-MIBG and governs eligibility for PRRT (Lu-177-DOTATATE) versus MIBG therapy. SDH-deficient PPGLs are profiled as typically high SSTR2-expressing (supporting DOTATATE imaging and PRRT) and FDG-avid (reflecting pseudohypoxic glucose upregulation), providing a practical guide to radioligand selection based on SDH-specific tumor biology.",
    pmid: "42454478",
    date: "2026-07",
  },
  {
    title:
      "Approach to the Patient with Metastatic Pheochromocytoma and Paraganglioma: Advances in Systemic Therapy",
    authors: "Glover M, Waguespack SG, Campbell MT, et al.",
    journal: "J Clin Endocrinol Metab",
    year: 2026,
    doi: "10.1210/clinem/dgag182",
    topic: "Treatment & Trials",
    description:
      "Contemporary MD Anderson clinical review providing a genotype-directed treatment algorithm for metastatic pheochromocytoma and paraganglioma (MPPGL), integrating belzutifan (recently FDA-approved for MPPGL), sunitinib, cabozantinib, radiopharmaceuticals (131I-MIBG, 177Lu-DOTATATE), and chemotherapy into a clinical decision framework based on SDHx and other genotypes, catecholamine phenotype, and tumor burden. The most current comprehensive guidance for matching systemic therapy to individual patient genotype in advanced PPGL.",
    pmid: "42025325",
    date: "2026-04",
  },
  {
    title:
      "Genotype-location interaction defines the SSTR-PET phenotype in paragangliomas and pheochromocytomas",
    authors: "Imperiale A, Montanini F, Canu L, Rapizzi E, Pacak K, Taieb D, Berti V, et al.",
    journal: "Eur J Nucl Med Mol Imaging",
    year: 2026,
    doi: "10.1007/s00259-026-08117-5",
    topic: "Diagnosis & Pathology",
    description:
      "Multi-center study of 174 PPGLs (91 patients) demonstrating that SDHx genotype and anatomical location interact significantly (p<0.001) on all DOTATATE-PET parameters: SDHx-related PPGLs show uniform high SSTR uptake regardless of anatomical location, whereas sporadic PPGLs display a cranio-caudal gradient (highest uptake in head-and-neck, substantially lower in abdominal lesions). SDHx genotype versus sporadic disease in head-and-neck PGL was discriminated with 87.3% accuracy using SSTR-PET parameters alone. These findings define an SDHx-specific SSTR-PET phenotype with direct implications for DOTATATE-PET interpretation and PRRT eligibility assessment in SDH-deficient patients regardless of tumor location.",
    pmid: "42554827",
    date: "2026-08",
  },
  {
    title:
      "Belzutifan, A Hypoxia-Inducible Factor 2-Alpha Inhibitor, for Patients with Advanced Pheochromocytoma and Paraganglioma.",
    authors: "Jimenez C, Waguespack SG, Kaplan J, Habra MA, Varghese J.",
    journal: "J Clin Endocrinol Metab",
    year: 2026,
    doi: "10.1210/clinem/dgag324",
    topic: "Treatment & Trials",
    description:
      "Review of belzutifan's clinical development for pseudohypoxia-driven PPGLs, anchored by the LITESPARK-015 Phase 2 trial results: 85% disease control rate and 26% overall response rate in locally advanced or metastatic disease. Belzutifan is now the first oral and second FDA-approved therapy for metastatic PPGL, directly validating HIF-2α inhibition — the same pseudohypoxic mechanism driven by SDHx loss — as a clinical target in this disease.",
    pmid: "42573142",
    date: "2026-08",
  },
  {
    title:
      "First-in-human, open-label, single-arm phase 1 study of [211At] meta-astatobenzylguanidine in patients with pheochromocytoma or paraganglioma.",
    authors: "Okamoto S, Nomura K, Shiga T, et al.",
    journal: "Clin Cancer Res",
    year: 2026,
    doi: "10.1158/1078-0432.CCR-26-1047",
    topic: "Treatment & Trials",
    description:
      "Phase 1 dose-escalation study of [211At]MABG — an alpha-emitting astatine-211 MIBG analog — in 10 patients with refractory MIBG-avid pheochromocytoma or paraganglioma: no dose-limiting toxicities up to 2.1 MBq/kg, 1 partial response and 7 stable disease, with rapid systemic clearance (65% urinary excretion within 72 hours). Establishes clinical feasibility for alpha-particle MIBG therapy as a radiobiologically distinct complement to beta-particle 131I-MIBG and PRRT in MIBG-avid PPGLs.",
    pmid: "42490294",
    date: "2026-07",
  },
  {
    title:
      "SDHC c.397C>T-Related Pheochromocytomas and Paragangliomas: Insights from an International Study.",
    authors: "Parisien-La Salle S, Perreault F, Mahrokhian S, et al.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0296",
    topic: "Genetics & Syndromes",
    description:
      "International cohort study of 45 patients carrying the SDHC c.397C>T (p.Arg133Ter) founder variant — present in >40% of mutation-positive PGLs in French Canadians — characterizing its phenotype: 97.8% paragangliomas (59.1% head-and-neck, 27.3% thoracic, 13.6% abdominal), 11.1% metastatic disease at diagnosis, and 15.4% post-surgical recurrence over 7.9-year mean follow-up. SDHB IHC loss was confirmed in all available specimens, and the variant likely originated in France before migrating to Quebec and New England.",
    pmid: "42573129",
    date: "2026-08",
  },
  {
    title:
      "Genetic alterations of telomere maintenance pathways in paragangliomas.",
    authors: "Batini L, Lobato EC, Freitas-Castro F, et al.",
    journal: "Arch Endocrinol Metab",
    year: 2026,
    doi: "10.20945/2359-4292-2026-0050",
    topic: "Genetics & Syndromes",
    description:
      "Brazilian cohort of 79 pheochromocytomas and paragangliomas (53 non-metastatic, 26 metastatic) enriched for Cluster 1A germline variants (35.4%; SDHB 25.3%) found somatic TERT promoter PVs (c.-124C>T/C228T) in 2.5% overall — rising to 16.7% of SDHB-germline-positive metastatic patients — with TERT PVs co-occurring exclusively with germline SDHB PVs and associating with extra-adrenal location and metastatic disease; ATRX somatic variants were found in 11.5% but classified as likely benign. Quantifies the TERT/SDHB co-occurrence frequency in a PPGL cohort and directly supports the ATRX/TERT metastatic risk axis, where TERT promoter activation bypasses ATRX-loss-driven ALT to achieve telomere lengthening in the most aggressive SDHB-metastatic subset.",
    pmid: "42155081",
    date: "2026-08",
  },
  {
    title:
      "Pro-tumoural effects of vitamin C supplementation in a zebrafish model for SDHB-associated pheochromocytoma and paraganglioma.",
    authors: "Rapizzi E, Canu L, Bechmann N, et al.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-25-0370",
    topic: "Tumor Biology",
    description:
      "CRITICAL SAFETY SIGNAL: In a SDHB-deficient pheochromocytoma/paraganglioma zebrafish model, vitamin C (ascorbic acid) supplementation PROMOTED rather than suppressed tumor growth — a counterintuitive finding directly opposite to the hypothesized TET-rescue or pro-oxidant anti-tumor benefit. Plausible mechanisms for the pro-tumorigenic effect include reactivation of pro-survival gene programs silenced by CIMP hypermethylation, paradoxical HIF-1α survival pathway activation, or metabolic anaplerosis support. Clinically important for SDH-deficient patients: oral or IV vitamin C supplementation may be counterproductive in SDHB-PPGL until dedicated mammalian-model and prospective clinical data are available. Cited in this engine's Ascorbic Acid drug entry, which was downgraded from evidence_score 38/preclinical to 18/theoretical based on this finding.",
    pmid: "41404848",
    date: "2026-01",
  },
  {
    title:
      "Selective Internal Radiation Therapy (SIRT) for SDH-Deficient GIST Demonstrates Encouraging Durable Response Rates: An International Multicenter Case Series.",
    authors: "Berman ZT, Hohenberger P, Bulusu R, et al.",
    journal: "Cancers (Basel)",
    year: 2026,
    doi: "10.3390/cancers18162704",
    topic: "Treatment & Trials",
    description:
      "International multicenter retrospective series (n=12; 3 centers in US, Germany, and UK) of Y-90 selective internal radiation therapy (SIRT/radioembolization) for progressive, unresectable SDH-deficient GIST hepatic metastases: 66.7% objective response rate (1 CR, 7 PR), 100% disease control rate, only 1 grade ≥3 adverse event, and median overall survival not reached at 32-month follow-up. Suggests SDH-deficient GIST may be disproportionately radiosensitive and that liver-directed SIRT is a useful option when systemic therapies are limited.",
    pmid: "42650014",
    date: "2026-08",
  },
  {
    title:
      "Expanding the Morphologic, Clinical, and Molecular Spectrum of Succinate Dehydrogenase A (SDHA)-Deficient Renal Cell Carcinoma: A Case Series With Review of Literature",
    authors: "Kandukuri S, et al.",
    journal: "Am J Surg Pathol",
    year: 2026,
    doi: "10.1097/PAS.0000000000002611",
    topic: "Diagnosis & Pathology",
    description:
      "Five-patient multi-institutional case series of SDHA-deficient RCC documenting a morphologically distinct and clinically aggressive entity: papillary and nested architecture, higher histologic grade, and increased metastatic potential compared with other SDH-deficient RCC subtypes. A critical diagnostic pitfall is identified — SDHA IHC may yield false-negative results despite confirmed SDHA mutation, because residual protein from the intact allele can retain staining. SDHB IHC loss is the more reliable first-line screen; NGS is recommended whenever SDHB staining is lost regardless of SDHA IHC appearance.",
    pmid: "42687764",
    date: "2026-09",
  },
  {
    title:
      "Comprehensive Genomic Analysis in Hereditary Adrenal and Extra-Adrenal Paragangliomas",
    authors: "Purnaghshband H, Kim RH, et al.",
    journal: "Endocr Pathol",
    year: 2026,
    doi: "10.1007/s12022-026-09930-2",
    topic: "Genetics & Syndromes",
    description:
      "Toronto cohort study (n=110) comparing targeted gene panel sequencing versus whole-genome sequencing (WGS) in hereditary PPGL: WGS detected pathogenic/likely pathogenic variants in 85.7% of SDHB IHC-negative cases that were uninformative on targeted panels, including a complex SDHA inverted tandem duplication resolved only by optical genome mapping (OGM). Supports a tiered diagnostic approach — WGS as the essential second-line investigation when targeted panels are negative in SDHB IHC-negative tumors.",
    pmid: "42635851",
    date: "2026-08",
  },
  {
    title:
      "Succinate dehydrogenase germline mutation carriers: before tumours develop",
    authors: "Lim ES, Bayley JP, Gimenez-Roqueplo AP, Clifton-Bligh RJ, Richter S.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0282",
    topic: "Review / Overview",
    description:
      "Review of SDHx germline pathogenic variant carrier biology in the pre-tumor haploinsufficient state, consolidating genotype-phenotype penetrance differences, environmental and epigenetic factors that may push succinate and ROS above tumorigenic thresholds, and the biology of non-tumor tissues in healthy SDHx carriers — providing mechanistic context for surveillance strategies and the molecular triggers of tumor initiation.",
    pmid: "42626917",
    date: "2026-08",
  },
  {
    title:
      "Minigene-based characterization and classification of splice-associated variants in succinate dehydrogenase B",
    authors: "Köhler A, Baumann AA, Lewis N, et al.",
    journal: "NPJ Precis Oncol",
    year: 2026,
    doi: "10.1038/s41698-026-01685-7",
    topic: "Genetics & Syndromes",
    description:
      "Minigene system spanning SDHB exons 2–5 was used to functionally evaluate 48 splice-associated SDHB variants by targeted RNA sequencing in HEK293T cells: 38% received PVS1_Strong (RNA) evidence supporting pathogenicity, while 12 variants were reclassified from VUS to likely benign (downgrade). Overall, 50% of 26 classified variants were reclassified — demonstrating a scalable RNA-based approach that substantially improves clinical interpretation of SDHB splice-site variants for hereditary paraganglioma/pheochromocytoma risk assessment.",
    pmid: "42711465",
    date: "2026-09",
  },
  {
    title:
      "Somatic-only SDHD variant with tumor-specific loss of heterozygosity in metastatic carotid body tumor: a case report with review of literature",
    authors: "Kasahara K, Yoshihama K, Idei K, et al.",
    journal: "Endocr J",
    year: 2026,
    doi: "10.1507/endocrj.EJ26-0224",
    topic: "Case Reports",
    description:
      "First documented case of a metastatic carotid body tumor driven by a somatic-only (non-germline) SDHD pathogenic variant with tumor-specific loss of heterozygosity (LOH), confirmed negative on conventional germline testing. Demonstrates that SDH-deficient paraganglioma can arise through somatic mosaicism or tumor-restricted two-hit inactivation without an inherited predisposition — with direct clinical implication that germline-negative patients still require tumor-level SDH genomic profiling to identify actionable SDH deficiency.",
    pmid: "42732958",
    date: "2026-09",
  },
  {
    title:
      "Investigating the clinical utility of plasma succinate with insights from a Sdhb deficient murine model",
    authors: "Cole Y, Abramovich I, Fernandez-Garcia J, et al.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0323",
    topic: "Diagnosis & Pathology",
    description:
      "Prospective plasma metabolomics study in SDHx germline carriers establishing plasma succinate as a biomarker for SDH-deficient tumour diagnosis and surveillance. Plasma succinate levels correlated with tumour burden and distinguished carriers with active disease from unaffected carriers and healthy controls. Validated mechanistically in a Sdhb-deficient murine model showing elevated adrenal succinate. Supports longitudinal succinate measurement as a non-invasive biomarker for early detection and treatment response monitoring in SDH-deficient tumours.",
    pmid: "42758527",
    date: "2026-09",
  },
  {
    title:
      "Succinate dehydrogenase (SDHB, SDHC, SDHD) gene variants significantly modify clinical outcomes in paraganglioma-pheochromocytoma but have a limited impact on head and neck paraganglioma.",
    authors: "Bayley JP, Fishbein L, Akker S, et al.",
    journal: "Genet Med",
    year: 2026,
    doi: "10.1016/j.gim.2026.102725",
    topic: "Genetics & Syndromes",
    description:
      "The largest SDH genotype-phenotype study to date (N=2706 patients, 57 centres worldwide) demonstrates that variant type — missense versus protein-truncating — has a major tissue-specific differential impact on thoraco-abdominal PPGL clinical outcomes (metastasis risk, age of diagnosis) but little impact on head and neck paraganglioma. Specific novel findings include significantly earlier PPGL diagnosis in SDHB versus SDHD/SDHC carriers and elevated metastasis risk for paediatric HNPGL, with direct implications for SDHx variant-stratified surveillance protocols.",
    pmid: "42813377",
    date: "2026-09",
  },
  {
    title:
      "Molecular clusters and precision medicine in pheochromocytomas and paragangliomas.",
    authors: "Almeida MQ, Dahia PLM, Robledo M.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0258",
    topic: "Review / Overview",
    description:
      "Comprehensive review of the molecular cluster framework for pheochromocytomas and paragangliomas (PPGLs), covering cluster 1 (pseudohypoxia/SDHx/VHL/EPAS1), cluster 2 (kinase signaling/RET/NF1/TMEM127/MAX), and cluster 3 (Wnt/cortical admixture), with discussion of precision medicine opportunities — including PRRT, targeted therapies, and emerging immunotherapy approaches — aligned to cluster biology.",
    pmid: "42626933",
    date: "2026-09",
  },
  {
    title:
      "Pediatric Gastric GIST With SDHA Truncation Despite Retained SDHB Staining: A Case Report.",
    authors: "Tanimura R, Korogi M, Otaka R, Jones RL.",
    journal: "J Pediatr Hematol Oncol",
    year: 2026,
    doi: "10.1097/MPH.0000000000003262",
    topic: "Diagnosis & Pathology",
    description:
      "Case report of a pediatric gastric GIST carrying a germline SDHA truncating variant in which SDHB immunohistochemistry was retained — a diagnostically important pitfall because retained SDHB IHC is typically used as a surrogate to exclude SDH deficiency. Demonstrates that SDHA truncation can escape the standard SDHB IHC screen, with implications for molecular testing protocols in pediatric GIST.",
    pmid: "42611605",
    date: "2026-08",
  },
  {
    title:
      "Effects of a GLP-1 agonist and anti-diabetic therapies on pheochromocytoma/paraganglioma growth",
    authors: "Wang K, Stempfle P, Hamati J, et al.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0283",
    topic: "Treatment & Trials",
    description:
      "Fresh patient-derived primary cultures from 54 PPGLs included 8 cluster 1 tumors and 18 cluster 2/3 tumors (4 with RET pathogenic variants). Semaglutide showed significant anti-tumor effects in cluster 1 cultures; high-dose semaglutide promoted growth in 3 tumors with germline RET variants (MEN2), but not in one with a somatic RET variant. Cluster 1 is not an SDH-only subgroup, and these culture findings do not establish clinical efficacy in SDH-deficient tumors. Clinical correlations from 67 PROSPHEO participants were observational; prospective confirmation is required. No drug candidate or treatment recommendation is added.",
    pmid: "42847129",
    date: "2026-10",
  },
  {
    title:
      "Potential for pathogenic protein acylation in succinate dehydrogenase-deficient pheochromocytoma and paraganglioma",
    authors: "Zhou SX, Maher LJ.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0243",
    topic: "Tumor Biology",
    description:
      "Discusses how lysine acylation by acetyl-CoA and succinyl-CoA links the metabolome and proteome, and why SDH-loss chromaffin-cell models offer an opportunity to investigate protein acylation in pheochromocytoma/paraganglioma. Explores possible diagnostic and therapeutic research directions; the abstract does not establish a validated biomarker, treatment benefit, quantified metabolite increase or proteome-wide acylation result in SDH-deficient PPGL.",
    pmid: "42847134",
    date: "2026-10",
  },
  {
    title:
      "Tyrosine Kinase Inhibitors in Metastatic Pheochromocytomas and Paragangliomas: An Updated Systematic Review and Meta-Analysis.",
    authors: "Xu X, Liu Q, Xu S, Ikram AH, Ndikuriyo HP, Wang Y, et al.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0201",
    topic: "Treatment & Trials",
    description:
      "Meta-analysis of 11 studies (4 observational and 7 interventional; 246 mPPGL patients) with pooled ORR 27.7%, DCR 84.2%, median PFS 13.4 months and median OS 26.7 months. SDHB-related disease had numerically higher ORR (36.8% vs 20.1%, P=0.06) and DCR (92.2% vs 78.5%, P=0.269), neither statistically significant. Pooled non-sunitinib TKIs had higher ORR (36.9% vs 21.2%, P=0.04) and DCR (94.5% vs 72.6%, P=0.001) than sunitinib. These subgroup comparisons across studies and agents do not establish cabozantinib superiority over sunitinib, superiority in SDH-deficient patients, or an SDHB predictive biomarker. They support TKI activity in metastatic PPGL generally.",
    pmid: "42873233",
    date: "2026-10",
  },
  {
    title: "Tumor risks and surveillance outcomes in SDHA variant carriers",
    authors:
      "Ellis K, Christensen D, Beiringer J, Naumer A, Vagher J, Wiggins R, McCrary H, Buchmann L",
    journal: "Endocr Oncol",
    year: 2026,
    doi: "10.1530/EO-26-0048",
    topic: "Genetics & Syndromes",
    description:
      "Retrospective single-institution cohort (University of Utah Huntsman Cancer Institute) of 106 SDHA likely pathogenic/pathogenic variant carriers with longitudinal surveillance follow-up. 15% had a personal history of an SDHA-associated tumor; 47% of identified tumors were metastatic or showed malignant behavior. Over 10 years of high-risk screening, zero previously unidentified SDHA-associated tumors were found. Supports an SDHA-specific screening approach while noting higher malignant behavior in affected carriers compared with sporadic disease.",
    pmid: "42762005",
    date: "2026-01",
  },
  {
    title:
      "A multistakeholder call for belzutifan biomarker data in advanced pheochromocytoma and paraganglioma.",
    authors: "Toledo RA, Arenillas C, Dahia PLM, et al.",
    journal: "Trends Endocrinol Metab",
    year: 2026,
    doi: "10.1016/j.tem.2026.06.007",
    topic: "Treatment & Trials",
    description:
      "Multistakeholder commentary calling for clinical-trial genomic correlates and outcome data to clarify belzutifan efficacy across molecularly heterogeneous advanced pheochromocytomas and paragangliomas. This is a call for biomarker data, not a new efficacy study or a validated predictor of response; it does not establish SDH-genotype-specific benefit or justify a drug evidence-score change.",
    pmid: "42481355",
    date: "2026-07",
  },
  {
    title:
      "Clinical characteristics and prognosis of SDHD pathogenic variant carriers: a systematic review and meta-analysis.",
    authors: "Lian X, Shen L, Song J, Pang M, Zhong Y, Zhang H, Xing Y, Tung TH, Shen B.",
    journal: "J Med Genet",
    year: 2026,
    doi: "10.1136/jmg-2025-111235",
    topic: "Genetics & Syndromes",
    description:
      "Systematic review and meta-analysis quantifying age-specific penetrance and clinical outcomes in SDHD germline pathogenic variant carriers. Pooled age-specific penetrance increases from 20% (95% CI 16–25%) at age 20 to 58% at age 40 and 82% (95% CI 75–90%) at age 60. Among carriers with tumours: 75% have multifocal disease, 3% have metastatic disease, and 1% mortality. Provides evidence-based penetrance estimates for lifelong surveillance counselling in SDHD carriers; limitations include scarcity of data linking specific SDHD variants to metastatic phenotype.",
    pmid: "41986136",
    date: "2026-07",
  },
  {
    title:
      "Mitochondrial Complex II in the regulation of immunopathology.",
    authors: "Yamamoto A, Sumii Y, Reddy P.",
    journal: "Trends Immunol",
    year: 2026,
    doi: "10.1016/j.it.2026.07.013",
    topic: "Tumor Biology",
    description:
      "Review covering how SDH (Mitochondrial Complex II) governs immunopathology via its control of succinate signalling, redox state, and chromatin regulation. In immune cells, SDH loss activates the succinate–HIF-1α–IL-1β macrophage axis and suppresses T-cell cytotoxicity. In target tissues, SDHA loss promotes succinate-driven epigenetic reprogramming and inflammatory memory. Critically for therapeutic targeting: SDH loss in tumours increases antigen presentation and tumour susceptibility to T-cell killing — providing a mechanistic basis for immunotherapy strategies in pseudohypoxic, SDH-deficient cancers.",
    pmid: "42613239",
    date: "2026-08",
  },
  {
    title:
      "A mitochondrial antioxidant axis fuels iron addiction in colorectal cancer.",
    authors: "Sun LJ, DeNicola GM.",
    journal: "Cell Metab",
    year: 2026,
    doi: "10.1016/j.cmet.2026.06.011",
    topic: "Tumor Biology",
    description:
      "Commentary contextualising the finding that active succinate dehydrogenase reduces coenzyme Q to ubiquinol (CoQH₂), which scavenges lipid hydroperoxides on mitochondrial membranes as a membrane-embedded radical-trapping antioxidant. SDH-deficient tumours that lack this CoQH₂ generation become selectively dependent on the SLC7A11/GSH/GPX4 axis for lipid ROS detoxification and are sensitized to ferroptosis when SLC7A11 is inhibited by sulfasalazine.",
    pmid: "42551410",
    date: "2026-08",
  },
  {
    title:
      "Germline Pathogenic Variants in Succinate Dehydrogenase Genes: Implications from a Single Institution Study.",
    authors: "Awasty SS, Fisher C, Brock PL, Kirschner LS.",
    journal: "Endocr Oncol",
    year: 2026,
    doi: "10.1530/EO-25-0113",
    topic: "Genetics & Syndromes",
    description:
      "Single-institution 10-year natural history study of 156 SDHx germline pathogenic variant carriers at Ohio State Medical Center. SDHB variants were the most common overall; in probands referred for non-PPGL tumours (e.g., GIST), SDHA variants were the most common while SDHD was never detected through non-PPGL workup. Rate of new tumour development was less than 5% in carriers with no tumour at initial presentation. A subset carried variants in a second cancer-associated gene. Supports gene-specific surveillance tailoring and suggests reconsideration of surveillance frequency for tumour-free SDHx carriers.",
    pmid: "42925006",
    date: "2026-10",
  },
  {
    title:
      "Distinct proteomic and acylproteomic adaptations to succinate dehydrogenase loss in two cell contexts.",
    authors: "Zhou SX, Madden B, Charlesworth MC, Hitosugi T, Favier J, Maher LJ.",
    journal: "J Biol Chem",
    year: 2026,
    doi: "10.1016/j.jbc.2026.113719",
    topic: "Tumor Biology",
    description:
      "Direct demonstration that SDH loss drives cell-type-specific metabolic reprogramming in a PPGL-relevant cell model: immortalized mouse chromaffin cells (imCCs, chromaffin-lineage) with SDH loss specifically upregulate fatty acid β-oxidation (FAO) activity — confirmed by stable isotope tracing and pharmacologic FAO inhibition — while this upregulation is absent in SDH-loss immortalized mouse embryonic fibroblasts (iMEFs). Both cell types show energy deficiency, but only the chromaffin-lineage cells compensate via FAO. Proteomic analysis reveals significant upregulation of mitochondrial proteins including TCA cycle and FAO enzymes in imCCs with SDH loss. Establishes CPT1-dependent FAO as a chromaffin-cell-specific metabolic dependency and therapeutic vulnerability in SDH-deficient PPGL, and provides a mechanistic explanation for why SDH mutations cause tumors preferentially in chromaffin-lineage tissues.",
    pmid: "42982179",
    date: "2026-11",
  },
  {
    title:
      "Immune Subtypes of PPGL: Genomic Determinants and Therapeutic Implications",
    authors: "Robledo M, Salazar-Hidalgo ME, Arroba E, Cascón A",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0295",
    topic: "Tumor Biology",
    description:
      "Comprehensive review of immune subtypes in PPGL correlated with genomic subtypes. SDHx (pseudohypoxic cluster) → immunosuppressive TME enriched in fibroblast-like perivascular cells shaped by succinate accumulation and HIF-2α. MAML3 fusion → PD-L1 overexpression + CD8+/NK infiltration. ATRX mutations and TERT activation modulate immune contexture and metastatic risk. Calls for molecularly stratified trials: belzutifan for pseudohypoxic (SDHx), checkpoint inhibition for MAML3+ and immune-enriched kinase signaling subtypes.",
    pmid: "43023874",
    date: "2026-11",
  },
  {
    title:
      "Tim-3 Sustains Tumor Treg Stability and Function, Limiting Checkpoint Blockade Therapy Efficacy",
    authors:
      "Banerjee H, Onyekachi OV, Nieves-Rosado H, Murter BM, Kulkarni A, Pandey SP, Cardona E, Dougherty JE, Li H, Upadhyay P, Hinterleitner R, Ferris RL, Kane LP",
    journal: "Cancer Immunol Res",
    year: 2026,
    doi: "10.1158/2326-6066.CIR-25-0687",
    topic: "Tumor Biology",
    description:
      "Establishes in syngeneic murine tumour models that Tim-3 on tumour-infiltrating Tregs is required for their stability and immunosuppressive function via Akt/FOXO1 signalling. Tim-3 deletion in Tregs (whole-body or Treg-specific, including delayed deletion post-inoculation) delays T-cell exhaustion and lowers tumour burden without altering peripheral homeostasis. Tim-3 Treg deletion cooperates with PD-1 blockade to sensitize immunotherapy-resistant tumour models. Human clinical trial correlation: decreased Tim-3+ tumour Tregs associated with responsiveness to PD-1/LAG-3 combination blockade. Directly anchors the Treg arm of Mechanism 77 (SDH loss → immunosuppressive TME → TIM-3+ Treg stabilisation → sabatolimab).",
    pmid: "42455126",
    date: "2026-10",
  },
  {
    title:
      "TIM3 Blockade with Hypomethylating Therapy Restores NK Cell and Cytotoxic CD4+ T-cell Activity in Patients with AML or MDS",
    authors:
      "Huuhtanen J, Forstén S, Ford B, Smolander J, Brück O, Lundgren S, Kreutzman A, Dufva O, Kankainen M, Ilander M, Lähteenmäki H, Kasanen T, Klievink J, Leitner J, Steinberger P, Kontro M, Pelletier MR, Lähdesmäki H, Sabatos-Peyton C, Rinne ML, Porkka K, Peltonen K, Mustjoki S",
    journal: "Cancer Immunol Res",
    year: 2026,
    doi: "10.1158/2326-6066.CIR-26-0160",
    topic: "Treatment & Trials",
    description:
      "Phase Ib pharmacodynamic analysis of sabatolimab + decitabine (NCT03066648) in AML/MDS using scRNA-seq and TCR-seq. Establishes that TIM-3 is broadly expressed on NK cells, myeloid cells, and T cells — unlike CTLA-4/PD-1 which are T-cell-restricted. Sabatolimab treatment induced cytotoxic NK cell subset expansion and enhanced type I IFN signalling. Responders showed expansion of cytotoxic CD4+ T cells and B cells. Mechanistically distinct from anti-PD-1 and anti-CTLA-4. Anchors the NK cell and myeloid arm of Mechanism 77 (TIM-3 broadly expressed on NK/myeloid cells; sabatolimab restores NK cytotoxicity via TIM-3 blockade in immunosuppressive contexts).",
    pmid: "42599272",
    date: "2026-11",
  },
  {
    title:
      "SDHB deficiency silences ABCB1 expression and confers therapeutic vulnerability across multiple cancer types",
    authors: "Guo Q, Zhen A, Howitt BE, Annes JP",
    journal: "bioRxiv",
    year: 2026,
    doi: "10.64898/2026.10.29.761968",
    topic: "Tumor Biology",
    description:
      "Preprint demonstrating that SDHB-deficient cells have markedly reduced ABCB1 (MDR1/P-glycoprotein) expression, confirmed across human SDHB-deficient PPGL, RCC, and GIST samples but absent in IDH- or FH-deficient tumors. High-throughput drug screening in isogenic SDHB-deficient UOK269 renal carcinoma cells found preferential cytotoxicity of known ABCB1-substrate compounds. KDM4A histone demethylase is downregulated in SDHB-deficient tumors; KDM4A loss or inhibition is sufficient to reduce ABCB1 expression, globally increase H3K9me3, and sensitize cells to cytotoxic ABCB1 substrates. SDHB-mutant PPGL patients treated with vincristine-containing chemotherapy showed significantly longer progression-free survival than non-SDHB patients, providing a rationale for repurposing vincristine and related ABCB1-substrate vinca alkaloids in SDHB-deficient cancers.",
    pmid: "43060400",
    date: "2026-11",
  },
  {
    title:
      "Paraganglioma and phaeochromocytoma: a review of current guidelines and new diagnostic and therapeutic approaches",
    authors: "Casey RT, Lussey-Lepoutre C",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0310",
    topic: "Review / Overview",
    description:
      "Comprehensive 2026 guidelines review for PPGL management. Genotype-first diagnostic strategy; structured surveillance by mutation subtype. Targeted therapeutics: belzutifan (HIF-2α, Cluster 1/SDHx), selpercatinib/pralsetinib (RET, Cluster 2). Novel theranostics, paediatric protocols, updated histopathological criteria, and emerging predictive biomarkers for metastatic risk. Provides clinical context for HIF-2α–targeting and genomics-driven treatment selection in SDH-deficient PPGL.",
    pmid: "42820462",
    date: "2026-10",
  },
  {
    title:
      "Augmentation of Phospholipid Concentrations and Lipid Raft Signaling in SDHB Knockdown Cells After SCD1 Silencing",
    authors: "Bala N, Ghayee HK, Alli AA",
    journal: "Biomolecules",
    year: 2026,
    doi: "10.3390/biom16111630",
    topic: "Tumor Biology",
    description:
      "Mechanistic study showing that SDHB knockdown (KD) in hPheo1 cells alters SCD1-dependent phospholipid composition and lipid raft signaling. SCD1 siRNA reduces phospholipid concentrations in both WT and SDHB KD cells. Extracellular vesicles from these cells activate lipid raft signaling in recipient cells, an effect blunted by SCD1 silencing. Notably, SDHB KD cells expressed less SCD1 protein than WT — indicating that SDH loss does not drive SCD1 upregulation. Establishes that SCD1-dependent phospholipid metabolism is altered in SDHB-deficient chromaffin cells and that SCD1 siRNA modulates this, but the direction of effect makes SCD1 inhibition a complex target in this context.",
    pmid: "43090019",
    date: "2026-11",
  },
  {
    title:
      "Investigating the clinical utility of plasma succinate with insights from an Sdhb-deficient murine model",
    authors: "Cole YC, Abramovich I, Fernandez-Garcia J, et al.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0323",
    topic: "Diagnosis & Pathology",
    description:
      "Prospective plasma metabolomics in SDHx germline variant carriers demonstrates that plasma succinate is elevated in SDHx carriers and correlates with tumor burden; serial measurements provide disease surveillance utility. Validated in an Sdhb-deficient murine adrenal model, with species-specific differences in circulating succinate levels noted.",
    pmid: "42758527",
    date: "2026-10",
  },
  {
    title:
      "Succinate and immunometabolic remodeling in SDH-deficient pheochromocytoma and paraganglioma: immune microenvironment, mechanistic evidence, and therapeutic opportunities",
    authors: "Liu X, Shang J",
    journal: "Front Immunol",
    year: 2026,
    doi: "10.3389/fimmu.2026.1980511",
    topic: "Tumor Biology",
    description:
      "Narrative review rigorously separating direct human SDH-PPGL observations from inferred mechanisms; best clinical support identified for sunitinib (randomized 12-month PFS benefit, 36% vs 19% placebo) and belzutifan (ORR 26%) in SDH-PPGL. Establishes succinate as a plausible but context-dependent contributor to immune states in SDH-deficient PPGL, not a universal cause of immune escape, and surveys emerging therapeutic strategies targeting the pseudohypoxic–immune axis.",
    pmid: "43178492",
    date: "2026-11",
  },
  {
    title:
      "Recent Advances in Succinate Dehydrogenase Deficient Gastrointestinal Stromal Tumor Systemic Therapies",
    authors: "Dedousis D, Gadra E, Van Galen J, von Mehren M",
    journal: "Curr Treat Options Oncol",
    year: 2025,
    doi: "10.1007/s11864-025-01304-w",
    topic: "Treatment & Trials",
    description:
      "Systematic review (Dec 2021–Sep 2024) of systemic treatment for SDH-deficient GIST, covering agents used for other GIST subtypes and those approved in other cancers. Identifies olverembatinib and rogaratinib as having demonstrated promising activity in pre-clinical models and small SDH-deficient GIST cohorts; reviews immune checkpoint inhibitors, temozolomide, and combination strategies including INBRX-109 and olaparib.",
    pmid: "40045030",
    date: "2025-03",
  },
  {
    title:
      "One Disease, Heterogeneous Phenotype: Revealing Inter-Lesional Uptake and Textural Heterogeneity in Multifocal PPGLs Using SSTR-PET.",
    authors: "Imperiale A, Montanini F, Baltzinger P, et al.",
    journal: "Endocr Relat Cancer",
    year: 2026,
    doi: "10.1530/ERC-26-0464",
    topic: "Diagnosis & Pathology",
    description:
      "Retrospective 68Ga-DOTATOC PET study of 33 patients with multifocal PPGL (29 with SDHx variants, mostly SDHD head-and-neck disease) and 104 lesions. The median within-patient ratio of highest to lowest lesion SUVmax was 3.37 overall and 3.67 in the SDHx subgroup. Concordance was very poor, so uptake in a single lesion may not represent the full tumour burden.",
    pmid: "43159289",
    date: "2026-12",
  },
  {
    title:
      "Linking genotype to imaging phenotype: increased SSTR PET/CT uptake in cluster 1A compared to sporadic phaeochromocytomas and paragangliomas.",
    authors: "Dahlmann P, Geuss M, Skawran S, et al.",
    journal: "Eur J Nucl Med Mol Imaging",
    year: 2026,
    doi: "10.1007/s00259-026-08265-8",
    topic: "Diagnosis & Pathology",
    description:
      "Bicentric retrospective study of 63 patients with paraganglioma who had somatostatin-receptor PET/CT. Tracer uptake was higher in cluster 1A paragangliomas (n=28) than in sporadic tumours, with increased uptake also observed in the SDHB-associated group (n=19). The study measured imaging uptake, not treatment outcomes; prospective validation is needed.",
    pmid: "43113805",
    date: "2026-12",
  },
  {
    title: "Succinate dehydrogenase defects as a cause of parathyroid adenomas.",
    authors: "Ouf M, Alkaissi H, Liu Y, et al.",
    journal: "J Endocr Soc",
    year: 2027,
    doi: "10.1210/jendso/bvag284",
    topic: "Genetics & Syndromes",
    description:
      "In a cohort of 405 patients with SDHx-related pheochromocytoma/paraganglioma, two had primary hyperparathyroidism; their parathyroid adenomas (germline SDHB and SDHD variants) showed loss of heterozygosity or allelic imbalance, with SDHB staining lost in the SDHD-mutated tumour but retained in the SDHB-mutated one. The authors propose SDH-deficient parathyroid adenoma as a possible new phenotype, but two cases are too few to establish it.",
    pmid: "43229890",
    date: "2026-12",
  },
  {
    title:
      "Intense 18F-FDG Uptake in an SDH-deficient Gastrointestinal Stromal Tumor With a Germline Pathogenic Variant in SDHA.",
    authors: "Yoshimi H, Koyasu S, Okumura S, et al.",
    journal: "Clin Nucl Med",
    year: 2026,
    doi: "10.1097/RLU.0000000000006904",
    topic: "Case Reports",
    description:
      "Case report of a 23-year-old woman with a 10-cm gastric SDH-deficient GIST (SDHB-negative, KIT-positive, germline SDHA variant) that showed very intense FDG uptake (SUVmax 30.5) and was initially biopsied as adenocarcinoma. The authors suggest a multinodular gastric mass with intense FDG uptake may prompt suspicion of SDH-deficient GIST; this is a single case.",
    pmid: "43257917",
    date: "2026-12",
  },
];
