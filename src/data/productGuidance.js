/**
 * GEO-friendly application, pre-selection, and RFQ guidance for key SealForge products.
 * Keyed strictly by product slug from src/data/products.js.
 * All technical figures and material options come directly from existing SealForge product data.
 */
export const productGuidance = {
  "sf-b": {
    eyebrow: "Application & Selection",
    heading: "SF-B Balanced Mechanical Seal — Application & Selection Guide",
    intro:
      "Key operating checks and enquiry details for specifying the SF-B hydraulically balanced mechanical seal.",
    pillars: [
      {
        label: "Typical Applications",
        answer:
          "Used in high-pressure centrifugal pumps, refinery and petrochemical process units, boiler feed and hot condensate circulation, chemical process transfer, and demanding industrial utilities.",
      },
      {
        label: "Check Before Selection",
        answer:
          "Confirm shaft diameter (14 mm to 100 mm), seal chamber dimensions against EN 12756 (DIN 24960), operating pressure (up to 25 bar), temperature (-20 °C to +200 °C), and shaft speed (up to 20 m/s), along with fluid compatibility for Carbon, SSiC, or Tungsten Carbide faces and FKM, FFKM, EPDM, or PTFE elastomers.",
      },
      {
        label: "What to Send with Enquiry",
        answer:
          "Share your pump shaft size, operating pressure, fluid temperature, process medium, rotational speed, and preferred face/elastomer combination (or current seal drawing/part reference) via our technical enquiry form.",
      },
    ],
    qas: [
      {
        question: "When should I choose the SF-B balanced seal over an unbalanced seal?",
        answer:
          "Select the SF-B balanced mechanical seal for higher-pressure duties up to 25 bar where a hydraulically balanced face profile is needed to reduce face friction and heat generation.",
      },
      {
        question: "What face and elastomer options are supported on SF-B?",
        answer:
          "Standard rotary faces use Carbon (with SSiC or Tungsten Carbide optional) against Sintered Silicon Carbide (or optional Tungsten Carbide) stationary faces, paired with FKM (Viton) standard or optional FFKM, EPDM, and PTFE elastomers and Alloy C-276 (Hastelloy) springs.",
      },
      {
        question: "Does SF-B fit standard EN 12756 seal chambers?",
        answer:
          "Yes. The SF-B series is built to EN 12756 (DIN 24960) dimensional standards for 14 mm to 100 mm shafts.",
      },
    ],
    ctaLabel: "Request SF-B Balanced Seal Quote",
    ctaHref: "/contact#conversation",
  },

  "sf-g": {
    eyebrow: "Application & Selection",
    heading: "SF-G Grundfos Replacement Seals — Application & Selection Guide",
    intro:
      "Key compatibility checks and enquiry details for drop-in SF-G replacement seals across Grundfos pump series.",
    pillars: [
      {
        label: "Typical Applications",
        answer:
          "Built for Grundfos CR and CRN vertical multistage booster pumps (CR1 through CR90), TP and TPE inline heating and chilled water circulation pumps, NB and NK horizontal end-suction pumps, and industrial boiler feed and water treatment systems.",
      },
      {
        label: "Check Before Selection",
        answer:
          "Verify the exact Grundfos pump series (CR, CRN, NB, NK, NKG, TP, TPE), existing seal code (such as HQQE, HQQV, BQQE, BQQV, DQQE, DQQV, SQQE, SQQV), construction type (rubber bellows, O-ring mounted, or balanced cartridge), and whether your service fluid requires EPDM (water/glycol) or FKM (oils/chemicals).",
      },
      {
        label: "What to Send with Enquiry",
        answer:
          "Send the pump model number, existing OEM seal code (e.g. HQQE or HQQV), shaft diameter, pumped fluid, and operating temperature so our Mumbai engineering desk can confirm the exact interchange.",
      },
    ],
    qas: [
      {
        question: "Do SF-G replacement seals require pump housing modifications?",
        answer:
          "No. SF-G seals are engineered for model-by-model dimensional interchange with Grundfos CR, CRN, NB, NK, NKG, TP, and TPE pumps, eliminating pump modification during maintenance.",
      },
      {
        question: "What is the difference between HQQE and HQQV cartridge codes?",
        answer:
          "Both HQQE and HQQV are balanced cartridge seals with Silicon Carbide / Silicon Carbide faces for CR / CRN pumps, but HQQE uses EPDM elastomers for water and glycol duties while HQQV uses FKM elastomers for chemical and higher-temperature duties.",
      },
      {
        question: "Which face materials are standard on SF-G seals?",
        answer:
          "Sintered Silicon Carbide rotary and stationary faces are standard across SF-G assemblies for wear resistance in abrasive or hot water service, supported by stainless steel cartridge sleeves and clips.",
      },
    ],
    ctaLabel: "Request SF-G Grundfos Seal Cross-Reference",
    ctaHref: "/contact#conversation",
  },

  "cutlass-bearings": {
    eyebrow: "Application & Selection",
    heading: "Water-Lubricated Cutlass Bearings — Application & Selection Guide",
    intro:
      "Key sizing checks and operating parameters for specifying SealForge water-lubricated sleeve and flanged cutlass bearings.",
    pillars: [
      {
        label: "Typical Applications",
        answer:
          "Used for rotating shaft support in marine propulsion, industrial pumps, water and wastewater plants, power generation, irrigation, mining, and dredging equipment using 100% process water or seawater lubrication.",
      },
      {
        label: "Check Before Selection",
        answer:
          "Confirm shaft diameter (25 mm to 400 mm standard metric and imperial, or custom larger), housing bore and bearing length, shell type (cylindrical sleeve or integral flanged), shell material (metallic Brass, Bronze, Stainless/Mild Steel, or non-metallic reinforced composite), and internal groove profile (Fluted, Spiral, Circular, or Polygon) based on load, corrosion, temperature, and housing material.",
      },
      {
        label: "What to Send with Enquiry",
        answer:
          "Include shaft diameter (Ds), housing outside diameter (OD), bearing length (L), shell configuration (cylindrical or flanged), preferred shell material, groove profile, and water quality/equipment type in your technical enquiry.",
      },
    ],
    qas: [
      {
        question: "When should I select a metallic shell versus a non-metallic shell?",
        answer:
          "Choose a metallic shell (Brass, Bronze, Stainless Steel, or Mild Steel) for structural rigidity, press-fit retention, and dimensional stability; choose a non-metallic shell (reinforced thermoset plastic, phenolic resin composite, or fiberglass-reinforced laminate) when corrosion resistance, zero galvanic reaction, lighter weight, or electrical isolation is needed.",
      },
      {
        question: "How do fluted and spiral internal groove profiles differ?",
        answer:
          "Fluted profiles use straight longitudinal grooves to support water circulation, cooling, and grit flushing, while spiral profiles use helically arranged grooves for controlled water movement and a positive lubrication path.",
      },
      {
        question: "Can SealForge supply custom cutlass bearing sizes beyond 400 mm?",
        answer:
          "Standard metric and imperial sizes cover 25 mm to 400 mm shaft diameters, and larger or custom-dimensioned cylindrical and flanged bearings are available on request.",
      },
    ],
    ctaLabel: "Request Cutlass Bearing Sizing & Quote",
    ctaHref: "/contact#conversation",
  },
};

export function getProductGuidance(slug) {
  return productGuidance[slug] || null;
}
