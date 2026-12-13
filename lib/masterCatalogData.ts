// Master catalog generated from user specification PDF (98 products)

export interface MasterCatalogVariant {
  strength: string;
  size: string;
  sku: string;
  price: number;
}

export interface MasterCatalogProduct {
  id: string;
  name: string;
  slug: string;
  category: string;
  basePrice: number;
  description: string;
  purity: string;
  dosageOptions: string[];
  variants: MasterCatalogVariant[];
  image: string;
  isSpray: boolean;
  featured?: boolean;
}

export const MASTER_CATEGORIES = [
  "GLP-1 & Metabolic Research Compounds",
  "Healing & Recovery Research Compounds",
  "Growth Hormone Secretagogue Research Compounds",
  "Longevity & Anti-Aging Research Compounds",
  "Cognitive & Nootropic Research Compounds",
  "Cosmetic & Skin Research Compounds",
  "Sexual & Hormonal Research Compounds",
  "Nasal Sprays",
  "Reconstitution & Lab Supplies",
];

export const MASTER_PRODUCTS: MasterCatalogProduct[] = [
  {
    id: "5-amino-1mq",
    name: "5-Amino-1MQ",
    slug: "5-amino-1mq",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 46.98,
    description: "Lyophilized 5-Amino-1MQ research reagent prepared for in-vitro metabolic pathway and incretin receptor binding studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg","50mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "5AMINO-10MG",
                    "price": 46.98
          },
          {
                    "strength": "50mg",
                    "size": "Single",
                    "sku": "5AMINO-50MG",
                    "price": 55.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "5-amino-1mq-spray",
    name: "5-Amino-1MQ Spray",
    slug: "5-amino-1mq-spray",
    category: "Nasal Sprays",
    basePrice: 84.99,
    description: "Laboratory-grade 5-Amino-1MQ Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["50mg"],
    variants: [
          {
                "strength": "50mg",
                "size": "Single",
                "sku": "SPR-5AMINO-50MG",
                "price": 84.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "ahk-cu",
    name: "AHK-CU",
    slug: "ahk-cu",
    category: "Cosmetic & Skin Research Compounds",
    basePrice: 41.98,
    description: "Lot-tested AHK-CU compound formulated for controlled in-vitro pigmentation and dermal-cell culture models.",
    purity: "≥99.0% Purity",
    dosageOptions: ["50mg","100mg"],
    variants: [
          
          {
                    "strength": "50mg",
                    "size": "Single",
                    "sku": "AHKCU-50MG",
                    "price": 41.98
          },
          {
                    "strength": "100mg",
                    "size": "Single",
                    "sku": "AHKCU-100MG",
                    "price": 46.98
          }

    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "ahk-cu-spray",
    name: "AHK-Cu Spray",
    slug: "ahk-cu-spray",
    category: "Nasal Sprays",
    basePrice: 64.99,
    description: "Metered AHK-Cu Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["50mg", "100mg"],
    variants: [
          {
                "strength": "50mg",
                "size": "Single",
                "sku": "SPR-AHKCU-50MG",
                "price": 64.99
          },
          {
                "strength": "100mg",
                "size": "Single",
                "sku": "SPR-AHKCU-100MG",
                "price": 74.99
          }
    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "aod9604",
    name: "AOD9604",
    slug: "aod9604",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 55.98,
    description: "High-purity AOD9604 lyophilized compound supplied for non-clinical cellular glucose and energy-signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "AOD9604-5MG",
                    "price": 55.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "AOD9604-10MG",
                    "price": 71.98
          }

    ],
    image: "/assets/shelf_vial_glp3rta.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "aod9604-spray",
    name: "AOD9604 Spray",
    slug: "aod9604-spray",
    category: "Nasal Sprays",
    basePrice: 69.99,
    description: "Lot-verified AOD9604 Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg", "10mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-AOD960-5MG",
                "price": 69.99
          },
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-AOD960-10MG",
                "price": 84.99
          }
    ],
    image: "/assets/shelf_vial_glp3rta.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "ara-290",
    name: "ARA-290",
    slug: "ara-290",
    category: "Healing & Recovery Research Compounds",
    basePrice: 55.98,
    description: "Research-grade ARA-290 lyophilized peptide supplied for in-vitro cellular migration and tissue-repair signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "ARA290-10MG",
                    "price": 55.98
          }

    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "ara-290-spray",
    name: "ARA-290 Spray",
    slug: "ara-290-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Laboratory-grade ARA-290 Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-ARA290-10MG",
                "price": 59.99
          }
    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "bac-water",
    name: "BAC Water",
    slug: "bac-water",
    category: "Reconstitution & Lab Supplies",
    basePrice: 9.00,
    description: "Sterile BAC Water laboratory diluent prepared for non-clinical peptide reconstitution and analytical workflows.",
    purity: "≥99.0% Purity",
    dosageOptions: ["3mL","10mL","30mL"],
    variants: [
          
          {
                    "strength": "3mL",
                    "size": "Single",
                    "sku": "BAC-3ML",
                    "price": 9
          },
          {
                    "strength": "10mL",
                    "size": "Single",
                    "sku": "BAC-10ML",
                    "price": 15
          },
          {
                    "strength": "30mL",
                    "size": "Single",
                    "sku": "BAC-30ML",
                    "price": 28
          }

    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "bpc-157",
    name: "BPC-157",
    slug: "bpc-157",
    category: "Healing & Recovery Research Compounds",
    basePrice: 39.98,
    description: "Research-grade BPC-157 lyophilized peptide supplied for in-vitro cellular migration and tissue-repair signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "BPC157-5MG",
                    "price": 39.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "BPC157-10MG",
                    "price": 46.98
          }

    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: false,
    featured: true,
  },
  {
    id: "bpc-157-tb-500-blend",
    name: "BPC-157 / TB-500 Blend",
    slug: "bpc-157-tb-500-blend",
    category: "Healing & Recovery Research Compounds",
    basePrice: 55.98,
    description: "Purified BPC-157 / TB-500 Blend laboratory reagent prepared for non-clinical extracellular matrix and angiogenic pathway studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg/5mg","10mg/10mg"],
    variants: [
          
          {
                    "strength": "5mg/5mg",
                    "size": "Single",
                    "sku": "BPCTB-5MG5MG",
                    "price": 55.98
          },
          {
                    "strength": "10mg/10mg",
                    "size": "Single",
                    "sku": "BPCTB-10MG10MG",
                    "price": 69.98
          }

    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: false,
    featured: true,
  },
  {
    id: "bpc-157-tb-500-blend-spray",
    name: "BPC-157 / TB-500 Blend Spray",
    slug: "bpc-157-tb-500-blend-spray",
    category: "Nasal Sprays",
    basePrice: 84.99,
    description: "Lot-verified BPC-157 / TB-500 Blend Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg/5mg", "10mg/10mg"],
    variants: [
          {
                "strength": "5mg/5mg",
                "size": "Single",
                "sku": "SPR-BPCTB5-5MG5MG",
                "price": 84.99
          },
          {
                "strength": "10mg/10mg",
                "size": "Single",
                "sku": "SPR-BPCTB5-10MG10MG",
                "price": 109.99
          }
    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "bpc-157-spray",
    name: "BPC-157 Spray",
    slug: "bpc-157-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Metered BPC-157 Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg", "10mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-BPC157-5MG",
                "price": 59.99
          },
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-BPC157-10MG",
                "price": 74.99
          }
    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "cagrilintide",
    name: "Cagrilintide",
    slug: "cagrilintide",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 60.98,
    description: "High-purity Cagrilintide lyophilized compound supplied for non-clinical cellular glucose and energy-signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "CAGRILINTIDE-5MG",
                    "price": 60.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "CAGRILINTIDE-10MG",
                    "price": 67.98
          }

    ],
    image: "/assets/shelf_vial_glp3rta.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "cagrilintide-spray",
    name: "Cagrilintide Spray",
    slug: "cagrilintide-spray",
    category: "Nasal Sprays",
    basePrice: 89.99,
    description: "Lot-verified Cagrilintide Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-CAGRIL-10MG",
                "price": 89.99
          }
    ],
    image: "/assets/shelf_vial_glp3rta.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "cjc-1295-ipamorelin",
    name: "CJC-1295 / Ipamorelin",
    slug: "cjc-1295-ipamorelin",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 55.98,
    description: "Lyophilized CJC-1295 / Ipamorelin research peptide supplied for in-vitro pituitary receptor signaling and pulse-kinetics assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg/10mg"],
    variants: [
          
          {
                    "strength": "10mg/10mg",
                    "size": "Single",
                    "sku": "CJCIPA-10MG10MG",
                    "price": 55.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "cjc-1295-ipamorelin-spray",
    name: "CJC-1295 / Ipamorelin Spray",
    slug: "cjc-1295-ipamorelin-spray",
    category: "Nasal Sprays",
    basePrice: 84.99,
    description: "Laboratory-grade CJC-1295 / Ipamorelin Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg/5mg"],
    variants: [
          {
                "strength": "5mg/5mg",
                "size": "Single",
                "sku": "SPR-CJCIPA-5MG5MG",
                "price": 84.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "cjc-1295-no-dac",
    name: "CJC-1295 No DAC",
    slug: "cjc-1295-no-dac",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 51.98,
    description: "Lot-verified CJC-1295 No DAC reagent formulated for controlled in-vitro endocrine receptor binding and assay calibration.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "CJC-NODAC-5MG",
                    "price": 51.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "CJC-NODAC-10MG",
                    "price": 60.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "cjc-1295-no-dac-spray",
    name: "CJC-1295 No DAC Spray",
    slug: "cjc-1295-no-dac-spray",
    category: "Nasal Sprays",
    basePrice: 94.99,
    description: "Metered CJC-1295 No DAC Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-CJC129-10MG",
                "price": 94.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "cjc-1295-with-dac",
    name: "CJC-1295 with DAC",
    slug: "cjc-1295-with-dac",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 67.98,
    description: "High-purity CJC-1295 with DAC compound prepared for non-clinical ghrelin-receptor and somatotropic pathway investigations.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "CJC-DAC-5MG",
                    "price": 67.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "CJC-DAC-10MG",
                    "price": 71.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "cjc-1295-with-dac-spray",
    name: "CJC-1295 with DAC Spray",
    slug: "cjc-1295-with-dac-spray",
    category: "Nasal Sprays",
    basePrice: 84.99,
    description: "Lot-verified CJC-1295 with DAC Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-CJCWDA-5MG",
                "price": 84.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "dhea",
    name: "DHEA",
    slug: "dhea",
    category: "Longevity & Anti-Aging Research Compounds",
    basePrice: 70.00,
    description: "Purified DHEA laboratory reagent prepared for in-vitro cellular senescence, telomere, and mitochondrial studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "DHEA-10MG",
                "price": 70.0
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "dihexa",
    name: "Dihexa",
    slug: "dihexa",
    category: "Cognitive & Nootropic Research Compounds",
    basePrice: 65.99,
    description: "Lyophilized Dihexa compound prepared for non-clinical neurotrophic signaling and receptor-binding investigations.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "DIHEXA-10MG",
                "price": 65.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "dihexa-spray",
    name: "Dihexa Spray",
    slug: "dihexa-spray",
    category: "Nasal Sprays",
    basePrice: 69.99,
    description: "Lot-verified Dihexa Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-DIHEXA-10MG",
                "price": 69.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "dsip",
    name: "DSIP",
    slug: "dsip",
    category: "Cognitive & Nootropic Research Compounds",
    basePrice: 41.98,
    description: "High-purity DSIP neuropeptide reagent supplied for in-vitro synaptic plasticity and neurochemical assay models.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "DSIP-5MG",
                    "price": 41.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "DSIP-10MG",
                    "price": 49.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "dsip-spray",
    name: "DSIP Spray",
    slug: "dsip-spray",
    category: "Nasal Sprays",
    basePrice: 64.99,
    description: "Laboratory-grade DSIP Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-DSIP-10MG",
                "price": 64.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "epitalon",
    name: "Epitalon",
    slug: "epitalon",
    category: "Longevity & Anti-Aging Research Compounds",
    basePrice: 41.98,
    description: "Lot-tested Epitalon lyophilized standard formulated for in-vitro bioenergetics and cellular resilience research.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg","50mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "EPITALON-10MG",
                    "price": 41.98
          },
          {
                    "strength": "50mg",
                    "size": "Single",
                    "sku": "EPITALON-50MG",
                    "price": 76.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "epitalon-spray",
    name: "Epitalon Spray",
    slug: "epitalon-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Metered Epitalon Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg", "50mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-EPITAL-10MG",
                "price": 59.99
          },
          {
                "strength": "50mg",
                "size": "Single",
                "sku": "SPR-EPITAL-50MG",
                "price": 94.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "ghk-cu",
    name: "GHK-CU",
    slug: "ghk-cu",
    category: "Cosmetic & Skin Research Compounds",
    basePrice: 37.98,
    description: "Purified GHK-CU laboratory reagent prepared for non-clinical skin-barrier and extracellular matrix studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["50mg","100mg"],
    variants: [
          
          {
                    "strength": "50mg",
                    "size": "Single",
                    "sku": "GHKCU-50MG",
                    "price": 37.98
          },
          {
                    "strength": "100mg",
                    "size": "Single",
                    "sku": "GHKCU-100MG",
                    "price": 49.98
          }

    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "ghk-cu-spray",
    name: "GHK-CU Spray",
    slug: "ghk-cu-spray",
    category: "Nasal Sprays",
    basePrice: 64.99,
    description: "Lot-verified GHK-CU Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["50mg", "100mg"],
    variants: [
          {
                "strength": "50mg",
                "size": "Single",
                "sku": "SPR-GHKCU-50MG",
                "price": 64.99
          },
          {
                "strength": "100mg",
                "size": "Single",
                "sku": "SPR-GHKCU-100MG",
                "price": 74.99
          }
    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "ghrp-2",
    name: "GHRP-2",
    slug: "ghrp-2",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 44.99,
    description: "Lyophilized GHRP-2 research peptide supplied for in-vitro pituitary receptor signaling and pulse-kinetics assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "GHRP2-10MG",
                "price": 44.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "ghrp-2-spray",
    name: "GHRP-2 Spray",
    slug: "ghrp-2-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Laboratory-grade GHRP-2 Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-GHRP2-10MG",
                "price": 59.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "ghrp-6",
    name: "GHRP-6",
    slug: "ghrp-6",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 44.99,
    description: "Lot-verified GHRP-6 reagent formulated for controlled in-vitro endocrine receptor binding and assay calibration.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "GHRP6-10MG",
                "price": 44.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "ghrp-6-spray",
    name: "GHRP-6 Spray",
    slug: "ghrp-6-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Metered GHRP-6 Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-GHRP6-10MG",
                "price": 59.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "glow",
    name: "Glow",
    slug: "glow",
    category: "Healing & Recovery Research Compounds",
    basePrice: 74.98,
    description: "Purified Glow laboratory reagent prepared for non-clinical extracellular matrix and angiogenic pathway studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["70mg"],
    variants: [
          
          {
                    "strength": "70mg",
                    "size": "Single",
                    "sku": "GLOW-70MG",
                    "price": 74.98
          }

    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "glow-blend-spray",
    name: "Glow Blend Spray",
    slug: "glow-blend-spray",
    category: "Nasal Sprays",
    basePrice: 109.99,
    description: "Lot-verified Glow Blend Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["70mg"],
    variants: [
          {
                "strength": "70mg",
                "size": "Single",
                "sku": "SPR-GLOW-70MG",
                "price": 109.99
          }
    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "glp-1trz",
    name: "GLP-1TRZ",
    slug: "glp-1trz",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 46.98,
    description: "Lyophilized GLP-1TRZ research reagent prepared for in-vitro metabolic pathway and incretin receptor binding studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg","20mg","30mg","40mg","60mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "GLP1TRZ-10MG",
                    "price": 46.98
          },
          {
                    "strength": "20mg",
                    "size": "Single",
                    "sku": "GLP1TRZ-20MG",
                    "price": 55.98
          },
          {
                    "strength": "30mg",
                    "size": "Single",
                    "sku": "GLP1TRZ-30MG",
                    "price": 63.98
          },
          {
                    "strength": "40mg",
                    "size": "Single",
                    "sku": "GLP1TRZ-40MG",
                    "price": 69.98
          },
          {
                    "strength": "60mg",
                    "size": "Single",
                    "sku": "GLP1TRZ-60MG",
                    "price": 91.98
          }

    ],
    image: "/assets/shelf_vial_glp1trz.png",
    isSpray: false,
    featured: true,
  },
  {
    id: "glp-1trz-spray",
    name: "GLP-1TRZ Spray",
    slug: "glp-1trz-spray",
    category: "Nasal Sprays",
    basePrice: 74.99,
    description: "Laboratory-grade GLP-1TRZ Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg", "20mg", "30mg", "60mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-TIRZEP-10MG",
                "price": 74.99
          },
          {
                "strength": "20mg",
                "size": "Single",
                "sku": "SPR-TIRZEP-20MG",
                "price": 94.99
          },
          {
                "strength": "30mg",
                "size": "Single",
                "sku": "SPR-TIRZEP-30MG",
                "price": 119.99
          },
          {
                "strength": "60mg",
                "size": "Single",
                "sku": "SPR-TIRZEP-60MG",
                "price": 174.99
          }
    ],
    image: "/assets/shelf_vial_glp1trz.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "glp-3rta",
    name: "GLP-3RTA",
    slug: "glp-3rta",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 54.98,
    description: "Lot-verified GLP-3RTA peptide standard formulated for in-vitro receptor affinity and metabolic kinetics research.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg","15mg","20mg","30mg","40mg","60mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "GLP3RTA-10MG",
                    "price": 54.98
          },
          {
                    "strength": "15mg",
                    "size": "Single",
                    "sku": "GLP3RTA-15MG",
                    "price": 64.98
          },
          {
                    "strength": "20mg",
                    "size": "Single",
                    "sku": "GLP3RTA-20MG",
                    "price": 77.98
          },
          {
                    "strength": "30mg",
                    "size": "Single",
                    "sku": "GLP3RTA-30MG",
                    "price": 82.98
          },
          {
                    "strength": "40mg",
                    "size": "Single",
                    "sku": "GLP3RTA-40MG",
                    "price": 99.98
          },
          {
                    "strength": "60mg",
                    "size": "Single",
                    "sku": "GLP3RTA-60MG",
                    "price": 124.98
          }

    ],
    image: "/assets/shelf_vial_glp3rta.png",
    isSpray: false,
    featured: true,
  },
  {
    id: "glp-3rta-spray",
    name: "GLP-3RTA Spray",
    slug: "glp-3rta-spray",
    category: "Nasal Sprays",
    basePrice: 94.99,
    description: "Metered GLP-3RTA Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg", "20mg", "30mg", "60mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-RETATR-10MG",
                "price": 94.99
          },
          {
                "strength": "20mg",
                "size": "Single",
                "sku": "SPR-RETATR-20MG",
                "price": 139.99
          },
          {
                "strength": "30mg",
                "size": "Single",
                "sku": "SPR-RETATR-30MG",
                "price": 189.99
          },
          {
                "strength": "60mg",
                "size": "Single",
                "sku": "SPR-RETATR-60MG",
                "price": 264.99
          }
    ],
    image: "/assets/shelf_vial_glp3rta.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "glutathione",
    name: "Glutathione",
    slug: "glutathione",
    category: "Longevity & Anti-Aging Research Compounds",
    basePrice: 44.98,
    description: "Research-grade Glutathione compound supplied for non-clinical oxidative-stress and longevity pathway experiments.",
    purity: "≥99.0% Purity",
    dosageOptions: ["600mg","1500mg"],
    variants: [
          
          {
                    "strength": "600mg",
                    "size": "Single",
                    "sku": "GLUTATHIONE-600MG",
                    "price": 44.98
          },
          {
                    "strength": "1500mg",
                    "size": "Single",
                    "sku": "GLUTATHIONE-1500MG",
                    "price": 51.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "glutathione-spray",
    name: "Glutathione Spray",
    slug: "glutathione-spray",
    category: "Nasal Sprays",
    basePrice: 64.99,
    description: "Lot-verified Glutathione Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["600mg", "1500mg"],
    variants: [
          {
                "strength": "600mg",
                "size": "Single",
                "sku": "SPR-GLUTAT-600MG",
                "price": 64.99
          },
          {
                "strength": "1500mg",
                "size": "Single",
                "sku": "SPR-GLUTAT-1500MG",
                "price": 84.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "h-frag",
    name: "H Frag",
    slug: "h-frag",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 49.99,
    description: "Lyophilized H Frag research reagent prepared for in-vitro metabolic pathway and incretin receptor binding studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "HFRAG-5MG",
                "price": 49.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "h-frag-spray",
    name: "H Frag Spray",
    slug: "h-frag-spray",
    category: "Nasal Sprays",
    basePrice: 64.99,
    description: "Laboratory-grade H Frag Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-HFRAG-5MG",
                "price": 64.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "hcg",
    name: "HCG",
    slug: "hcg",
    category: "Sexual & Hormonal Research Compounds",
    basePrice: 59.99,
    description: "Lot-verified HCG compound formulated for controlled in-vitro peptide-hormone receptor characterization.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5000 IU", "10000 IU"],
    variants: [
          {
                "strength": "5000 IU",
                "size": "Single",
                "sku": "HCG-5000IU",
                "price": 59.99
          },
          {
                "strength": "10000 IU",
                "size": "Single",
                "sku": "HCG-10000IU",
                "price": 69.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "hcg-spray",
    name: "HCG Spray",
    slug: "hcg-spray",
    category: "Nasal Sprays",
    basePrice: 74.99,
    description: "Metered HCG Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5000 IU", "10000 IU"],
    variants: [
          {
                "strength": "5000 IU",
                "size": "Single",
                "sku": "SPR-HCG-5000IU",
                "price": 74.99
          },
          {
                "strength": "10000 IU",
                "size": "Single",
                "sku": "SPR-HCG-10000IU",
                "price": 84.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "igf-1-lr3",
    name: "IGF-1 LR3",
    slug: "igf-1-lr3",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 69.99,
    description: "High-purity IGF-1 LR3 compound prepared for non-clinical ghrelin-receptor and somatotropic pathway investigations.",
    purity: "≥99.0% Purity",
    dosageOptions: ["1mg"],
    variants: [
          {
                "strength": "1mg",
                "size": "Single",
                "sku": "IGF13-1MG",
                "price": 69.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "igf-1-lr3-spray",
    name: "IGF-1 LR3 Spray",
    slug: "igf-1-lr3-spray",
    category: "Nasal Sprays",
    basePrice: 84.99,
    description: "Lot-verified IGF-1 LR3 Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["1mg"],
    variants: [
          {
                "strength": "1mg",
                "size": "Single",
                "sku": "SPR-IGF13-1MG",
                "price": 84.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "ipamorelin",
    name: "Ipamorelin",
    slug: "ipamorelin",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 41.98,
    description: "Lyophilized Ipamorelin research peptide supplied for in-vitro pituitary receptor signaling and pulse-kinetics assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "IPAMORELIN-5MG",
                    "price": 41.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "IPAMORELIN-10MG",
                    "price": 46.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "ipamorelin-spray",
    name: "Ipamorelin Spray",
    slug: "ipamorelin-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Laboratory-grade Ipamorelin Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg", "10mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-IPAMOR-5MG",
                "price": 59.99
          },
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-IPAMOR-10MG",
                "price": 74.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "kisspeptin",
    name: "Kisspeptin",
    slug: "kisspeptin",
    category: "Sexual & Hormonal Research Compounds",
    basePrice: 49.98,
    description: "Lot-verified Kisspeptin compound formulated for controlled in-vitro peptide-hormone receptor characterization.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "KISSPEPTIN-5MG",
                    "price": 49.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "KISSPEPTIN-10MG",
                    "price": 55.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "kisspeptin-spray",
    name: "Kisspeptin Spray",
    slug: "kisspeptin-spray",
    category: "Nasal Sprays",
    basePrice: 94.99,
    description: "Metered Kisspeptin Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-KISSPE-10MG",
                "price": 94.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "klow",
    name: "Klow",
    slug: "klow",
    category: "Healing & Recovery Research Compounds",
    basePrice: 80.98,
    description: "Purified Klow laboratory reagent prepared for non-clinical extracellular matrix and angiogenic pathway studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["80mg"],
    variants: [
          
          {
                    "strength": "80mg",
                    "size": "Single",
                    "sku": "KLOW-80MG",
                    "price": 80.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "klow-blend-spray",
    name: "KLOW Blend Spray",
    slug: "klow-blend-spray",
    category: "Nasal Sprays",
    basePrice: 124.99,
    description: "Lot-verified KLOW Blend Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["80mg"],
    variants: [
          {
                "strength": "80mg",
                "size": "Single",
                "sku": "SPR-KLOW-80MG",
                "price": 124.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "kpv",
    name: "KPV",
    slug: "kpv",
    category: "Healing & Recovery Research Compounds",
    basePrice: 41.98,
    description: "Research-grade KPV lyophilized peptide supplied for in-vitro cellular migration and tissue-repair signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "KPV-5MG",
                    "price": 41.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "KPV-10MG",
                    "price": 49.98
          }

    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "kpv-spray",
    name: "KPV Spray",
    slug: "kpv-spray",
    category: "Nasal Sprays",
    basePrice: 85.00,
    description: "Laboratory-grade KPV Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-KPV-5MG",
                "price": 85.0
          }
    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "l-carnitine",
    name: "L-Carnitine",
    slug: "l-carnitine",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 25.00,
    description: "Lot-verified L-Carnitine peptide standard formulated for in-vitro receptor affinity and metabolic kinetics research.",
    purity: "≥99.0% Purity",
    dosageOptions: ["Standard"],
    variants: [
          {
                "strength": "Standard",
                "size": "Single",
                "sku": "LCARNI-STD",
                "price": 25.0
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "l-carnitine-spray",
    name: "L-Carnitine Spray",
    slug: "l-carnitine-spray",
    category: "Nasal Sprays",
    basePrice: 74.99,
    description: "Metered L-Carnitine Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["400mg"],
    variants: [
          {
                "strength": "400mg",
                "size": "Single",
                "sku": "SPR-LCARNI-400MG",
                "price": 74.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "lipo-c",
    name: "Lipo-C",
    slug: "lipo-c",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 39.99,
    description: "High-purity Lipo-C lyophilized compound supplied for non-clinical cellular glucose and energy-signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["Standard"],
    variants: [
          {
                "strength": "Standard",
                "size": "Single",
                "sku": "LIPOC-STD",
                "price": 39.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "lipo-c-spray",
    name: "Lipo-C Spray",
    slug: "lipo-c-spray",
    category: "Nasal Sprays",
    basePrice: 54.99,
    description: "Lot-verified Lipo-C Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["120mg"],
    variants: [
          {
                "strength": "120mg",
                "size": "Single",
                "sku": "SPR-LIPOC-120MG",
                "price": 54.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "ll-37",
    name: "LL-37",
    slug: "ll-37",
    category: "Healing & Recovery Research Compounds",
    basePrice: 55.98,
    description: "Research-grade LL-37 lyophilized peptide supplied for in-vitro cellular migration and tissue-repair signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "LL37-5MG",
                    "price": 55.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "LL37-10MG",
                    "price": 67.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "ll-37-spray",
    name: "LL-37 Spray",
    slug: "ll-37-spray",
    category: "Nasal Sprays",
    basePrice: 64.99,
    description: "Laboratory-grade LL-37 Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["1mg"],
    variants: [
          {
                "strength": "1mg",
                "size": "Single",
                "sku": "SPR-LL37-1MG",
                "price": 64.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "melanotan-1-spray",
    name: "Melanotan 1 Spray",
    slug: "melanotan-1-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Lot-verified Melanotan 1 Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-MELANO1-10MG",
                "price": 59.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "melanotan-2-spray",
    name: "Melanotan II Spray",
    slug: "melanotan-2-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Metered Melanotan II Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-MELANO2-10MG",
                "price": 59.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "melanotan-1",
    name: "Melanotan-1",
    slug: "melanotan-1",
    category: "Cosmetic & Skin Research Compounds",
    basePrice: 49.98,
    description: "Purified Melanotan-1 laboratory reagent prepared for non-clinical skin-barrier and extracellular matrix studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "MT1-10MG",
                    "price": 49.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "melanotan-2",
    name: "Melanotan-2",
    slug: "melanotan-2",
    category: "Cosmetic & Skin Research Compounds",
    basePrice: 44.98,
    description: "Lot-tested Melanotan-2 compound formulated for controlled in-vitro pigmentation and dermal-cell culture models.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "MT2-10MG",
                    "price": 44.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "mots-c",
    name: "MOTS-C",
    slug: "mots-c",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 44.98,
    description: "Lyophilized MOTS-C research reagent prepared for in-vitro metabolic pathway and incretin receptor binding studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg","20mg","40mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "MOTSC-10MG",
                    "price": 44.98
          },
          {
                    "strength": "20mg",
                    "size": "Single",
                    "sku": "MOTSC-20MG",
                    "price": 60.98
          },
          {
                    "strength": "40mg",
                    "size": "Single",
                    "sku": "MOTSC-40MG",
                    "price": 83.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "mots-c-spray",
    name: "MOTS-c Spray",
    slug: "mots-c-spray",
    category: "Nasal Sprays",
    basePrice: 74.99,
    description: "Laboratory-grade MOTS-c Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg", "40mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-MOTSC-10MG",
                "price": 74.99
          },
          {
                "strength": "40mg",
                "size": "Single",
                "sku": "SPR-MOTSC-40MG",
                "price": 104.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "nad",
    name: "NAD+",
    slug: "nad",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 51.98,
    description: "Lot-verified NAD+ peptide standard formulated for in-vitro receptor affinity and metabolic kinetics research.",
    purity: "≥99.0% Purity",
    dosageOptions: ["500mg","1000mg"],
    variants: [
          
          {
                    "strength": "500mg",
                    "size": "Single",
                    "sku": "NAD-500MG",
                    "price": 51.98
          },
          {
                    "strength": "1000mg",
                    "size": "Single",
                    "sku": "NAD-1000MG",
                    "price": 63.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "nad-spray",
    name: "NAD+ Spray",
    slug: "nad-spray",
    category: "Nasal Sprays",
    basePrice: 83.00,
    description: "Metered NAD+ Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["50mg", "100mg"],
    variants: [
          {
                "strength": "50mg",
                "size": "Single",
                "sku": "SPR-NAD-50MG",
                "price": 83.0
          },
          {
                "strength": "100mg",
                "size": "Single",
                "sku": "SPR-NAD-100MG",
                "price": 94.0
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "oxytocin",
    name: "Oxytocin",
    slug: "oxytocin",
    category: "Sexual & Hormonal Research Compounds",
    basePrice: 46.98,
    description: "High-purity Oxytocin reagent prepared for non-clinical neuroendocrine and reproductive signaling investigations.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "OXYTOCIN-5MG",
                    "price": 46.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "OXYTOCIN-10MG",
                    "price": 51.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "oxytocin-spray",
    name: "Oxytocin Spray",
    slug: "oxytocin-spray",
    category: "Nasal Sprays",
    basePrice: 74.99,
    description: "Lot-verified Oxytocin Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-OXYTOC-10MG",
                "price": 74.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "pt-141",
    name: "PT-141",
    slug: "pt-141",
    category: "Sexual & Hormonal Research Compounds",
    basePrice: 44.98,
    description: "Lyophilized PT-141 research peptide supplied for in-vitro melanocortin and hypothalamic receptor binding assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "PT141-10MG",
                    "price": 44.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "pt-141-spray",
    name: "PT-141 Spray",
    slug: "pt-141-spray",
    category: "Nasal Sprays",
    basePrice: 74.99,
    description: "Laboratory-grade PT-141 Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-PT141-10MG",
                "price": 74.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "selank",
    name: "Selank",
    slug: "selank",
    category: "Cognitive & Nootropic Research Compounds",
    basePrice: 39.98,
    description: "Lot-verified Selank research peptide formulated for controlled in-vitro neural pathway and stability studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "SELANK-5MG",
                    "price": 39.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "SELANK-10MG",
                    "price": 49.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "selank-spray",
    name: "Selank Spray",
    slug: "selank-spray",
    category: "Nasal Sprays",
    basePrice: 75.00,
    description: "Metered Selank Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["100mcg", "300mcg"],
    variants: [
          {
                "strength": "100mcg",
                "size": "Single",
                "sku": "SPR-SELANK-100MCG",
                "price": 75.0
          },
          {
                "strength": "300mcg",
                "size": "Single",
                "sku": "SPR-SELANK-300MCG",
                "price": 85.0
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "semaglutide",
    name: "Semaglutide",
    slug: "semaglutide",
    category: "GLP-1 & Metabolic Research Compounds",
    basePrice: 49.98,
    description: "High-purity Semaglutide lyophilized compound supplied for non-clinical cellular glucose and energy-signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg","20mg","30mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "SEMAGLUTIDE-10MG",
                    "price": 49.98
          },
          {
                    "strength": "20mg",
                    "size": "Single",
                    "sku": "SEMAGLUTIDE-20MG",
                    "price": 53.98
          },
          {
                    "strength": "30mg",
                    "size": "Single",
                    "sku": "SEMAGLUTIDE-30MG",
                    "price": 60.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: true,
  },
  {
    id: "semaglutide-spray",
    name: "Semaglutide Spray",
    slug: "semaglutide-spray",
    category: "Nasal Sprays",
    basePrice: 69.99,
    description: "Lot-verified Semaglutide Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg", "10mg", "20mg", "30mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-SEMAGL-5MG",
                "price": 69.99
          },
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-SEMAGL-10MG",
                "price": 84.99
          },
          {
                "strength": "20mg",
                "size": "Single",
                "sku": "SPR-SEMAGL-20MG",
                "price": 109.99
          },
          {
                "strength": "30mg",
                "size": "Single",
                "sku": "SPR-SEMAGL-30MG",
                "price": 134.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "semax",
    name: "Semax",
    slug: "semax",
    category: "Cognitive & Nootropic Research Compounds",
    basePrice: 39.98,
    description: "High-purity Semax neuropeptide reagent supplied for in-vitro synaptic plasticity and neurochemical assay models.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "SEMAX-5MG",
                    "price": 39.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "SEMAX-10MG",
                    "price": 46.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "semax-selank-blend",
    name: "Semax + Selank Blend",
    slug: "semax-selank-blend",
    category: "Cognitive & Nootropic Research Compounds",
    basePrice: 53.98,
    description: "Lyophilized Semax + Selank Blend compound prepared for non-clinical neurotrophic signaling and receptor-binding investigations.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg/10mg"],
    variants: [
          
          {
                    "strength": "10mg/10mg",
                    "size": "Single",
                    "sku": "SEMAXSELANK-10MG10MG",
                    "price": 53.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "semax-selank-blend-spray",
    name: "Semax + Selank Blend Spray",
    slug: "semax-selank-blend-spray",
    category: "Cognitive & Nootropic Research Compounds",
    basePrice: 120.00,
    description: "Lot-verified Semax + Selank Blend Spray research peptide formulated for controlled in-vitro neural pathway and stability studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["300mcg"],
    variants: [
          {
                "strength": "300mcg",
                "size": "Single",
                "sku": "SPR-SEMAXS-300MCG",
                "price": 120.0
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "semax-spray",
    name: "Semax Spray",
    slug: "semax-spray",
    category: "Nasal Sprays",
    basePrice: 75.00,
    description: "Metered Semax Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-SEMAX-5MG",
                "price": 75.0
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "sermorelin",
    name: "Sermorelin",
    slug: "sermorelin",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 46.98,
    description: "High-purity Sermorelin compound prepared for non-clinical ghrelin-receptor and somatotropic pathway investigations.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "SERMORELIN-5MG",
                    "price": 46.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "SERMORELIN-10MG",
                    "price": 53.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "sermorelin-spray",
    name: "Sermorelin Spray",
    slug: "sermorelin-spray",
    category: "Nasal Sprays",
    basePrice: 84.99,
    description: "Lot-verified Sermorelin Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg", "20mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-SERMOR-10MG",
                "price": 84.99
          },
          {
                "strength": "20mg",
                "size": "Single",
                "sku": "SPR-SERMOR-20MG",
                "price": 114.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "snap-8",
    name: "Snap-8",
    slug: "snap-8",
    category: "Cosmetic & Skin Research Compounds",
    basePrice: 44.98,
    description: "Research-grade Snap-8 peptide complex supplied for in-vitro dermal fibroblast and collagen-expression assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "SNAP8-10MG",
                    "price": 44.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "snap-8-spray",
    name: "Snap-8 Spray",
    slug: "snap-8-spray",
    category: "Nasal Sprays",
    basePrice: 59.99,
    description: "Laboratory-grade Snap-8 Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg", "20mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-SNAP8-10MG",
                "price": 59.99
          },
          {
                "strength": "20mg",
                "size": "Single",
                "sku": "SPR-SNAP8-20MG",
                "price": 74.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "ss-31",
    name: "SS-31",
    slug: "ss-31",
    category: "Longevity & Anti-Aging Research Compounds",
    basePrice: 53.98,
    description: "Lot-tested SS-31 lyophilized standard formulated for in-vitro bioenergetics and cellular resilience research.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg","50mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "SS31-10MG",
                    "price": 53.98
          },
          {
                    "strength": "50mg",
                    "size": "Single",
                    "sku": "SS31-50MG",
                    "price": 94.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "ss-31-spray",
    name: "SS-31 Spray",
    slug: "ss-31-spray",
    category: "Nasal Sprays",
    basePrice: 79.99,
    description: "Metered SS-31 Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg", "50mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-SS31-10MG",
                "price": 79.99
          },
          {
                "strength": "50mg",
                "size": "Single",
                "sku": "SPR-SS31-50MG",
                "price": 134.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "tb-500",
    name: "TB-500",
    slug: "tb-500",
    category: "Healing & Recovery Research Compounds",
    basePrice: 49.98,
    description: "Purified TB-500 laboratory reagent prepared for non-clinical extracellular matrix and angiogenic pathway studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "TB500-5MG",
                    "price": 49.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "TB500-10MG",
                    "price": 63.98
          }

    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: false,
    featured: true,
  },
  {
    id: "tb-500-spray",
    name: "TB-500 Spray",
    slug: "tb-500-spray",
    category: "Nasal Sprays",
    basePrice: 69.99,
    description: "Lot-verified TB-500 Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg", "10mg"],
    variants: [
          {
                "strength": "5mg",
                "size": "Single",
                "sku": "SPR-TB500-5MG",
                "price": 69.99
          },
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-TB500-10MG",
                "price": 94.99
          }
    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "tesamorelin",
    name: "Tesamorelin",
    slug: "tesamorelin",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 60.98,
    description: "Lyophilized Tesamorelin research peptide supplied for in-vitro pituitary receptor signaling and pulse-kinetics assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg","20mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "TESAMORELIN-10MG",
                    "price": 60.98
          },
          {
                    "strength": "20mg",
                    "size": "Single",
                    "sku": "TESAMORELIN-20MG",
                    "price": 87.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "tesamorelin-ipamorelin-blend",
    name: "Tesamorelin + Ipamorelin Blend",
    slug: "tesamorelin-ipamorelin-blend",
    category: "Growth Hormone Secretagogue Research Compounds",
    basePrice: 69.98,
    description: "High-purity Tesamorelin + Ipamorelin Blend compound prepared for non-clinical ghrelin-receptor and somatotropic pathway investigations.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg/5mg"],
    variants: [
          
          {
                    "strength": "5mg/5mg",
                    "size": "Single",
                    "sku": "TESAIPA-5MG5MG",
                    "price": 69.98
          }

    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: false,
    featured: false,
  },
  {
    id: "tesamorelin-ipamorelin-spray",
    name: "Tesamorelin / Ipamorelin Blend Spray",
    slug: "tesamorelin-ipamorelin-spray",
    category: "Nasal Sprays",
    basePrice: 104.99,
    description: "Lot-verified Tesamorelin / Ipamorelin Blend Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["6mg/3mg", "13mg/3mg"],
    variants: [
          {
                "strength": "6mg/3mg",
                "size": "Single",
                "sku": "SPR-TESALP-6MG3MG",
                "price": 104.99
          },
          {
                "strength": "13mg/3mg",
                "size": "Single",
                "sku": "SPR-TESALP-13MG3MG",
                "price": 144.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "tesamorelin-spray",
    name: "Tesamorelin Spray",
    slug: "tesamorelin-spray",
    category: "Nasal Sprays",
    basePrice: 94.99,
    description: "Metered Tesamorelin Spray research solution prepared for non-clinical mucosal absorption and in-vitro formulation studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg", "20mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-TESAMO-10MG",
                "price": 94.99
          },
          {
                "strength": "20mg",
                "size": "Single",
                "sku": "SPR-TESAMO-20MG",
                "price": 124.99
          }
    ],
    image: "/assets/shelf_vial_semaglutide.webp",
    isSpray: true,
    featured: false,
  },
  {
    id: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    slug: "thymosin-alpha-1",
    category: "Healing & Recovery Research Compounds",
    basePrice: 67.98,
    description: "Purified Thymosin Alpha-1 laboratory reagent prepared for non-clinical extracellular matrix and angiogenic pathway studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "TA1-10MG",
                    "price": 67.98
          }

    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "thymosin-alpha-1-spray",
    name: "Thymosin Alpha-1 Spray",
    slug: "thymosin-alpha-1-spray",
    category: "Nasal Sprays",
    basePrice: 84.99,
    description: "Lot-verified Thymosin Alpha-1 Spray research spray reagent formulated for controlled non-clinical delivery-model testing.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-THYMOS-10MG",
                "price": 84.99
          }
    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "vip",
    name: "VIP",
    slug: "vip",
    category: "Healing & Recovery Research Compounds",
    basePrice: 55.98,
    description: "Research-grade VIP lyophilized peptide supplied for in-vitro cellular migration and tissue-repair signaling assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["5mg","10mg"],
    variants: [
          
          {
                    "strength": "5mg",
                    "size": "Single",
                    "sku": "VIP-5MG",
                    "price": 55.98
          },
          {
                    "strength": "10mg",
                    "size": "Single",
                    "sku": "VIP-10MG",
                    "price": 63.98
          }

    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "vip-spray",
    name: "VIP Spray",
    slug: "vip-spray",
    category: "Nasal Sprays",
    basePrice: 89.99,
    description: "Laboratory-grade VIP Spray aqueous spray formulation supplied strictly for in-vitro analytical and stability assays.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
          {
                "strength": "10mg",
                "size": "Single",
                "sku": "SPR-VIP-10MG",
                "price": 89.99
          }
    ],
    image: "/assets/shelf_vial_tb500.png",
    isSpray: true,
    featured: false,
  },
  {
    id: "adamax",
    name: "Adamax",
    slug: "adamax",
    category: "Cognitive & Nootropic Research Compounds",
    basePrice: 60.98,
    description: "Lot-verified Adamax research peptide formulated for controlled in-vitro neural pathway and stability studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
      {
        strength: "10mg",
        size: "Single",
        sku: "ADAMAX-10MG",
        price: 60.98,
      },
    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "b-12",
    name: "B-12",
    slug: "b-12",
    category: "Longevity & Anti-Aging Research Compounds",
    basePrice: 41.98,
    description: "Purified B-12 laboratory reagent prepared for in-vitro cellular senescence, telomere, and mitochondrial studies.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
      {
        strength: "10mg",
        size: "Single",
        sku: "B12-10MG",
        price: 41.98,
      },
    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: false,
    featured: false,
  },
  {
    id: "pinealon",
    name: "Pinealon",
    slug: "pinealon",
    category: "Cognitive & Nootropic Research Compounds",
    basePrice: 53.98,
    description: "Lyophilized Pinealon compound prepared for non-clinical neurotrophic signaling and receptor-binding investigations.",
    purity: "≥99.0% Purity",
    dosageOptions: ["10mg"],
    variants: [
      {
        strength: "10mg",
        size: "Single",
        sku: "PINEALON-10MG",
        price: 53.98,
      },
    ],
    image: "/assets/shelf_vial_bpc157.png",
    isSpray: false,
    featured: false,
  },
];
