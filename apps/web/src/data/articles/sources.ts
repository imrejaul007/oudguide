import translations from '../arabic-source-copy.json' with {type:'json'};
import { phaseThreeMaterialSources } from './al-mutalib-phase-three-material-library.ts';
import { phaseThreeBotanicalPackagingSources } from './al-mutalib-phase-three-extracts-packaging.ts';
import { phaseTwoRegionalSources } from './al-mutalib-phase-two-regional.ts';
import { phaseTwoIslandSources } from './al-mutalib-phase-two-island.ts';
import { phaseTwoAttarSources } from './al-mutalib-phase-two-attar.ts';
import { alMutalibPhaseFourSources } from './al-mutalib-phase-four.ts';
import { alMutalibPhaseThreeSources } from './al-mutalib-phase-three.ts';
import { alMutalibExpansionSources } from './al-mutalib-expansion.ts';
import { alMutalibPhaseOneAssortmentSources } from './al-mutalib-phase-one-assortments.ts';
import { alMutalibPhaseOneSources } from './al-mutalib-phase-one-guides.ts';
import { gccFragranceSources } from './gcc-fragrance-sourcing.ts';
import { uaeFragranceSources } from './uae-fragrance-sourcing.ts';
import type { ArticleSource } from './types.ts';

/**
 * The verified source registry.
 *
 * OG-A18 asked for claim-specific sources; OG-A03 asked that no assurance
 * appear without a review record. Both are satisfied by keeping every
 * source in one place with an explicit statement of what it does and does
 * not establish.
 *
 * Rules for this registry:
 *
 *   - Every entry was fetched and read. A URL that could not be retrieved
 *     is not in the registry.
 *   - `scope` says what the source supports AND what it does not. A
 *     citation without a scope is decoration.
 *   - `kind` bounds how much weight a claim may carry. A trade article is
 *     not a regulatory instrument; a regulatory list is not a laboratory
 *     result.
 */
export const SOURCE_REGISTRY: Record<string, ArticleSource> = {
  ...phaseThreeMaterialSources,
  ...phaseThreeBotanicalPackagingSources,
  AFFILIATED_P3_FIXATIVES: {"id":"AFFILIATED_P3_FIXATIVES","label":"Al Mutalib fixatives and enhancers collection (affiliated supplier)","url":"https://oils.almutalib.com/collections/perfume-fixatives-and-enhancers","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Seller's descriptions of fixative materials and zero listings; no performance evidence or stock established.","kind":"trade"},
  AFFILIATED_P3_ESSENTIAL: {"id":"AFFILIATED_P3_ESSENTIAL","label":"Al Mutalib botanical essential oil collection audit (affiliated supplier)","url":"https://oils.almutalib.com/collections/essential-oils","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Current category descriptions and zero active listings; no individual batch analysis or skin suitability verified.","kind":"trade"},
  AFFILIATED_P3_JUICE: {"id":"AFFILIATED_P3_JUICE","label":"Al Mutalib ready perfume juice collection (affiliated supplier)","url":"https://oils.almutalib.com/collections/ready-perfume-juice","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Seller's prepared-liquid category and zero listings; no exact liquid, transport classification or stock established.","kind":"trade"},
  ...phaseTwoRegionalSources,
  ...phaseTwoIslandSources,
  ...phaseTwoAttarSources,
  AFFILIATED_PH2_ALM_WHITE_OUD: {"id":"AFFILIATED_PH2_ALM_WHITE_OUD","label":"Al Mutalib white oud reference ALM-2026-4950 (affiliated supplier)","url":"https://oils.almutalib.com/product/al-haramain-white-oud","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Dated product identity, format, recorded UAE origin and pack price; no ingredient or application verification.","kind":"trade"},
  AFFILIATED_PH2_ALM_MUKHALLAT_FILTER: {"id":"AFFILIATED_PH2_ALM_MUKHALLAT_FILTER","label":"Al Mutalib mukhallat category audit (affiliated supplier)","url":"https://oils.almutalib.com/collections/mukhallat-oils","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Public category description and zero active products at retrieval; not verified stock or composition.","kind":"trade"},
  ...alMutalibExpansionSources,
  ...alMutalibPhaseThreeSources,
  ...alMutalibPhaseFourSources,
  ...alMutalibPhaseOneAssortmentSources,
  ...alMutalibPhaseOneSources,
  AFFILIATED_AL_MUTALIB_STOREFRONT: {"id":"AFFILIATED_AL_MUTALIB_STOREFRONT","label":"Al Mutalib Oils — official catalogue and Dubai trade desk (affiliated supplier)","url":"https://oils.almutalib.com/","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Seller's catalogue categories, declared Dubai dispatch and trade services; not independent manufacturing or stock verification.","kind":"trade"},
  AFFILIATED_AL_MUTALIB_APPLICATIONS: {"id":"AFFILIATED_AL_MUTALIB_APPLICATIONS","label":"Al Mutalib — fragrance oil types and intended applications (affiliated supplier)","url":"https://oils.almutalib.com/fragrance-oils","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Seller's classification of materials and intended applications; does not establish SKU-specific suitability.","kind":"trade"},
  AFFILIATED_AL_MUTALIB_SAMPLES: {"id":"AFFILIATED_AL_MUTALIB_SAMPLES","label":"Al Mutalib — custom fragrance discovery sets (affiliated supplier)","url":"https://oils.almutalib.com/order-sample","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Published pack configurations, prices and catalogue labels observed on the retrieval date; not a binding quote or assurance of availability.","kind":"trade"},
  AFFILIATED_AL_MUTALIB_PURE_OILS: {"id":"AFFILIATED_AL_MUTALIB_PURE_OILS","label":"Al Mutalib — personal perfume oil collection (affiliated supplier)","url":"https://oils.almutalib.com/collections/pure-oils","publisher":"Al Mutalib Oils","retrievedOn":"2026-12-12","scope":"Seller's presentation of personal fragrance oils; not proof of skin suitability or composition of individual items.","kind":"trade"},
  AFFILIATED_LUZERN_SAMPLES: {"id":"AFFILIATED_LUZERN_SAMPLES","label":"Luzern Aromatics — discovery kit (affiliated supplier)","url":"https://www.luzernaromatics.com/order-sample","publisher":"Luzern Aromatics","retrievedOn":"2026-12-12","scope":"Seller's advertised evaluation pack and stated Swiss manufacturing and Dubai distribution; no independent audit of origin or final freight.","kind":"trade"},
  NZ_EPA_UPDATED_COSMETICS_RULES: {
    id: 'NZ_EPA_UPDATED_COSMETICS_RULES',
    label: 'Updated rules for cosmetics',
    publisher: 'New Zealand Environmental Protection Authority',
    url: 'https://www.epa.govt.nz/hazardous-substances/rules-notices-and-how-to-comply/specific-substance-guidance/cosmetics/updated-rules-for-cosmetics/',
    retrievedOn: '2026-12-02',
    scope: 'Explains the amended cosmetics group standard and transition dates. It does not assess the status of an individual perfume.',
    kind: 'regulatory',
  },
  SG_HSA_COSMETIC_CLASSIFICATION: {
    id: 'SG_HSA_COSMETIC_CLASSIFICATION',
    label: 'Cosmetic product classification guide',
    publisher: 'Singapore Health Sciences Authority',
    url: 'https://www.hsa.gov.sg/cosmetic-products/classification/',
    retrievedOn: '2026-12-02',
    scope: 'Lists examples of products that may be cosmetics, including personal perfumes. It does not classify any specific wholesale ingredient.',
    kind: 'regulatory',
  },
  ...uaeFragranceSources,
  "GT_MSPAS_COSMETICS_RTCA": {
    "id": "GT_MSPAS_COSMETICS_RTCA",
    "label": "Central American technical regulations for cosmetics",
    "publisher": "Guatemala Ministry of Public Health and Social Assistance",
    "url": "https://medicamentos.mspas.gob.gt/index.php/legislacion-vigente/resoluciones-comieco",
    "retrievedOn": "2026-12-05",
    "scope": "Lists the cosmetics registration and mutual recognition instruments. It does not verify an individual product or shipment.",
    "kind": "regulatory"
  },
  "NG_NAFDAC_LOCAL_COSMETIC_REGISTRATION": {
    "id": "NG_NAFDAC_LOCAL_COSMETIC_REGISTRATION",
    "label": "Guidelines for registration of cosmetics made in Nigeria",
    "publisher": "NAFDAC",
    "url": "https://www.nafdac.gov.ng/wp-content/uploads/Files/Resources/Guidelines/DR_And_R_Guidelines/Guidelines-for-Registration-of-Cosmetics-Made-in-Nigeria.pdf",
    "retrievedOn": "2026-12-05",
    "scope": "Describes the registration pathway for cosmetics made in Nigeria. It does not verify an individual product or shipment.",
    "kind": "regulatory"
  },
  "CR_MOH_COSMETIC_REGISTRATION": {
    "id": "CR_MOH_COSMETIC_REGISTRATION",
    "label": "Cosmetic product registration",
    "publisher": "Costa Rica Ministry of Health",
    "url": "https://www.ministeriodesalud.go.cr/index.php/tramites/empresas?catid=34&id=157&view=article",
    "retrievedOn": "2026-12-05",
    "scope": "Describes the virtual cosmetic registration procedure. It does not verify an individual product or shipment.",
    "kind": "regulatory"
  },
  "PA_DNFD_SANITARY_REGISTRATION": {
    "id": "PA_DNFD_SANITARY_REGISTRATION",
    "label": "Sanitary registration",
    "publisher": "Panama National Directorate of Pharmacy and Drugs",
    "url": "https://dnfd.minsa.gob.pa/registro-sanitario",
    "retrievedOn": "2026-12-05",
    "scope": "Identifies the department and registration resources for cosmetics. It does not verify an individual product or shipment.",
    "kind": "regulatory"
  },
  "UY_MSP_COSMETICS_SECTOR": {
    "id": "UY_MSP_COSMETICS_SECTOR",
    "label": "Cosmetics sector procedures",
    "publisher": "Uruguay Ministry of Public Health",
    "url": "https://www.gub.uy/ministerio-salud-publica/evaluacion-sanitaria/alimentos/sector-cosmeticos",
    "retrievedOn": "2026-12-05",
    "scope": "Lists cosmetic registration procedures by grade. It does not verify an individual product or shipment.",
    "kind": "regulatory"
  },
  "PY_DINAVISA_DECREE_2942": {
    "id": "PY_DINAVISA_DECREE_2942",
    "label": "Decree 2942/2024 on cosmetics and perfumes",
    "publisher": "DINAVISA",
    "url": "https://dinavisa.gov.py/wp-content/uploads/2025/08/DECRETO-2942-2024.pdf",
    "retrievedOn": "2026-12-05",
    "scope": "Describes the cosmetics and perfume framework and procedures by grade. It does not verify an individual product or shipment.",
    "kind": "regulatory"
  },
  "EC_ARCSA_FOREIGN_COSMETICS": {
    "id": "EC_ARCSA_FOREIGN_COSMETICS",
    "label": "Mandatory notification for foreign-manufactured cosmetic products",
    "publisher": "ARCSA",
    "url": "https://www.controlsanitario.gob.ec/notificacion-sanitaria-obligatoria-de-productos-cosmeticos-fabricacion-extranjera/",
    "retrievedOn": "2026-12-05",
    "scope": "Describes the notification procedure for foreign-manufactured cosmetic products. It does not verify a specific product or establishment.",
    "kind": "regulatory"
  },
  "AR_ANMAT_COSMETICS_ESTABLISHMENT": {
    "id": "AR_ANMAT_COSMETICS_ESTABLISHMENT",
    "label": "Establishment authorization declaration under Provision 7939/2025",
    "publisher": "ANMAT",
    "url": "https://www.argentina.gob.ar/node/492971",
    "retrievedOn": "2026-12-05",
    "scope": "Describes the establishment authorization declaration procedure. It does not verify a specific product or establishment.",
    "kind": "regulatory"
  },
  "CL_ISP_PERFUME_NOTIFICATION": {
    "id": "CL_ISP_PERFUME_NOTIFICATION",
    "label": "Perfume importer and notification FAQ",
    "publisher": "Instituto de Salud Pública de Chile",
    "url": "https://www.ispch.cl/pregunta-frecuente/p-123/",
    "retrievedOn": "2026-12-05",
    "scope": "Describes the company and perfume notification pathway. It does not verify the status of a specific perfume.",
    "kind": "regulatory"
  },
  "PE_DIGEMID_COSMETICS_NSO": {
    "id": "PE_DIGEMID_COSMETICS_NSO",
    "label": "Mandatory sanitary notification for cosmetics",
    "publisher": "Peruvian Ministry of Health",
    "url": "https://www.gob.pe/22921-solicitar-la-notificacion-sanitaria-obligatoria-nso-para-productos-cosmeticos",
    "retrievedOn": "2026-12-05",
    "scope": "Lists notification requirements and supporting records. It does not verify an individual product or filing.",
    "kind": "regulatory"
  },
  "MX_NOM141_COSMETIC_LABELLING": {
    "id": "MX_NOM141_COSMETIC_LABELLING",
    "label": "NOM-141 labelling for prepackaged cosmetics",
    "publisher": "Mexican Secretariat of Economy",
    "url": "https://platiica.economia.gob.mx/normalizacion/nom-141-ssa1-scfi-2012/",
    "retrievedOn": "2026-12-05",
    "scope": "Identifies the Mexican prepackaged cosmetics labelling standard. It does not assess an individual retail pack.",
    "kind": "regulatory"
  },
  "CO_INVIMA_COSMETICS_FAQ": {
    "id": "CO_INVIMA_COSMETICS_FAQ",
    "label": "Frequently asked questions about cosmetics",
    "publisher": "Invima",
    "url": "https://www.invima.gov.co/cosmeticos-aseo-plaguicidas/preguntas-frecuentes",
    "retrievedOn": "2026-12-05",
    "scope": "Addresses notification, labels, parallel imports and promotional sets. It does not establish a specific product’s compliance.",
    "kind": "regulatory"
  },
  "ID_BPOM_NOTIFICATION_GUIDE": {
    "id": "ID_BPOM_NOTIFICATION_GUIDE",
    "label": "Technical guidance on cosmetic notification",
    "publisher": "Indonesia Food and Drug Authority (BPOM)",
    "url": "https://pmpuotskkos.pom.go.id/storage/informasipublik/Direktorat-PMPU-OTSKK-Juknis%20No%20Notifikasi%20Kosmetik.pdf",
    "retrievedOn": "2026-12-04",
    "scope": "Provides official cosmetic product documentation and market requirements. It does not establish the status of an individual formula or product.",
    "kind": "regulatory"
  },
  "VN_DAV_COSMETICS_CONSOLIDATED": {
    "id": "VN_DAV_COSMETICS_CONSOLIDATED",
    "label": "Consolidated cosmetic management circular",
    "publisher": "Drug Administration of Vietnam",
    "url": "https://dav.gov.vn/upload_images/files/VBHN%20TT%2006%2029%2034%2009%20155%20ve%20quan%20ly%20my%20pham%2023_7_2025_signed.pdf",
    "retrievedOn": "2026-12-04",
    "scope": "Provides official cosmetic product documentation and market requirements. It does not establish the status of an individual formula or product.",
    "kind": "regulatory"
  },
  "MY_MOH_NOTIFIED_COSMETICS": {
    "id": "MY_MOH_NOTIFIED_COSMETICS",
    "label": "Notified cosmetic products dataset",
    "publisher": "Malaysia Ministry of Health",
    "url": "https://data.moh.gov.my/data-catalogue/cosmetic_notifications",
    "retrievedOn": "2026-12-03",
    "scope": "Provides official notification or commercial import information. It does not establish the status of an individual shipment.",
    "kind": "regulatory"
  },
  "TH_FDA_COSMETIC_NOTIFICATION": {
    "id": "TH_FDA_COSMETIC_NOTIFICATION",
    "label": "How to apply for permission on cosmetics",
    "publisher": "Thai Food and Drug Administration",
    "url": "https://en.fda.moph.go.th/entrepreneurs-cosmetics/category/how-to-apply-for-permission-on-cosmetics/",
    "retrievedOn": "2026-12-03",
    "scope": "Provides official notification or commercial import information. It does not establish the status of an individual shipment.",
    "kind": "regulatory"
  },
  "TH_FDA_COMMERCIAL_IMPORT": {
    "id": "TH_FDA_COMMERCIAL_IMPORT",
    "label": "Guideline of importation for sale",
    "publisher": "Thai Food and Drug Administration",
    "url": "https://en.fda.moph.go.th/import-inspection-service/guideline-of-importation-for-sale-01",
    "retrievedOn": "2026-12-03",
    "scope": "Provides official notification or commercial import information. It does not establish the status of an individual shipment.",
    "kind": "regulatory"
  },
  "CH_BLV_COSMETICS_FILE": {
    "id": "CH_BLV_COSMETICS_FILE",
    "label": "Cosmetics product information file, safety report and GMP",
    "publisher": "Swiss Federal Food Safety and Veterinary Office",
    "url": "https://www.blv.admin.ch/de/produktinformationsdatei-mit-sicherheitsbericht-und-gmp",
    "retrievedOn": "2026-12-03",
    "scope": "Explains the stated cosmetics requirements. It does not establish compliance for a specific fragrance or shipment.",
    "kind": "regulatory"
  },
  "SE_MPA_COSMETICS_LABEL": {
    "id": "SE_MPA_COSMETICS_LABEL",
    "label": "Cosmetics labelling",
    "publisher": "Swedish Medical Products Agency",
    "url": "https://www.lakemedelsverket.se/sv/kosmetika/tillverka-importera-och-salja-kosmetika/markning/",
    "retrievedOn": "2026-12-03",
    "scope": "Explains the stated cosmetics requirements. It does not establish compliance for a specific fragrance or shipment.",
    "kind": "regulatory"
  },
  "DK_EPA_COSMETICS_LABEL": {
    "id": "DK_EPA_COSMETICS_LABEL",
    "label": "Cosmetics labelling fact sheet",
    "publisher": "Danish Environmental Protection Agency",
    "url": "https://mst.dk/erhverv/sikker-kemi/kemikalier/regler-og-handlingsplaner/faktaark-om-kemikaliereglerne/faktaark-maerkning-af-kosmetik",
    "retrievedOn": "2026-12-03",
    "scope": "Explains the stated cosmetics requirements. It does not establish compliance for a specific fragrance or shipment.",
    "kind": "regulatory"
  },
  "DK_EPA_COSMETICS_DOSSIER": {
    "id": "DK_EPA_COSMETICS_DOSSIER",
    "label": "Responsible Person dossier guidance",
    "publisher": "Danish Environmental Protection Agency",
    "url": "https://mst.dk/erhverv/sikker-kemi/kemikalier/fokus-paa-saerlige-produkter/kosmetiske-produkter/tjekliste-til-ansvarlig-person/ansvarlig-person-dossier",
    "retrievedOn": "2026-12-03",
    "scope": "Explains the stated cosmetics requirements. It does not establish compliance for a specific fragrance or shipment.",
    "kind": "regulatory"
  },
  "FR_DGCCRF_COSMETICS_LABEL": {
    "id": "FR_DGCCRF_COSMETICS_LABEL",
    "label": "Cosmetics label guidance",
    "publisher": "French DGCCRF",
    "url": "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/etiquetage-de-vos-produits-cosmetiques-comment-le-decrypter",
    "retrievedOn": "2026-12-03",
    "scope": "Explains local cosmetics guidance for the activity or presentation described. It does not establish compliance for an individual fragrance or shipment.",
    "kind": "regulatory"
  },
  "DE_BVL_COSMETICS_RETAIL": {
    "id": "DE_BVL_COSMETICS_RETAIL",
    "label": "Cosmetics duties for online retailers",
    "publisher": "German Federal Office of Consumer Protection and Food Safety",
    "url": "https://www.bvl.bund.de/SharedDocs/Downloads/03_Verbraucherprodukte/FAQ/FAQ_Haendler_Kosmetik.pdf?__blob=publicationFile&v=9",
    "retrievedOn": "2026-12-03",
    "scope": "Explains local cosmetics guidance for the activity or presentation described. It does not establish compliance for an individual fragrance or shipment.",
    "kind": "regulatory"
  },
  "NL_NVWA_COSMETICS_LABEL": {
    "id": "NL_NVWA_COSMETICS_LABEL",
    "label": "Cosmetics labelling guidance",
    "publisher": "Netherlands Food and Consumer Product Safety Authority",
    "url": "https://www.nvwa.nl/onderwerpen/productveiligheid/etikettering-van-non-food-producten/etikettering-cosmetica",
    "retrievedOn": "2026-12-03",
    "scope": "Explains local cosmetics guidance for the activity or presentation described. It does not establish compliance for an individual fragrance or shipment.",
    "kind": "regulatory"
  },
  "IT_HEALTH_COSMETICS_IMPORT": {
    "id": "IT_HEALTH_COSMETICS_IMPORT",
    "label": "Operating procedure for cosmetics import controls",
    "publisher": "Italian Ministry of Health",
    "url": "https://www.salute.gov.it/new/sites/default/files/2026-08/POS12ver2.0_signed-signed_signed_signed.pdf",
    "retrievedOn": "2026-12-03",
    "scope": "Explains local cosmetics guidance for the activity or presentation described. It does not establish compliance for an individual fragrance or shipment.",
    "kind": "regulatory"
  },
  "ES_AEMPS_COSMETICS_ACTIVITIES": {
    "id": "ES_AEMPS_COSMETICS_ACTIVITIES",
    "label": "Declaration of cosmetics manufacturing or import activities",
    "publisher": "Spanish Agency for Medicines and Medical Devices",
    "url": "https://www.aemps.gob.es/preguntas-y-respuestas-mas-frecuentes-sobre-la-declaracion-responsable-de-actividades-de-fabricacion-y-o-importacion-de-productos-cosmeticos/",
    "retrievedOn": "2026-12-03",
    "scope": "Explains local cosmetics guidance for the activity or presentation described. It does not establish compliance for an individual fragrance or shipment.",
    "kind": "regulatory"
  },
  "IE_HPRA_COSMETICS_LABEL": {
    "id": "IE_HPRA_COSMETICS_LABEL",
    "label": "Cosmetic products labelling",
    "publisher": "Health Products Regulatory Authority",
    "url": "https://www.hpra.ie/regulation/cosmetics/labelling-and-claims/cosmetic-products-labelling",
    "retrievedOn": "2026-12-03",
    "scope": "Explains local cosmetics guidance for the activity or presentation described. It does not establish compliance for an individual fragrance or shipment.",
    "kind": "regulatory"
  },
  "IN_CDSCO_COSMETICS_RULES": {
    "id": "IN_CDSCO_COSMETICS_RULES",
    "label": "Cosmetics Rules 2020",
    "publisher": "Central Drugs Standard Control Organization",
    "url": "https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2022/cos_rules/Cosmetics%20Rules%202020.pdf",
    "retrievedOn": "2026-12-03",
    "scope": "Provides the rules for cosmetics manufacturing and import registration. It does not establish the status of any product or factory.",
    "kind": "regulatory"
  },
  "JP_MHLW_COSMETIC_STANDARDS": {
    "id": "JP_MHLW_COSMETIC_STANDARDS",
    "label": "Standards for cosmetic products",
    "publisher": "Japan Ministry of Health, Labour and Welfare",
    "url": "https://www.mhlw.go.jp/content/001257665.pdf",
    "retrievedOn": "2026-12-02",
    "scope": "Describes standards for cosmetic ingredients. It does not establish any specific product’s compliance.",
    "kind": "regulatory"
  },
  "ANVISA_COSMETIC_REGULARIZATION_RULES": {
    "id": "ANVISA_COSMETIC_REGULARIZATION_RULES",
    "label": "Consolidated cosmetics regulations",
    "publisher": "Anvisa",
    "url": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2024/anvisa-revisa-e-consolida-normas-das-areas-de-cosmeticos-e-saneantes",
    "retrievedOn": "2026-12-02",
    "scope": "Summarizes the revised cosmetics framework, including labelling and regularization. It does not assess an individual perfume.",
    "kind": "regulatory"
  },
  "FDA_COSMETIC_FACILITY_LISTING": {
    "id": "FDA_COSMETIC_FACILITY_LISTING",
    "label": "Registration and listing of cosmetic product facilities and products",
    "publisher": "US Food and Drug Administration",
    "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-registration-and-listing-cosmetic-product-facilities-and-products",
    "retrievedOn": "2026-12-02",
    "scope": "Explains FDA facility registration, product listing and exemptions. It does not establish a particular facility or product’s status.",
    "kind": "regulatory"
  },
  "UK_COSMETIC_NOTIFICATION_SERVICE": {
    "id": "UK_COSMETIC_NOTIFICATION_SERVICE",
    "label": "Submit a cosmetic product notification",
    "publisher": "Office for Product Safety and Standards",
    "url": "https://www.gov.uk/guidance/submit-a-cosmetic-product-notification",
    "retrievedOn": "2026-12-02",
    "scope": "Describes Great Britain notification and points to the separate Northern Ireland procedure. It does not establish that any specific product was notified.",
    "kind": "regulatory"
  },
  "AU_COSMETICS_INGREDIENT_LABELLING": {
    "id": "AU_COSMETICS_INGREDIENT_LABELLING",
    "label": "Cosmetics ingredients labelling mandatory standard",
    "publisher": "Australian Competition and Consumer Commission",
    "url": "https://www.productsafety.gov.au/business/search-mandatory-standards/cosmetics-ingredients-labelling-mandatory-standard",
    "retrievedOn": "2026-12-02",
    "scope": "Describes Australian cosmetics ingredient labelling. It does not assess an individual retail pack.",
    "kind": "regulatory"
  },
  ...Object.fromEntries(gccFragranceSources.map((source) => [source.id, source])),
  "NIGERIA_NAFDAC_IMPORTED_COSMETICS": {
    "id": "NIGERIA_NAFDAC_IMPORTED_COSMETICS",
    "label": "Guidelines for registration of imported cosmetics",
    "publisher": "NAFDAC",
    "url": "https://nafdac.gov.ng/find-guidelines-on-cosmetics-and-other-related-products/",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the registration process and the application portal. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "GHANA_FDA_COSMETIC_PREMISES": {
    "id": "GHANA_FDA_COSMETIC_PREMISES",
    "label": "Licensing of cosmetic manufacturing premises",
    "publisher": "Ghana Food and Drugs Authority",
    "url": "https://fdaghana.gov.gh/wp-content/uploads/2024/09/GUIDELINE-FOR-LICENSING-OF-PREMISES-FOR-MANUFACTURING-COSMETICS-AND-HOUSEHOLD-CHEMICAL-SUBSTANCES.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Describes licensing for cosmetic manufacturing premises. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "KENYA_KEBS_IMPORT_MARK": {
    "id": "KENYA_KEBS_IMPORT_MARK",
    "label": "Import Standardization Mark guidelines",
    "publisher": "Kenya Bureau of Standards",
    "url": "https://www.kebs.org/wp-content/uploads/2023/09/IMPORT_STANDARDIZATION_MARK_GUIDELINES.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the import mark and conformity evidence. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "TANZANIA_TBS_COSMETICS": {
    "id": "TANZANIA_TBS_COSMETICS",
    "label": "Registration of premises and certification of products",
    "publisher": "Tanzania Bureau of Standards",
    "url": "https://www.tbs.go.tz/uploads/publications/en-1635245142-The%20Standards%20%28Registration%20Of%20Premises%20And%20Certification%20Of%20Products%29%20Regulations%2C%202021.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Sets out a regulatory framework for cosmetics and premises. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "UGANDA_UNBS_IMPORT_CLEARANCE": {
    "id": "UGANDA_UNBS_IMPORT_CLEARANCE",
    "label": "Inspection and clearance of imports amendment",
    "publisher": "Uganda National Bureau of Standards",
    "url": "https://www.unbs.go.ug/attachments/menus/57/THE%20UNBS%20%28INSPECTION%20%26%20CLEARANCE%29%20REGULATION%202022.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Addresses cosmetic marking verification in import clearance. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "RWANDA_FDA_COSMETIC_DOSSIER": {
    "id": "RWANDA_FDA_COSMETIC_DOSSIER",
    "label": "Cosmetic product registration documentation",
    "publisher": "Rwanda FDA",
    "url": "https://rwandafda.gov.rw/wp-content/uploads/2025/09/GuiGuidelines-on-Submission-of-Documentation-for-Registration-of-Cosmetic-Products.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Lists documentation fields including applicant and manufacturer details. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "ETHIOPIA_EFDA_COSMETICS_DIRECTIVE": {
    "id": "ETHIOPIA_EFDA_COSMETICS_DIRECTIVE",
    "label": "Cosmetics import, export and wholesale directive",
    "publisher": "Ethiopian Food and Drug Authority",
    "url": "https://www.efda.gov.et/wp-content/uploads/2020/04/331_Cosmetics_Import_Export_and_Whole_sale_Control_Directive_No-331-2020.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Describes competence certification and trading roles. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "SENEGAL_ARP_HEALTH_PRODUCTS_LAW": {
    "id": "SENEGAL_ARP_HEALTH_PRODUCTS_LAW",
    "label": "Law on medicines and other health products",
    "publisher": "Senegalese Pharmaceutical Regulatory Agency",
    "url": "https://arp.sn/wp-content/uploads/2024/04/Loi-n%C2%B02023-06-du-13-juin-2023-relative-aux-medicaments-aux-autres-produits-de-sante-et-a-la-pharmacie.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies the decree-based framework for cosmetics and hygiene products. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "COTE_DIVOIRE_AIRP_PORTAL": {
    "id": "COTE_DIVOIRE_AIRP_PORTAL",
    "label": "SIGIR regulatory services portal",
    "publisher": "Ivorian Pharmaceutical Regulatory Authority",
    "url": "https://sigir.airp.ci/acces",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies entry points for regulated operators including artisanal cosmetics producers. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "TUNISIA_DPM_IMPORT_CONTROL": {
    "id": "TUNISIA_DPM_IMPORT_CONTROL",
    "label": "Technical import control procedures",
    "publisher": "Tunisia medicines and health products administration",
    "url": "https://dpm.tn/controle-technique/procedure",
    "retrievedOn": "2026-11-30",
    "scope": "Links to import-control procedures and a cosmetic documentation checklist. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "COLOMBIA_INVIMA_COSMETICS": {
    "id": "COLOMBIA_INVIMA_COSMETICS",
    "label": "Cosmetic product questions",
    "publisher": "INVIMA",
    "url": "https://mesasivicosapp.invima.gov.co/cosmeticos-aseo-plaguicidas/preguntas-frecuentes",
    "retrievedOn": "2026-11-30",
    "scope": "Explains cosmetic notifications and how parallel importers are identified. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "PERU_DIGEMID_COSMETICS": {
    "id": "PERU_DIGEMID_COSMETICS",
    "label": "Cosmetic product notification and lot information",
    "publisher": "DIGEMID",
    "url": "https://bvcenadim.digemid.minsa.gob.pe/files/Ficha_cosmetic_08_2025F.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Illustrates the notification code and lot identifier. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "ECUADOR_ARCSA_COSMETICS": {
    "id": "ECUADOR_ARCSA_COSMETICS",
    "label": "Recognition of a cosmetic notification",
    "publisher": "ARCSA",
    "url": "https://www.controlsanitario.gob.ec/reconocimiento-notificacion-cosmetico/",
    "retrievedOn": "2026-11-30",
    "scope": "Explains application steps for recognition of a cosmetic notification code. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "BOLIVIA_AGEMED_COSMETICS": {
    "id": "BOLIVIA_AGEMED_COSMETICS",
    "label": "Consumer guidance on cosmetic notifications",
    "publisher": "AGEMED",
    "url": "https://www.agemed.gob.bo/archivo_farmacovigi/alertas/2026/ALERTA_167_2026.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "States the role of mandatory sanitary notification for cosmetics. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "ANDEAN_COSMETICS_DECISION": {
    "id": "ANDEAN_COSMETICS_DECISION",
    "label": "Official Gazette on cosmetics harmonisation",
    "publisher": "Andean Community",
    "url": "https://www.comunidadandina.org/normativa-files/uploads/Gaceta_5830_336c5accab.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Summarizes Decision 833 as amended and the notification framework. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "ARGENTINA_ANMAT_COSMETICS": {
    "id": "ARGENTINA_ANMAT_COSMETICS",
    "label": "Cosmetics",
    "publisher": "ANMAT",
    "url": "https://www.argentina.gob.ar/anmat/regulados/cosmeticos",
    "retrievedOn": "2026-11-30",
    "scope": "Describes cosmetics and links to related regulatory resources. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "URUGUAY_MSP_COSMETICS": {
    "id": "URUGUAY_MSP_COSMETICS",
    "label": "Grade 1 cosmetic registration and sale authorisation",
    "publisher": "Uruguay Ministry of Public Health",
    "url": "https://www.gub.uy/tramites/registro-autorizacion-venta-renovacion-productos-cosmeticos-grado-1",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the procedure for eligible cosmetics and perfumes. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "PARAGUAY_DINAVISA_COSMETICS": {
    "id": "PARAGUAY_DINAVISA_COSMETICS",
    "label": "Personal hygiene products, cosmetics and perfumes",
    "publisher": "DINAVISA",
    "url": "https://dinavisa.gov.py/productos-higiene-personal-cosmeticos-perfumes/",
    "retrievedOn": "2026-11-30",
    "scope": "Lists Paraguayan decrees and regional technical instruments. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "COSTA_RICA_MOH_COSMETICS": {
    "id": "COSTA_RICA_MOH_COSMETICS",
    "label": "Registration of cosmetics",
    "publisher": "Costa Rica Ministry of Health",
    "url": "https://www.ministeriodesalud.go.cr/index.php?id=96",
    "retrievedOn": "2026-11-30",
    "scope": "Lists documentation for cosmetic registration. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "PANAMA_MINSA_COSMETICS": {
    "id": "PANAMA_MINSA_COSMETICS",
    "label": "Sanitary registration for cosmetics",
    "publisher": "Panama Digital",
    "url": "https://www.panamadigital.gob.pa/InformacionTramite/registro-sanitario-para-los-cosmeticos-y-cosmeticos-medicados",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the Ministry of Health service and examples of documentation. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "GUATEMALA_MSPAS_COSMETICS": {
    "id": "GUATEMALA_MSPAS_COSMETICS",
    "label": "Registration and inscription forms",
    "publisher": "Guatemala Ministry of Public Health and Social Assistance",
    "url": "https://medicamentos.mspas.gob.gt/index.php/formularios/registro-e-inscripcion",
    "retrievedOn": "2026-11-30",
    "scope": "Provides cosmetic forms including recognition and amendment resources. It does not establish compliance for a particular product or shipment.",
    "kind": "regulatory"
  },
  "DK_EPA_COSMETIC_CLAIMS": {
    "id": "DK_EPA_COSMETIC_CLAIMS",
    "label": "Misleading marketing of cosmetics",
    "publisher": "Danish Environmental Protection Agency",
    "url": "https://eng.mst.dk/chemicals/chemicals-in-products/chemical-legislation/fact-sheets-on-legislation/fact-sheet-misleading-marketing-of-cosmetics-1",
    "retrievedOn": "2026-11-30",
    "scope": "Explains cosmetics marketing and distributor responsibilities. It does not validate a particular product or package.",
    "kind": "regulatory"
  },
  "FINLAND_TUKES_COSMETIC_LABEL": {
    "id": "FINLAND_TUKES_COSMETIC_LABEL",
    "label": "Labelling of cosmetics",
    "publisher": "Finnish Safety and Chemicals Agency",
    "url": "https://tukes.fi/chemicals/cosmetics/labelling-of-cosmetics",
    "retrievedOn": "2026-11-30",
    "scope": "Explains Finnish and Swedish label particulars. It does not validate a particular product or package.",
    "kind": "regulatory"
  },
  "GREECE_EOF_COSMETIC_DIRECTORY": {
    "id": "GREECE_EOF_COSMETIC_DIRECTORY",
    "label": "Production and distribution permit directory",
    "publisher": "Greek National Organization for Medicines",
    "url": "https://www.eof.gr/en/%CE%AC%CE%B4%CE%B5%CE%B9%CE%B1-%CE%B4%CF%85%CE%BD%CE%B1%CF%84%CF%8C%CF%84%CE%B7%CF%84%CE%B1%CF%82-%CF%80%CE%B1%CF%81%CE%B1%CE%B3%CF%89%CE%B3%CE%AE%CF%82-%CE%B4%CE%B9%CE%B1%CE%BA%CE%AF%CE%BD%CE%B7-2/",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies an official resource for cosmetic procedures. It does not validate a particular product or package.",
    "kind": "regulatory"
  },
  "ROMANIA_ANPC_COSMETIC_GUIDE": {
    "id": "ROMANIA_ANPC_COSMETIC_GUIDE",
    "label": "Guide to cosmetics regulation",
    "publisher": "Romanian National Authority for Consumer Protection",
    "url": "https://anpc.ro/wp-content/uploads/2025/06/Ghid-Produse-Cosmetice-1.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Explains Romanian packaging particulars. It does not validate a particular product or package.",
    "kind": "regulatory"
  },
  "HUNGARY_NNGYK_COSMETIC_CLAIMS": {
    "id": "HUNGARY_NNGYK_COSMETIC_CLAIMS",
    "label": "Guidance on criteria for cosmetic claims",
    "publisher": "Hungarian National Center for Public Health and Pharmacy",
    "url": "https://nngyk.gov.hu/dokumentumok/kozegeszsegugyi_foosztaly/%C3%BAtmutat%C3%B3_a_kozmetikai_term%C3%A9kekre_vonatkoz%C3%B3_%C3%A1ll%C3%ADt%C3%A1sok_krit%C3%A9riumair%C3%B3l.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Describes criteria for cosmetic claims. It does not validate a particular product or package.",
    "kind": "regulatory"
  },
  "CROATIA_MOH_COSMETIC_LABEL": {
    "id": "CROATIA_MOH_COSMETIC_LABEL",
    "label": "Cosmetic packaging and labels",
    "publisher": "Croatian Ministry of Health",
    "url": "https://zdravstvo.gov.hr/o-ministarstvu/djelokrug-1297/sanitarna-inspekcija/predmeti-opce-uporabe-i-zastita-od-buke/kozmeticki-proizvodi-1832/sadrzaj-i-nacin-deklariranja-kozmetickih-proizvoda/2741?big=1",
    "retrievedOn": "2026-11-30",
    "scope": "Describes information on cosmetic containers and packaging. It does not validate a particular product or package.",
    "kind": "regulatory"
  },
  "SLOVENIA_SPOT_COSMETICS": {
    "id": "SLOVENIA_SPOT_COSMETICS",
    "label": "Cosmetic retail guidance",
    "publisher": "Slovenia SPOT business portal",
    "url": "https://spot.gov.si/sl/dejavnosti-in-poklici/dejavnosti/trgovina-na-drobno-s-kozmeticnimi-izdelki",
    "retrievedOn": "2026-11-30",
    "scope": "Describes cosmetic retail and packaging requirements. It does not validate a particular product or package.",
    "kind": "regulatory"
  },
  "TURKIYE_COSMETIC_RULES": {
    "id": "TURKIYE_COSMETIC_RULES",
    "label": "Cosmetic products sectoral guide",
    "publisher": "T\u00fcrkiye Ministry of Trade",
    "url": "https://urunkurallari.ticaret.gov.tr/en/sectoral-guide/cosmetic-products",
    "retrievedOn": "2026-11-30",
    "scope": "Describes cosmetic safety assessment and roles. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "BANGLADESH_DGDA_COSMETICS": {
    "id": "BANGLADESH_DGDA_COSMETICS",
    "label": "Drugs and Cosmetics Act 2023",
    "publisher": "Bangladesh Directorate General of Drug Administration",
    "url": "https://dgda.gov.bd/pages/laws/%E0%A6%94%E0%A6%B7%E0%A6%A7-%E0%A6%93-%E0%A6%95%E0%A6%B8%E0%A6%AE%E0%A7%87%E0%A6%9F%E0%A6%BF%E0%A6%95-%E0%A6%86%E0%A6%87%E0%A6%A8-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%A9-82a7fa-6922d9f5933eb65569e0151c",
    "retrievedOn": "2026-11-30",
    "scope": "Provides the statutory framework for cosmetics in Bangladesh. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "PAKISTAN_GENERAL_COSMETICS": {
    "id": "PAKISTAN_GENERAL_COSMETICS",
    "label": "Pakistan General Cosmetics Act 2023",
    "publisher": "Pakistan Code",
    "url": "https://pakistancode.gov.pk/pdffiles/administrator7a849d0d2949c3ba717b581a01e7fed8.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Provides the statutory framework for general cosmetics including quality and labelling. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "EGYPT_EDA_COSMETIC_NOTIFICATION": {
    "id": "EGYPT_EDA_COSMETIC_NOTIFICATION",
    "label": "Regulatory guide for cosmetics notification",
    "publisher": "Egyptian Drug Authority",
    "url": "https://www.edaegypt.gov.eg/media/5ktjkuet/guide-line-regulatory-guide-for-cosmetics-notification_.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Describes notification of local and imported cosmetics. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "MOROCCO_COSMETICS_CIRCULAR": {
    "id": "MOROCCO_COSMETICS_CIRCULAR",
    "label": "Circular on registration of cosmetics",
    "publisher": "Morocco Ministry of Health",
    "url": "https://www.sante.gov.ma/Reglementation/REGLEMENTATIONDESPRATIQUESMEDICALES/Circulaire%20N%C2%B0%2048%20DMP20%20Cadre%20relatif%20%C3%A0%20l%E2%80%99enregistrement%20des%20produits%20cosm%C3%A9tique.pdf?ID=4",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the published advance registration framework. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "PORTUGAL_INFARMED_COSMETICS": {
    "id": "PORTUGAL_INFARMED_COSMETICS",
    "label": "Cosmetic products and the Responsible Person",
    "publisher": "INFARMED",
    "url": "https://www.infarmed.pt/documents/15786/4183417/Perguntas%2Bfrequentes%2Bsobre%2Bprodutos%2Bcosm%C3%A9ticos%3A%2BPessoa%2Brespons%C3%A1vel/78f99f4f-c4d7-e9b1-a707-d66c6d7e6f79",
    "retrievedOn": "2026-11-30",
    "scope": "Explains Responsible Person roles under the EU cosmetics regulation. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "POLAND_GIS_COSMETICS": {
    "id": "POLAND_GIS_COSMETICS",
    "label": "Guidance on buying and selling cosmetic products",
    "publisher": "Poland Chief Sanitary Inspectorate",
    "url": "https://www.gov.pl/web/gis/kupujesz-lub-sprzedajesz-recznie-wykonane-kosmetyki-pamietaj-o-waznych-zasadach",
    "retrievedOn": "2026-11-30",
    "scope": "Explains duties associated with selling cosmetics, including through online platforms. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "NZ_EPA_COSMETICS": {
    "id": "NZ_EPA_COSMETICS",
    "label": "Cosmetics",
    "publisher": "New Zealand Environmental Protection Authority",
    "url": "https://www.epa.govt.nz/hazardous-substances/rules-notices-and-how-to-comply/specific-substance-guidance/cosmetics/",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the Cosmetic Products Group Standard and links to the timing of changes. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "MEXICO_COFEPRIS_COSMETICS": {
    "id": "MEXICO_COFEPRIS_COSMETICS",
    "label": "Cosmetic product standards",
    "publisher": "COFEPRIS",
    "url": "https://www.gob.mx/cofepris/acciones-y-programas/productos-cosmeticos",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies standards including NOM-141 for prepackaged cosmetics. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "CHILE_ISP_COSMETIC_PROCEDURES": {
    "id": "CHILE_ISP_COSMETIC_PROCEDURES",
    "label": "Registration, notification and other cosmetic procedures",
    "publisher": "Instituto de Salud P\u00fablica de Chile",
    "url": "https://www.ispch.cl/anamed/cosmeticos/registro-notificacion-y-tramites-de-productos-cosmeticos/",
    "retrievedOn": "2026-11-30",
    "scope": "Describes cosmetic procedures and links to registration and notification resources. It does not establish compliance for an individual product or shipment.",
    "kind": "regulatory"
  },
  "SAUDI_SFDA_COSMETICS": {
    "id": "SAUDI_SFDA_COSMETICS",
    "label": "Guidance for cosmetic product notification",
    "publisher": "Saudi Food and Drug Authority",
    "url": "https://sfda.gov.sa/sites/default/files/2025-01/GuidanceRequirementsCosmeticProductNotification_compressed.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Describes cosmetic notification pathways and the GHAD system. It does not determine the status of a specific item.",
    "kind": "regulatory"
  },
  "QATAR_CUSTOMS_IMPORT": {
    "id": "QATAR_CUSTOMS_IMPORT",
    "label": "Importation procedures",
    "publisher": "Qatar General Authority of Customs",
    "url": "https://www.customs.gov.qa/English/Procedures/UnifiedGuide/Pages/Importation.aspx",
    "retrievedOn": "2026-11-30",
    "scope": "Explains commercial import declarations and supporting documents. It does not determine the classification of a specific perfume.",
    "kind": "regulatory"
  },
  "BAHRAIN_MOH_COSMETIC_IMPORT": {
    "id": "BAHRAIN_MOH_COSMETIC_IMPORT",
    "label": "Cosmetic import and licensing questions",
    "publisher": "Bahrain Ministry of Health",
    "url": "https://www.moh.gov.bh/OtherPages/Faq?lang=en",
    "retrievedOn": "2026-11-30",
    "scope": "Describes prior licensing, customs clearance and data requested for cosmetics. It does not approve any particular shipment.",
    "kind": "regulatory"
  },
  "OMAN_CUSTOMS_COSMETIC_IMPORT": {
    "id": "OMAN_CUSTOMS_COSMETIC_IMPORT",
    "label": "Permit to import chemical and cosmetic products",
    "publisher": "Oman Directorate General of Customs",
    "url": "https://www.customs.gov.om/en/business-services/permit/permit-to-import-chemical-and-cosmetic-products",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the import permit service and conformity records. It does not classify or authorise an individual shipment.",
    "kind": "regulatory"
  },
  "CHINA_NMPA_COSMETIC_FILING": {
    "id": "CHINA_NMPA_COSMETIC_FILING",
    "label": "Provisions for registration and filing of cosmetics",
    "publisher": "China National Medical Products Administration",
    "url": "https://english.nmpa.gov.cn/2022-06/30/c_785637.htm",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the cosmetic registration and filing framework. It does not classify a particular proposed product.",
    "kind": "regulatory"
  },
  "THAI_FDA_IMPORT_INSPECTION": {
    "id": "THAI_FDA_IMPORT_INSPECTION",
    "label": "Import inspection service",
    "publisher": "Thai Food and Drug Administration",
    "url": "https://en.fda.moph.go.th/import-inspection-service",
    "retrievedOn": "2026-11-30",
    "scope": "Describes notification and import inspection documentation for cosmetics. It does not establish which procedure covers a particular shipment.",
    "kind": "regulatory"
  },
  "INDONESIA_BPOM_COSMETIC_IMPORT": {
    "id": "INDONESIA_BPOM_COSMETIC_IMPORT",
    "label": "Cosmetic export and import questions",
    "publisher": "Indonesian Food and Drug Authority",
    "url": "https://waskos.pom.go.id/storage/medialain/Direktorat-Pengawasan-Kosmetik-FAQ%20Ekspor%20Impor%202026_compressed.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Explains notification and import approval for cosmetics intended to circulate in Indonesia. It does not establish the status of a specific product.",
    "kind": "regulatory"
  },
  "VIETNAM_COSMETIC_PROCLAMATION": {
    "id": "VIETNAM_COSMETIC_PROCLAMATION",
    "label": "Cosmetic product proclamation",
    "publisher": "Vietnam Trade Information Portal",
    "url": "https://www.vietnamtradeportal.gov.vn/index.php?id=405&r=searchProcedure%2Fview2",
    "retrievedOn": "2026-11-30",
    "scope": "Describes cosmetic product proclamation and identifies the responsible authority. It does not review the status of any specific product.",
    "kind": "regulatory"
  },
  "SOUTH_AFRICA_COSMETICS_ACT": {
    "id": "SOUTH_AFRICA_COSMETICS_ACT",
    "label": "Foodstuffs, Cosmetics and Disinfectants Act",
    "publisher": "South African Government",
    "url": "https://www.gov.za/documents/foodstuffs-cosmetics-and-disinfectants-act-2-jun-1972-0000",
    "retrievedOn": "2026-11-30",
    "scope": "Provides the statutory framework for cosmetic manufacture, sale and import. It does not establish the compliance of a particular product.",
    "kind": "regulatory"
  },
  "SWISS_COSMETIC_IMPORTS": {
    "id": "SWISS_COSMETIC_IMPORTS",
    "label": "Cassis de Dijon principle for consumer products",
    "publisher": "Swiss Federal Food Safety and Veterinary Office",
    "url": "https://www.blv.admin.ch/en/the-cassis-de-dijon-principle-consumer-products",
    "retrievedOn": "2026-11-30",
    "scope": "Explains the Swiss route for qualifying imported cosmetics and safety language requirements. It does not classify a specific perfume.",
    "kind": "regulatory"
  },
  "SWEDEN_MPA_COSMETICS": {
    "id": "SWEDEN_MPA_COSMETICS",
    "label": "Cosmetics",
    "publisher": "Swedish Medical Products Agency",
    "url": "https://www.lakemedelsverket.se/en/cosmetics",
    "retrievedOn": "2026-11-30",
    "scope": "Describes Swedish oversight of cosmetic contents and labelling. It does not verify an individual pack.",
    "kind": "regulatory"
  },
  "AUSTRIA_AGES_COSMETICS": {
    "id": "AUSTRIA_AGES_COSMETICS",
    "label": "Cosmetic products from third countries",
    "publisher": "Austrian Agency for Health and Food Safety",
    "url": "https://www.ages.at/en/research/wissen-aktuell/detail/kosmetische-mittel-aus-drittlaendern-1",
    "retrievedOn": "2026-11-30",
    "scope": "Reports findings from Austrian cosmetic inspections, including German label issues. It does not approve a particular product.",
    "kind": "regulatory"
  },
  "IRELAND_HPRA_RESPONSIBLE_PERSON": {
    "id": "IRELAND_HPRA_RESPONSIBLE_PERSON",
    "label": "The Responsible Person for cosmetic products",
    "publisher": "Health Products Regulatory Authority",
    "url": "https://www.hpra.ie/regulation/cosmetics/obligations-of-responsible-persons/the-responsible-person-for-cosmetic-products",
    "retrievedOn": "2026-11-30",
    "scope": "Summarizes the Responsible Person role and product file obligations. It does not establish who is responsible for an individual item.",
    "kind": "regulatory"
  },
  "INDIA_CDSCO_COSMETICS": {
    "id": "INDIA_CDSCO_COSMETICS",
    "label": "Cosmetics regulation and import registration",
    "publisher": "Central Drugs Standard Control Organisation",
    "url": "https://www.cdsco.gov.in/opencms/en/Cosmetics/cosmetics/",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the registration and licensing structure for Indian cosmetics. It does not determine the classification of a particular fragrance.",
    "kind": "regulatory"
  },
  "MALAYSIA_NPRA_COSMETIC_NOTIFICATION": {
    "id": "MALAYSIA_NPRA_COSMETIC_NOTIFICATION",
    "label": "Cosmetic notification",
    "publisher": "National Pharmaceutical Regulatory Agency",
    "url": "https://npra.gov.my/index.php/en/component/content/article/147-english/guidelines-cosmetic/1595-2-0-cosmetic-notification",
    "retrievedOn": "2026-11-30",
    "scope": "Describes cosmetic notification and the notification holder role in Malaysia. It does not establish the status of a listed product.",
    "kind": "regulatory"
  },
  "SINGAPORE_HSA_COSMETIC_NOTIFICATION": {
    "id": "SINGAPORE_HSA_COSMETIC_NOTIFICATION",
    "label": "Submit notification and re-notification",
    "publisher": "Singapore Health Sciences Authority",
    "url": "https://www.hsa.gov.sg/cosmetic-products/cosmetic-product-notification/submit/",
    "retrievedOn": "2026-11-30",
    "scope": "Explains notification before supply, variants and specified exceptions. It does not determine whether a given shipment qualifies.",
    "kind": "regulatory"
  },
  "JAPAN_JETRO_COSMETIC_IMPORT": {
    "id": "JAPAN_JETRO_COSMETIC_IMPORT",
    "label": "Procedures for importing cosmetics into Japan",
    "publisher": "Japan External Trade Organization",
    "url": "https://www.jetro.go.jp/world/qa/04M-010768/",
    "retrievedOn": "2026-11-30",
    "scope": "Explains commercial cosmetic import procedures in Japan. It does not authorise a particular commercial shipment.",
    "kind": "regulatory"
  },
  "KOREA_COSMETICS_ACT": {
    "id": "KOREA_COSMETICS_ACT",
    "label": "Cosmetics Act",
    "publisher": "Korea Consumer Agency",
    "url": "https://www.kca.go.kr/down/eng/laws/18_Cosmetics%20Act.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Reproduces the business registration framework in the Korean Cosmetics Act. It does not verify any distributor or establish requirements for a particular product.",
    "kind": "regulatory"
  },
  "HEALTH_CANADA_COSMETIC_NOTIFICATION": {
    "id": "HEALTH_CANADA_COSMETIC_NOTIFICATION",
    "label": "Guide for cosmetic notifications",
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/consumer-product-safety/cosmetics/notification-cosmetics/guide.html",
    "retrievedOn": "2026-11-30",
    "scope": "Explains Canadian cosmetic notification responsibilities and timing. It does not establish the notification status of a particular product.",
    "kind": "regulatory"
  },
  "HEALTH_CANADA_COSMETIC_LABEL": {
    "id": "HEALTH_CANADA_COSMETIC_LABEL",
    "label": "Labelling of cosmetics",
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/consumer-product-safety/cosmetics/labelling.html",
    "retrievedOn": "2026-11-30",
    "scope": "Summarizes cosmetic label information, including bilingual information and metric net quantity. It does not assess an individual label.",
    "kind": "regulatory"
  },
  "ANVISA_COSMETIC_LOOKUP": {
    "id": "ANVISA_COSMETIC_LOOKUP",
    "label": "How to look up cosmetics and perfumes",
    "publisher": "Anvisa",
    "url": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2023/saiba-como-consultar-um-produto-de-higiene-pessoal-perfume-ou-cosmetico",
    "retrievedOn": "2026-11-30",
    "scope": "Explains lookup routes for cosmetics and perfumes in Brazil. It does not verify an Aroma Souq item.",
    "kind": "regulatory"
  },
  "GB_COSMETIC_MARKET_GUIDANCE": {
    "id": "GB_COSMETIC_MARKET_GUIDANCE",
    "label": "Making cosmetic products available to consumers in Great Britain",
    "publisher": "Office for Product Safety and Standards",
    "url": "https://www.gov.uk/guidance/making-cosmetic-products-available-to-consumers-in-great-britain",
    "retrievedOn": "2026-11-30",
    "scope": "Summarizes the process of placing cosmetics on the market in Great Britain. It does not establish compliance for a specific fragrance.",
    "kind": "regulatory"
  },
  "AICIS_COSMETIC_INTRODUCTIONS": {
    "id": "AICIS_COSMETIC_INTRODUCTIONS",
    "label": "Personal care, skincare, make-up and other cosmetic products",
    "publisher": "AICIS",
    "url": "https://www.industrialchemicals.gov.au/cosmetics-and-soap/personal-care-skincare-make-and-other-cosmetic-products",
    "retrievedOn": "2026-11-30",
    "scope": "Explains business responsibilities for Australian introduction of cosmetics. It does not classify an individual import.",
    "kind": "regulatory"
  },
  "AICIS_IMPORTED_INGREDIENTS": {
    "id": "AICIS_IMPORTED_INGREDIENTS",
    "label": "Making products to sell using imported or local ingredients",
    "publisher": "AICIS",
    "url": "https://www.industrialchemicals.gov.au/business/getting-started-registration-importing-and-manufacturing/what-registration-and-who-must-register/making-products-sell-using-imported-or-local-ingredients",
    "retrievedOn": "2026-11-30",
    "scope": "Explains when sourcing locally or importing affects registration. It does not classify a particular formula.",
    "kind": "regulatory"
  },
  "EU_COSMETIC_REGULATION": {
    "id": "EU_COSMETIC_REGULATION",
    "label": "Regulation (EC) No 1223/2009 on cosmetic products",
    "publisher": "European Union",
    "url": "https://eur-lex.europa.eu/eli/reg/2009/1223/oj",
    "retrievedOn": "2026-11-30",
    "scope": "Provides the EU cosmetics rules including Article 19 on labelling. It does not establish market readiness for a particular item.",
    "kind": "regulatory"
  },
  "EU_COSMETIC_NOTIFICATION_PORTAL": {
    "id": "EU_COSMETIC_NOTIFICATION_PORTAL",
    "label": "Cosmetic product notification portal",
    "publisher": "European Commission",
    "url": "https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-product-notification-portal_en",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the EU notification portal and covered responsibilities. It does not verify whether a product is listed.",
    "kind": "regulatory"
  },
  "CITES_AGARWOOD_PC27": {
    "id": "CITES_AGARWOOD_PC27",
    "label": "CITES Plants Committee document on agarwood and Annotation #14",
    "publisher": "CITES",
    "url": "https://cites.org/sites/default/files/documents/E-PC27-25.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Discusses the listing and annotation covering agarwood-producing taxa. It does not classify or authorize a particular transaction.",
    "kind": "primary"
  },
  "UK_CITES_IMPORT_EXPORT": {
    "id": "UK_CITES_IMPORT_EXPORT",
    "label": "Check if you need a CITES permit to import or export endangered species",
    "publisher": "UK Government",
    "url": "https://www.gov.uk/guidance/cites-imports-and-exports",
    "retrievedOn": "2026-11-30",
    "scope": "Provides an entry point for UK wildlife trade procedures. It does not classify or authorize a particular transaction.",
    "kind": "regulatory"
  },
  "EU_WILDLIFE_TRADE": {
    "id": "EU_WILDLIFE_TRADE",
    "label": "Wildlife trade",
    "publisher": "European Commission",
    "url": "https://environment.ec.europa.eu/topics/nature-and-biodiversity/wildlife-trade_en",
    "retrievedOn": "2026-11-30",
    "scope": "Explains the EU wildlife trade framework and relevant authority roles. It does not classify or authorize a particular transaction.",
    "kind": "regulatory"
  },
  "AU_DCCEEW_TRAVELLERS": {
    "id": "AU_DCCEEW_TRAVELLERS",
    "label": "Travellers and online shoppers",
    "publisher": "Australian DCCEEW",
    "url": "https://www.dcceew.gov.au/environment/wildlife-trade/non-commerical/travellers-shoppers",
    "retrievedOn": "2026-11-30",
    "scope": "Describes Australia’s non-commercial wildlife trade guidance. It does not classify or authorize a particular transaction.",
    "kind": "regulatory"
  },
  "IATA_PASSENGER_GUIDANCE": {
    "id": "IATA_PASSENGER_GUIDANCE",
    "label": "Dangerous Goods Guidance for Passengers",
    "publisher": "International Air Transport Association",
    "url": "https://www.iata.org/en/programs/cargo/dangerous-goods/dgr-guidance-passengers/",
    "retrievedOn": "2026-11-30",
    "scope": "Provides passenger guidance for dangerous goods enquiries. It does not classify or authorize a particular transaction.",
    "kind": "primary"
  },
  "US_APHIS_CITES": {
    "id": "US_APHIS_CITES",
    "label": "CITES resources and guidance for plant imports",
    "publisher": "USDA APHIS",
    "url": "https://www.aphis.usda.gov/plant-imports/cites",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies US plant import and CITES resources. It does not classify or authorize a particular transaction.",
    "kind": "regulatory"
  },
  "UAE_CITES_IMPORT_SERVICE": {
    "id": "UAE_CITES_IMPORT_SERVICE",
    "label": "Import of a species listed in CITES Appendices",
    "publisher": "UAE Ministry of Climate Change and Environment",
    "url": "https://www.moccae.gov.ae/assets/download/5dacb458/import-of-a-species-listed-in-cites-appendices-mobile.aspx",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the UAE listed-species import service. It does not classify or authorize a particular transaction.",
    "kind": "regulatory"
  },
  "AGARWOOD_HISTORICAL_TRADE": {
    "id": "AGARWOOD_HISTORICAL_TRADE",
    "label": "History of Use and Trade of Agarwood",
    "publisher": "Economic Botany",
    "url": "https://doi.org/10.1007/s12231-018-9408-4",
    "retrievedOn": "2026-11-30",
    "scope": "Provides historical context for the use and trade of agarwood. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "tertiary"
  },
  "JAPAN_SHOSOIN_EXHIBITION": {
    "id": "JAPAN_SHOSOIN_EXHIBITION",
    "label": "Shōsōin treasures exhibition",
    "publisher": "Tokyo National Museum",
    "url": "https://www.tnm.jp/modules/r_free_page/index.php?id=1968&lang=en",
    "retrievedOn": "2026-11-30",
    "scope": "Documents a museum exhibition and its historical context. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "JAPAN_AGARWOOD_OBJECT": {
    "id": "JAPAN_AGARWOOD_OBJECT",
    "label": "Agarwood incense",
    "publisher": "National Institutes for Cultural Heritage, Japan",
    "url": "https://emuseum.nich.go.jp/detail?content_base_id=100691&content_part_id=0&content_pict_id=0&langId=en",
    "retrievedOn": "2026-11-30",
    "scope": "Describes a particular collection object. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "JAPAN_INCENSE_HISTORY": {
    "id": "JAPAN_INCENSE_HISTORY",
    "label": "Study of Japanese fragrant-wood appreciation",
    "publisher": "J-STAGE",
    "url": "https://www.jstage.jst.go.jp/article/shageido/2022/9/2022_55/_pdf/-char/ja",
    "retrievedOn": "2026-11-30",
    "scope": "Examines the development of forms of fragrant-wood appreciation. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "tertiary"
  },
  "MET_SONG_INCENSE_BURNER": {
    "id": "MET_SONG_INCENSE_BURNER",
    "label": "Song dynasty incense burner, object 2018.859",
    "publisher": "The Metropolitan Museum of Art",
    "url": "https://www.metmuseum.org/art/collection/search/815861",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies a surviving incense burner and its period. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "NMH_CHINESE_INCENSE": {
    "id": "NMH_CHINESE_INCENSE",
    "label": "Traditional Chinese Incense Culture exhibition",
    "publisher": "National Museum of History",
    "url": "https://event.culture.tw/mocweb/reg/NMH/ExhibitionDetail.init.ctr?actId=00721&request_locale=en&useLanguage=en",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the subject of an exhibition on Chinese incense heritage. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "BDK_LOTUS_SUTRA": {
    "id": "BDK_LOTUS_SUTRA",
    "label": "The Lotus Sutra, English translation",
    "publisher": "Bukkyo Dendo Kyokai",
    "url": "https://www.bdk.or.jp/document/dgtl-dl/dBET_T0262_LotusSutra_2007.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Provides the translation used to discuss literary references to fragrant woods. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "DILA_INCENSE_GLOSSARY": {
    "id": "DILA_INCENSE_GLOSSARY",
    "label": "Glossaries for Buddhist Studies",
    "publisher": "Dharma Drum Institute of Liberal Arts",
    "url": "https://glossaries.dila.edu.tw/search?g=KDR&term=%E6%9C%A8%E8%9C%9C",
    "retrievedOn": "2026-11-30",
    "scope": "Provides a reference for the historical fragrance terminology. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "tertiary"
  },
  "TRIPURA_AGARWOOD_POLICY": {
    "id": "TRIPURA_AGARWOOD_POLICY",
    "label": "Tripura Agarwood Policy 2021",
    "publisher": "Government of Tripura",
    "url": "https://static.investindia.gov.in/s3fs-public/2022-12/Tripura%20Agarwood%20Policy%202021%20Final.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Documents a state policy from 2021. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "regulatory"
  },
  "SAHIH_MUSLIM_INCENSE": {
    "id": "SAHIH_MUSLIM_INCENSE",
    "label": "Sahih Muslim 2254, report of Nāfiʿ",
    "publisher": "Sunnah.com",
    "url": "https://sunnah.com/muslim/40/23",
    "retrievedOn": "2026-11-30",
    "scope": "Provides the cited report about Ibn ʿUmar and incense. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "SAUDI_MAAMOOL_PROSPECTUS": {
    "id": "SAUDI_MAAMOOL_PROSPECTUS",
    "label": "Issuer prospectus describing Maamool",
    "publisher": "Saudi Exchange",
    "url": "https://www.saudiexchange.sa/Resources/IPO/PDF/IPO_ENG_2024-08-21_16-03-43_1.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Supplies an example of commercial terminology used by an issuer. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "AGARWOOD_BOTANICAL_REVIEW": {
    "id": "AGARWOOD_BOTANICAL_REVIEW",
    "label": "Agarwood: a review",
    "publisher": "Blumea, Naturalis Biodiversity Center",
    "url": "https://repository.naturalis.nl/document/571032",
    "retrievedOn": "2026-11-30",
    "scope": "Provides background on agarwood-producing plants and their uses. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "tertiary"
  },
  "NPS_MUSEUM_RECORDS": {
    "id": "NPS_MUSEUM_RECORDS",
    "label": "Museum Handbook, Part II: Museum Records",
    "publisher": "US National Park Service",
    "url": "https://www.nps.gov/subjects/museums/mh2.htm",
    "retrievedOn": "2026-11-30",
    "scope": "Provides collection recordkeeping methods. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "CCI_WOODEN_OBJECTS": {
    "id": "CCI_WOODEN_OBJECTS",
    "label": "Furniture, wooden objects and basketry",
    "publisher": "Canadian Conservation Institute",
    "url": "https://www.canada.ca/en/conservation-institute/services/care-objects/furniture-wooden-objects-basketry.html",
    "retrievedOn": "2026-11-30",
    "scope": "Provides preservation and handling context for wooden objects. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "NASEM_INDOOR_PARTICLES": {
    "id": "NASEM_INDOOR_PARTICLES",
    "label": "Indoor exposure to fine particulate matter, chapter 5",
    "publisher": "National Academies of Sciences, Engineering, and Medicine",
    "url": "https://www.nationalacademies.org/read/27341/chapter/5",
    "retrievedOn": "2026-11-30",
    "scope": "Discusses indoor particulate sources including incense combustion. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "JICC_INCENSE_WORKSHOP": {
    "id": "JICC_INCENSE_WORKSHOP",
    "label": "Japanese incense workshop",
    "publisher": "Japan Information & Culture Center, Embassy of Japan",
    "url": "https://www.us.emb-japan.go.jp/jicc/events/2024/event-workshop-incense.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Documents a specific indirect-heating demonstration. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "primary"
  },
  "UAE_UNIT_CONVERSION": {
    "id": "UAE_UNIT_CONVERSION",
    "label": "Cabinet Resolution No. 85 of 2023",
    "publisher": "UAE Legislation",
    "url": "https://www.uaelegislation.gov.ae/en/legislations/2163/download",
    "retrievedOn": "2026-11-30",
    "scope": "Provides a UAE unit conversion reference, including a solid tola. It does not establish the contents, condition or suitability of a particular catalog product.",
    "kind": "regulatory"
  },
  "AGARWOOD_METHOD_COMPARISON": {
    "id": "AGARWOOD_METHOD_COMPARISON",
    "label": "Agarwood oil extraction method comparison",
    "publisher": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/31872737/",
    "retrievedOn": "2026-11-30",
    "scope": "Compares supercritical extraction and steam distillation in the studied material. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "primary"
  },
  "KEZIXIANG_AROMA_COMPARISON": {
    "id": "KEZIXIANG_AROMA_COMPARISON",
    "label": "Kezixiang agarwood aroma-active compound comparison",
    "publisher": "Flavour and Fragrance Journal",
    "url": "https://doi.org/10.1002/ffj.70016",
    "retrievedOn": "2026-11-30",
    "scope": "Compares measured compounds in the tested preparations. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "primary"
  },
  "AGARWOOD_INDUCTION_REVIEW": {
    "id": "AGARWOOD_INDUCTION_REVIEW",
    "label": "Agarwood Induction: Current Developments and Future Perspectives",
    "publisher": "Molecules",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6374618/",
    "retrievedOn": "2026-11-30",
    "scope": "Reviews research on agarwood formation and cultivation. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "tertiary"
  },
  "AGARWOOD_QUALITY_METHODS": {
    "id": "AGARWOOD_QUALITY_METHODS",
    "label": "Phytochemical Diversity and Evolving Strategies for the Quality Evaluation of Agarwood",
    "publisher": "Phytochemical Analysis",
    "url": "https://doi.org/10.1002/pca.70082",
    "retrievedOn": "2026-11-30",
    "scope": "Reviews methods used to evaluate agarwood. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "tertiary"
  },
  "IFRA_STANDARDS_APPLICATION": {
    "id": "IFRA_STANDARDS_APPLICATION",
    "label": "Using the Standards",
    "publisher": "International Fragrance Association",
    "url": "https://ifrafragrance.org/using-the-standards",
    "retrievedOn": "2026-11-30",
    "scope": "Explains the scope of application requirements and concentration limits. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "primary"
  },
  "OLFACTORY_RECOVERY_STUDY": {
    "id": "OLFACTORY_RECOVERY_STUDY",
    "label": "Subjective olfactory desensitization and recovery in humans",
    "publisher": "Chemical Senses",
    "url": "https://pubmed.ncbi.nlm.nih.gov/24293565/",
    "retrievedOn": "2026-11-30",
    "scope": "Reports measured perception and recovery in a defined experimental setup. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "primary"
  },
  "AROMA_SOUQ_FRAGRANCE_COLLECTION": {
    "id": "AROMA_SOUQ_FRAGRANCE_COLLECTION",
    "label": "Aroma Souq fragrance oils",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/fragrance-oils",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the marketplace catalog and its own public product descriptions. It does not independently verify formulas, inventory, country of manufacture or product equivalence.",
    "kind": "trade"
  },
  "AROMA_SOUQ_HOUSE_AL_MUTALIB_OILS": {
    "id": "AROMA_SOUQ_HOUSE_AL_MUTALIB_OILS",
    "label": "Al Mutalib Oils catalog",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/brands/al-mutalib-oils",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the marketplace catalog and its own public product descriptions. It does not independently verify formulas, inventory, country of manufacture or product equivalence.",
    "kind": "trade"
  },
  "AROMA_SOUQ_HOUSE_LUZERN_AROMATICS": {
    "id": "AROMA_SOUQ_HOUSE_LUZERN_AROMATICS",
    "label": "Luzern Aromatics catalog",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/brands/luzern-aromatics",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the marketplace catalog and its own public product descriptions. It does not independently verify formulas, inventory, country of manufacture or product equivalence.",
    "kind": "trade"
  },
  "AROMA_SOUQ_HOUSE_MAISON_GRASSE": {
    "id": "AROMA_SOUQ_HOUSE_MAISON_GRASSE",
    "label": "Maison Grasse catalog",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/brands/maison-grasse",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the marketplace catalog and its own public product descriptions. It does not independently verify formulas, inventory, country of manufacture or product equivalence.",
    "kind": "trade"
  },
  "AROMA_SOUQ_HOUSE_LUSITANIA_BOTANICALS": {
    "id": "AROMA_SOUQ_HOUSE_LUSITANIA_BOTANICALS",
    "label": "Lusitânia Botanicals catalog",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/brands/lusitania-botanicals",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the marketplace catalog and its own public product descriptions. It does not independently verify formulas, inventory, country of manufacture or product equivalence.",
    "kind": "trade"
  },
  "AROMA_SOUQ_HOUSE_KANNAUJ_HERITAGE": {
    "id": "AROMA_SOUQ_HOUSE_KANNAUJ_HERITAGE",
    "label": "Kannauj Heritage catalog",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/brands/kannauj-heritage",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the marketplace catalog and its own public product descriptions. It does not independently verify formulas, inventory, country of manufacture or product equivalence.",
    "kind": "trade"
  },
  "AROMA_SOUQ_HOUSE_VADA_OILS": {
    "id": "AROMA_SOUQ_HOUSE_VADA_OILS",
    "label": "Vada Oils catalog",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/brands/vada-oils",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the marketplace catalog and its own public product descriptions. It does not independently verify formulas, inventory, country of manufacture or product equivalence.",
    "kind": "trade"
  },
  "AROMA_SOUQ_HOUSE_RAESA_OILS": {
    "id": "AROMA_SOUQ_HOUSE_RAESA_OILS",
    "label": "Raesa Oils catalog",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/brands/raesa-oils",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the marketplace catalog and its own public product descriptions. It does not independently verify formulas, inventory, country of manufacture or product equivalence.",
    "kind": "trade"
  },
  "NIST_SI_GUIDE": {
    "id": "NIST_SI_GUIDE",
    "label": "Guide for the Use of the International System of Units",
    "publisher": "National Institute of Standards and Technology",
    "url": "https://www.nist.gov/pml/special-publication-811",
    "retrievedOn": "2026-11-30",
    "scope": "Explains SI units and conventions. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "primary"
  },
  "ISO_SENSORY_TEST_ROOM": {
    "id": "ISO_SENSORY_TEST_ROOM",
    "label": "Sensory analysis: general guidance for the design of test rooms",
    "publisher": "ISO",
    "url": "https://www.iso.org/standard/36385.html",
    "retrievedOn": "2026-11-30",
    "scope": "Provides professional test-room context for sensory comparison. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "primary"
  },
  "US_COSMETIC_INGREDIENTS_RULE": {
    "id": "US_COSMETIC_INGREDIENTS_RULE",
    "label": "21 CFR § 701.3, designation of ingredients",
    "publisher": "US Government Publishing Office",
    "url": "https://www.govinfo.gov/content/pkg/CFR-2025-title21-vol7/xhtml/CFR-2025-title21-vol7-sec701-3.html",
    "retrievedOn": "2026-11-30",
    "scope": "Provides the US regulation on ingredient declaration. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "regulatory"
  },
  "KANNAUJ_GI_REGISTER": {
    "id": "KANNAUJ_GI_REGISTER",
    "label": "Kannauj Perfume, geographical indication application 157",
    "publisher": "Intellectual Property India",
    "url": "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/157",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies the Kannauj Perfume geographical indication entry. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "regulatory"
  },
  "HYDROLATE_REVIEW": {
    "id": "HYDROLATE_REVIEW",
    "label": "Hydrolates as sustainable phytochemical resources",
    "publisher": "MDPI",
    "url": "https://www.mdpi.com/2673-3501/7/3/28",
    "retrievedOn": "2026-11-30",
    "scope": "Reviews aqueous distillation coproducts and their composition. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "tertiary"
  },
  "HYDROLATE_STORAGE_STUDY": {
    "id": "HYDROLATE_STORAGE_STUDY",
    "label": "Stability and composition of selected hydrolates",
    "publisher": "Revista Fitos",
    "url": "https://revistafitos.far.fiocruz.br/index.php/revista-fitos/en/article/view/1974",
    "retrievedOn": "2026-11-30",
    "scope": "Reports observations for specific tested hydrolates and conditions. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "primary"
  },
  "KEW_SANTALUM_ALBUM": {
    "id": "KEW_SANTALUM_ALBUM",
    "label": "Santalum album",
    "publisher": "Royal Botanic Gardens, Kew",
    "url": "https://powo.science.kew.org/taxon/780592-1",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies the botanical name and classification. It does not verify the contents, provenance or performance of any catalog product.",
    "kind": "tertiary"
  },
  "ICC_TRADE_TERMS": {
    "id": "ICC_TRADE_TERMS",
    "label": "Incoterms rules",
    "publisher": "International Chamber of Commerce",
    "url": "https://iccwbo.org/business-solutions/incoterms-rules/",
    "retrievedOn": "2026-11-30",
    "scope": "Explains standardized delivery terms. It does not verify the terms, contents or evidence of a particular offer.",
    "kind": "primary"
  },
  "FDA_COSMETIC_GMP_GUIDE": {
    "id": "FDA_COSMETIC_GMP_GUIDE",
    "label": "Cosmetic GMP guidelines and inspection checklist",
    "publisher": "US Food and Drug Administration",
    "url": "https://www.fda.gov/cosmetics/cosmetics-guidance-documents/good-manufacturing-practice-gmp-guidelinesinspection-checklist-cosmetics",
    "retrievedOn": "2026-11-30",
    "scope": "Provides context on manufacturing records and controls. It does not verify the terms, contents or evidence of a particular offer.",
    "kind": "regulatory"
  },
  "VIETNAM_DISTILLATION_STUDY": {
    "id": "VIETNAM_DISTILLATION_STUDY",
    "label": "Isolation and compound identification of agarwood oils from Aquilaria crassna",
    "publisher": "Processes",
    "url": "https://www.mdpi.com/2227-9717/7/7/432",
    "retrievedOn": "2026-11-30",
    "scope": "Documents analyzed samples from three Vietnamese locations. It does not verify the terms, contents or evidence of a particular offer.",
    "kind": "primary"
  },
  "CITES_DATABASE_ENTRY": {
    "id": "CITES_DATABASE_ENTRY",
    "label": "CITES Trade Database and download guidance",
    "publisher": "CITES and UNEP-WCMC",
    "url": "https://trade.cites.org/en/cites_trade/download",
    "retrievedOn": "2026-11-30",
    "scope": "Provides reported trade data and background on interpreting it. It does not verify the terms, contents or evidence of a particular offer.",
    "kind": "primary"
  },
  "DALTON_ADAPTATION": {
    "id": "DALTON_ADAPTATION",
    "label": "Psychophysical and behavioral characteristics of olfactory adaptation",
    "publisher": "Pamela Dalton",
    "url": "https://pubmed.ncbi.nlm.nih.gov/10944515/",
    "retrievedOn": "2026-11-30",
    "scope": "Reviews how perception can change during odor exposure. It does not verify the terms, contents or evidence of a particular offer.",
    "kind": "tertiary"
  },
  "DUBAI_OUD_BAKHOOR": {
    "id": "DUBAI_OUD_BAKHOOR",
    "label": "Scents of tradition: oud and bakhoor",
    "publisher": "Dubai Department of Economy and Tourism",
    "url": "https://www.visitdubai.com/articles/oud-and-bakhoor",
    "retrievedOn": "2026-11-30",
    "scope": "Describes Dubai fragrance practices and products. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "RIYADH_SOUQ_AL_ZAL": {
    "id": "RIYADH_SOUQ_AL_ZAL",
    "label": "Souq Al Zal",
    "publisher": "Riyadh tourism authority",
    "url": "https://www.riyadh.travel/attractions/souq-al-zal",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the market as a visitor destination. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "QATAR_SOUQ_WAQIF": {
    "id": "QATAR_SOUQ_WAQIF",
    "label": "Things to do in Souq Waqif",
    "publisher": "Visit Qatar",
    "url": "https://visitqatar.com/intl-en/things-to-do/shopping/souqs/souq-waqif",
    "retrievedOn": "2026-11-30",
    "scope": "Describes shopping and fragrance at Souq Waqif. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "MUSCAT_TRADITIONAL_MARKETS": {
    "id": "MUSCAT_TRADITIONAL_MARKETS",
    "label": "Traditional markets in Muscat Governorate",
    "publisher": "Muscat Governorate",
    "url": "https://gom.gov.om/en/PressReleaseDetails.aspx?id=1329",
    "retrievedOn": "2026-11-30",
    "scope": "Describes traditional markets in Muscat Governorate. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "BAHRAIN_MANAMA_SUQ": {
    "id": "BAHRAIN_MANAMA_SUQ",
    "label": "Bab Al Bahrain",
    "publisher": "Bahrain Authority for Culture and Antiquities",
    "url": "https://culture.gov.bh/en/visitingbahrain/CulturalTourism/10top_must_dos/Name%2C10129%2Cen.html",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies Bab Al Bahrain as an entrance to Manama Suq. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "KUWAIT_MUBARAKIYA": {
    "id": "KUWAIT_MUBARAKIYA",
    "label": "Government coverage of Al Mubarakiya Market",
    "publisher": "Kuwait Government Online",
    "url": "https://e.gov.kw/sites/kgoenglish/Pages/ApplicationPages/NewsDetail.aspx?nid=7027802",
    "retrievedOn": "2026-11-30",
    "scope": "Documents Al Mubarakiya in official reporting. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "ABU_DHABI_MADINAT_ZAYED": {
    "id": "ABU_DHABI_MADINAT_ZAYED",
    "label": "Madinat Zayed Shopping Centre",
    "publisher": "Experience Abu Dhabi",
    "url": "https://visitabudhabi.ae/things-to-do/shopping/madinat-zayed-shopping-centre",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies the shopping centre and its local setting. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "UNESCO_HISTORIC_JEDDAH": {
    "id": "UNESCO_HISTORIC_JEDDAH",
    "label": "Historic Jeddah, the Gate to Makkah",
    "publisher": "UNESCO World Heritage Centre",
    "url": "https://whc.unesco.org/en/list/1361",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the historic city and its trading context. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "OMAN_HAFFA_VISIT": {
    "id": "OMAN_HAFFA_VISIT",
    "label": "Classical Oman: Muscat and Dhofar",
    "publisher": "Experience Oman",
    "url": "https://booking.experienceoman.om/en/closedtour/pro/43054230/pkg-33767374-1",
    "retrievedOn": "2026-11-30",
    "scope": "Includes Al Haffa in a visitor itinerary. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "UNESCO_TAIF_ROSES": {
    "id": "UNESCO_TAIF_ROSES",
    "label": "Cultural practices related to Taif roses",
    "publisher": "UNESCO Intangible Cultural Heritage",
    "url": "https://ich.unesco.org/en/RL/cultural-practices-related-to-taif-roses-02089",
    "retrievedOn": "2026-11-30",
    "scope": "Describes regional rose cultivation, harvesting and distilling traditions. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "UNESCO_FRANKINCENSE": {
    "id": "UNESCO_FRANKINCENSE",
    "label": "Land of Frankincense",
    "publisher": "UNESCO World Heritage Centre",
    "url": "https://whc.unesco.org/en/list/1010/",
    "retrievedOn": "2026-11-30",
    "scope": "Documents Dhofar heritage sites associated with frankincense. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "UNESCO_MAJLIS": {
    "id": "UNESCO_MAJLIS",
    "label": "Majlis, a cultural and social space",
    "publisher": "UNESCO Intangible Cultural Heritage",
    "url": "https://ich.unesco.org/en/RL/majlis-a-cultural-and-social-space-01076",
    "retrievedOn": "2026-11-30",
    "scope": "Describes hospitality context across participating countries. It does not verify the stock, ingredients or prices of individual shops.",
    "kind": "primary"
  },
  "PHILIPPINES_THREATENED_PLANTS": {
    "id": "PHILIPPINES_THREATENED_PLANTS",
    "label": "Updated National List of Threatened Philippine Plants and Their Categories",
    "publisher": "Philippine Department of Environment and Natural Resources",
    "url": "https://apidb.denr.gov.ph/infores/uploads/DAO-2026-20.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Provides national conservation classifications. It does not certify origin or permissions for a specific item.",
    "kind": "regulatory"
  },
  "KEW_AQUILARIA_CUMINGIANA": {
    "id": "KEW_AQUILARIA_CUMINGIANA",
    "label": "Aquilaria cumingiana",
    "publisher": "Royal Botanic Gardens, Kew",
    "url": "https://powo.science.kew.org/taxon/77098264-1",
    "retrievedOn": "2026-11-30",
    "scope": "Documents accepted nomenclature and species range. It does not identify a commercial specimen.",
    "kind": "tertiary"
  },
  "MALAYSIA_FORESTRY_KARAS": {
    "id": "MALAYSIA_FORESTRY_KARAS",
    "label": "Karas (Aquilaria)",
    "publisher": "Forestry Department of Peninsular Malaysia",
    "url": "https://www.forestry.gov.my/en/announcement-news/101-biodiversiti/1227-karas-aquilaria",
    "retrievedOn": "2026-11-30",
    "scope": "Describes karas terminology and species identified in Peninsular Malaysia. It does not substantiate trade labels or claims for Borneo.",
    "kind": "primary"
  },
  "CITES_LAO_AGARWOOD_CENSUS": {
    "id": "CITES_LAO_AGARWOOD_CENSUS",
    "label": "CoP19 information document on agarwood",
    "publisher": "CITES Conference of the Parties information document",
    "url": "https://cites.org/sites/default/files/documents/E-CoP19-Inf-12.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Discusses work toward an Aquilaria plantation census in Laos. It does not establish that any given parcel came from a named plantation.",
    "kind": "primary"
  },
  "THAI_TRAT_DOMESTICATION": {
    "id": "THAI_TRAT_DOMESTICATION",
    "label": "Domestication of Agarwood in Trat Province",
    "publisher": "Royal Forest Department, Thailand",
    "url": "https://forprod.forest.go.th/forprod/frs-research/research_file_folder/Full_PDF_t1452657283.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Documents a Trat cultivation study. It does not tell where the wood used for a particular bottle grew.",
    "kind": "primary"
  },
  "CITES_AGARWOOD_REFERENCE_SAMPLES": {
    "id": "CITES_AGARWOOD_REFERENCE_SAMPLES",
    "label": "Agarwood reference samples and cultivated material",
    "publisher": "CITES Plants Committee information document",
    "url": "https://cites.org/sites/default/files/eng/com/pc/21/E-PC21%20Inf.%205.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Provides research context for reference and cultivated material. It does not authenticate any retail Kinam designation.",
    "kind": "primary"
  },
  "KEW_GYRINOPS_DECIPIENS": {
    "id": "KEW_GYRINOPS_DECIPIENS",
    "label": "Gyrinops decipiens",
    "publisher": "Royal Botanic Gardens, Kew",
    "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:831993-1/general-information",
    "retrievedOn": "2026-11-30",
    "scope": "Identifies Sulawesi as the native range of this species. It does not establish a Malino provenance for any lot.",
    "kind": "tertiary"
  },
  "CITES_AGARWOOD_TAXA": {
    "id": "CITES_AGARWOOD_TAXA",
    "label": "Agarwood-producing taxa",
    "publisher": "CITES Plants Committee document",
    "url": "https://cites.org/sites/default/files/common/com/pc/17/X-PC17-Inf-04.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Provides background on agarwood-producing taxa. It does not identify a merchant’s parcel.",
    "kind": "primary"
  },
  "PAPUA_WALLACEA_AGARWOOD": {
    "id": "PAPUA_WALLACEA_AGARWOOD",
    "label": "Agarwood in the forest community and its potential depletion in West Papua",
    "publisher": "Jurnal Penelitian Kehutanan Wallacea",
    "url": "https://journal.unhas.ac.id/index.php/wallacea/article/view/26185",
    "retrievedOn": "2026-11-30",
    "scope": "Reports field research in its West Papua study area. It does not establish the origin of goods sold with a Jayapura label.",
    "kind": "primary"
  },
  "NAGALAND_AGARWOOD_GAZETTE": {
    "id": "NAGALAND_AGARWOOD_GAZETTE",
    "label": "Nagaland Agarwood (Conservation and Promotion) Policy notification",
    "publisher": "Government of Nagaland",
    "url": "https://govtpress.nagaland.gov.in/wp-content/uploads/2026/11/13-November_compressed-1.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Records the state notification dated October 30, 2026. It does not verify origin or permissions for a specific lot.",
    "kind": "regulatory"
  },
  "HOJAI_WORKER_STUDY": {
    "id": "HOJAI_WORKER_STUDY",
    "label": "Assessing the socio-economic conditions of agarwood industry workers",
    "publisher": "Journal of Southwest Jiaotong University",
    "url": "https://jsju.net/index.php/journal/article/view/26",
    "retrievedOn": "2026-11-30",
    "scope": "Describes a study of agarwood industry workers in Hojai district. It does not verify the feedstock used in an individual distillation.",
    "kind": "primary"
  },
  "INDIA_LOK_SABHA_AGARWOOD": {
    "id": "INDIA_LOK_SABHA_AGARWOOD",
    "label": "Plantation of Agarwood, question 2259",
    "publisher": "Lok Sabha, Government of India",
    "url": "https://sansad.in/getFile/loksabhaquestions/annex/1711/AU2259.pdf?source=pqals",
    "retrievedOn": "2026-11-30",
    "scope": "Describes the policy context as reported to parliament in March 2023. It does not establish current requirements for a transaction.",
    "kind": "primary"
  },
  "W3C_DATA_BEST_PRACTICES": {
    "id": "W3C_DATA_BEST_PRACTICES",
    "label": "Data on the Web Best Practices",
    "publisher": "World Wide Web Consortium",
    "url": "https://www.w3.org/TR/dwbp/",
    "retrievedOn": "2026-11-30",
    "scope": "Recommends documenting provenance and maintaining version information. It does not set agarwood grades or validate prices.",
    "kind": "primary"
  },
  "AGARWOOD_GRADING_REVIEW": {
    "id": "AGARWOOD_GRADING_REVIEW",
    "label": "A Review of Quality Assessment and Grading for Agarwood",
    "publisher": "Chinese Herbal Medicines",
    "url": "https://www.sciencedirect.com/science/article/pii/S1674638417600728",
    "retrievedOn": "2026-11-30",
    "scope": "Surveys approaches to quality assessment and grading. It does not make individual vendor grades equivalent.",
    "kind": "tertiary"
  },
  "USDA_WOOD_MOISTURE": {
    "id": "USDA_WOOD_MOISTURE",
    "label": "Moisture relations and physical properties of wood",
    "publisher": "USDA Forest Service, Forest Products Laboratory",
    "url": "https://research.fs.usda.gov/treesearch/62243",
    "retrievedOn": "2026-11-30",
    "scope": "Describes how wood density and specific gravity measurements relate to moisture basis. It does not authenticate agarwood.",
    "kind": "primary"
  },
  "JABAL_SIOUFI": {
    "id": "JABAL_SIOUFI",
    "label": "Indian Sioufi Agarwood",
    "publisher": "Jabal Al Oud",
    "url": "https://jabalaloud.com/product/indian-sioufi-agarwood-%D9%87%D9%86%D8%AF%D9%8A-%D8%B3%D9%8A%D9%88%D9%81%D9%8A/",
    "retrievedOn": "2026-11-30",
    "scope": "Illustrates the commercial sword-cut terminology. It does not independently substantiate the seller’s origin, age or resin claims.",
    "kind": "trade"
  },
  "AROMOLOGY_DIGGA": {
    "id": "AROMOLOGY_DIGGA",
    "label": "Hindi Digga Oud Chips – Double Super",
    "publisher": "Aromology",
    "url": "https://aromology.com/products/hindi-digga-incense-chips-daily-use",
    "retrievedOn": "2026-11-30",
    "scope": "Shows Digga and Double Super in a single product title. It does not establish a common system for either term.",
    "kind": "trade"
  },
  "AL_MUTALIB_NAGALAND": {
    "id": "AL_MUTALIB_NAGALAND",
    "label": "Nagaland Agarwood",
    "publisher": "Al Mutalib",
    "url": "https://almutalib.com/product-category/agarwood/hindi-agarwood/nagaland-agarwood/",
    "retrievedOn": "2026-11-30",
    "scope": "Documents Girmet in a seller catalog. It does not establish the botanical or geographic identity of a specimen.",
    "kind": "trade"
  },
  "AL_MUTALIB_BABY_SALLA": {
    "id": "AL_MUTALIB_BABY_SALLA",
    "label": "Baby Salla Oud",
    "publisher": "Al Mutalib",
    "url": "https://almutalib.com/product-category/agarwood/baby-salla-oud/",
    "retrievedOn": "2026-11-30",
    "scope": "Documents commercial use of the Baby Salla label. It does not define a standard size range for other vendors.",
    "kind": "trade"
  },
  "NET_ASSAM_CHIPS": {
    "id": "NET_ASSAM_CHIPS",
    "label": "Agarwood chips from Assam",
    "publisher": "Northeastern Energy Traders",
    "url": "https://www.northeasternenergytraders.com/agarwood-chips",
    "retrievedOn": "2026-11-30",
    "scope": "Illustrates a merchant’s vocabulary for Assam agarwood chips. It does not establish an industry standard.",
    "kind": "trade"
  },
  "BSI_AGARWOOD_NDF": {
    "id": "BSI_AGARWOOD_NDF",
    "label": "Non-detriment findings for Aquilaria malaccensis in India",
    "publisher": "Botanical Survey of India",
    "url": "https://bsi.gov.in/uploads/documents/Non-Detriment%20Findings%20%28NDFs%29/NDF%20Study%20Report%20of%20Aquilaria%20malaccensis%20%28Agarwood%29%20in%20India.pdf",
    "retrievedOn": "2026-11-30",
    "scope": "Provides production and trade context for India. It does not define the contents of current merchant lots.",
    "kind": "primary"
  },
  "ESSENTIAL_OIL_STORAGE_STUDY": {
    "id": "ESSENTIAL_OIL_STORAGE_STUDY",
    "label": "Evaluation of selected quality parameters to monitor essential oil alteration during storage",
    "publisher": "Claudia Turek and Florian C. Stintzing",
    "url": "https://pubmed.ncbi.nlm.nih.gov/22416700/",
    "retrievedOn": "2026-11-30",
    "scope": "Reports an accelerated storage experiment on seven essential oils. It does not assign an expiry date to an oud oil or attar.",
    "kind": "primary"
  },
  "NIST_NET_CONTENTS": {
    "id": "NIST_NET_CONTENTS",
    "label": "Handbook 133, Checking the Net Contents of Packaged Goods",
    "publisher": "National Institute of Standards and Technology",
    "url": "https://www.nist.gov/pml/owm/nist-handbook-133-current-edition",
    "retrievedOn": "2026-11-30",
    "scope": "Describes US measurement procedures for declared net contents. It does not provide density or fill measurements for any particular oud oil.",
    "kind": "primary"
  },
  "FTC_ONLINE_SHOPPING": {
    "id": "FTC_ONLINE_SHOPPING",
    "label": "Online Shopping",
    "publisher": "US Federal Trade Commission",
    "url": "https://consumer.ftc.gov/articles/online-shopping",
    "retrievedOn": "2026-11-30",
    "scope": "Offers consumer advice on checking sellers, prices and delivery terms, and keeping records. It does not establish that a specific seller will honor an offer.",
    "kind": "regulatory"
  },
  "FDA_FRAGRANCE_COSMETICS": {
    "id": "FDA_FRAGRANCE_COSMETICS",
    "label": "Fragrances in Cosmetics",
    "publisher": "US Food and Drug Administration",
    "url": "https://www.fda.gov/cosmetics/cosmetic-ingredients/fragrances-cosmetics",
    "retrievedOn": "2026-11-30",
    "scope": "Explains US cosmetic fragrance labelling and the relevance of intended use. It does not establish the contents or suitability of a specific product.",
    "kind": "regulatory"
  },
  "AROMA_SOUQ_OUD_COLLECTION": {
    "id": "AROMA_SOUQ_OUD_COLLECTION",
    "label": "Aroma Souq oud and agarwood collection",
    "publisher": "Aroma Souq",
    "url": "https://aromasouq.shop/oud-agarwood",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the public house roster, product formats and seller-described regions. It is a commercial source and supplies no independent evidence for individual lots.",
    "kind": "trade"
  },
  "AL_MUTALIB_HOUSE_BRANDS": {
    "id": "AL_MUTALIB_HOUSE_BRANDS",
    "label": "Our Brands",
    "publisher": "Al Mutalib",
    "url": "https://almutalib.com/about/our-brands/",
    "retrievedOn": "2026-11-30",
    "scope": "Documents the company’s account of its relationship with Aroma Souq and the catalog focus of its named oud houses. It does not verify lot claims.",
    "kind": "trade"
  },
  "KEW_AQUILARIA_MALACCENSIS": {
    "id": "KEW_AQUILARIA_MALACCENSIS",
    "label": "Aquilaria malaccensis Lam.",
    "publisher": "Royal Botanic Gardens, Kew",
    "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:830835-1",
    "retrievedOn": "2026-11-30",
    "scope": "Supports accepted nomenclature, listed synonyms and native distribution. It does not identify commercial stock.",
    "kind": "tertiary"
  },
  "KEW_GYRINOPS_WALLA": {
    "id": "KEW_GYRINOPS_WALLA",
    "label": "Gyrinops walla Gaertn.",
    "publisher": "Royal Botanic Gardens, Kew",
    "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:832000-1",
    "retrievedOn": "2026-11-30",
    "scope": "Lists southwest India and Sri Lanka in the native range. It does not identify any catalog lot.",
    "kind": "tertiary"
  },
  "KEW_AQUILARIA_GENUS": {
    "id": "KEW_AQUILARIA_GENUS",
    "label": "Aquilaria Lam.",
    "publisher": "Royal Botanic Gardens, Kew",
    "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:331359-2/general-information",
    "retrievedOn": "2026-11-30",
    "scope": "Supplies genus-level background and recognizes Aquilaria filaria in New Guinea. It does not establish harvest geography for an offered product.",
    "kind": "tertiary"
  },
  ESSENTIAL_OIL_STABILITY_REVIEW: {
    id: 'ESSENTIAL_OIL_STABILITY_REVIEW',
    label: 'Stability of Essential Oils: A Review',
    publisher: 'Comprehensive Reviews in Food Science and Food Safety',
    url: 'https://doi.org/10.1111/1541-4337.12006',
    retrievedOn: '2026-11-29',
    scope: 'Turek and Stintzing review the effects of factors such as light, oxygen and temperature. This review does not assign a shelf life to a specific oud product.',
    kind: 'tertiary',
  },
  NIST_GC_MS_REFERENCE_DATA: {
    id: 'NIST_GC_MS_REFERENCE_DATA',
    label: 'Mass Spectral Library and GC Retention Index Database',
    publisher: 'National Institute of Standards and Technology',
    url: 'https://www.nist.gov/programs-projects/electron-ionization-library-component-nistepanih-mass-spectral-library-and-nist-gc',
    retrievedOn: '2026-11-29',
    scope: 'Describes reference spectra and retention index data used in chemical identification. It does not certify the composition of a particular oil.',
    kind: 'primary',
  },

  AGARWOOD_ODORANTS_BALDOVINI: {
    id: 'AGARWOOD_ODORANTS_BALDOVINI',
    label: 'The Chemistry of Agarwood Odorants',
    publisher: 'Progress in the Chemistry of Organic Natural Products',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35416517/',
    retrievedOn: '2026-11-29',
    scope: 'Nicolas Baldovini’s 2022 review discusses the odorants of agarwood oil and the smoke from heated wood. It cannot establish the provenance of a commercial sample.',
    kind: 'tertiary',
  },
  AGARWOOD_DENSITY_METABOLOMICS_2026: {
    id: 'AGARWOOD_DENSITY_METABOLOMICS_2026',
    label: 'Unraveling the science of “sinking and dark-colored” superior agarwood',
    publisher: 'RSC Advances',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13001647/',
    retrievedOn: '2026-11-29',
    scope: 'Yuan and colleagues compared density, colour and chemical profiles in their study samples. The study does not authenticate commercial lots.',
    kind: 'primary',
  },

  IFRA_CERT: {
    id: 'IFRA_CERT',
    label: 'Certification of IFRA Standards',
    labelAr: 'شهادة المطابقة لمعايير IFRA',
    url: 'https://ifrafragrance.org/initiatives-positions/safe-use-fragrance-science/ifra-standards/certification-of-ifra-standards',
    publisher: 'International Fragrance Association',
    publisherAr: 'الجمعية الدولية للعطور',
    retrievedOn: '2026-10-20',
    scope:
      'Establishes that IFRA does not itself issue certificates of conformity with the IFRA Standards, does not create the certificates, and does not authorise any organisation to certify on its behalf. Independent third-party companies may provide certification. It does not establish that any particular product or supplier is compliant.',
    scopeAr:
      'يثبت أن IFRA لا تصدر هي بنفسها شهادات مطابقة لمعايير IFRA، ولا تنشئ الشهادات، ولا تفوّض أي جهة بالتصديق نيابةً عنها. ويمكن لشركات مستقلة أن تقدم الشهادة. ولا يثبت أن منتجاً أو مورداً بعينه مطابق.',
    kind: 'regulatory',
  },

  GOOGLE_SPAM: {
    id: 'GOOGLE_SPAM',
    label: 'Google Search Central — Spam policies',
    labelAr: 'سياسات جوجل للمحتوى المزعج',
    url: 'https://developers.google.com/search/docs/essentials/spam-policies',
    publisher: 'Google',
    publisherAr: 'جوجل',
    retrievedOn: '2026-10-20',
    scope:
      'Describes what Google means by scaled content abuse and other spam policies, including producing many pages intended to manipulate rankings rather than to help readers. It does not establish any status for this particular site.',
    scopeAr:
      'يوضّح ما يقصده جوجل بإساءة استخدام المحتوى المكبّر وباقي سياسات المزعج، بما فيها إنتاج صفحات كثيرة بقصد التأثير على الترتيب لا لمساعدة القارئ. ولا يثبت أي حالة لهذا الموقع تحديداً.',
    kind: 'internal',
  },

  GOOGLE_LINKS: {
    id: 'GOOGLE_LINKS',
    label: 'Google Search Central — Links and crawlable anchors',
    labelAr: 'روابط جوجل والنصوص المرجعية القابلة للزحف',
    url: 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable',
    publisher: 'Google',
    publisherAr: 'جوجل',
    retrievedOn: '2026-10-20',
    scope:
      'Sets out that link text should describe the destination so that readers and crawlers can understand it. It does not establish the content quality of any page.',
    scopeAr:
      'يوضّح أن نص الرابط ينبغي أن يصف الوجهة ليصل إليه القارئ والزاحف. ولا يثبت جودة محتوى أي صفحة.',
    kind: 'internal',
  },

  GOOGLE_TITLE: {
    id: 'GOOGLE_TITLE',
    label: 'Google Search Central — Title links and your site',
    labelAr: 'روابط العناوين وموقعك لدى جوجل',
    url: 'https://developers.google.com/search/docs/appearance/title-link',
    publisher: 'Google',
    publisherAr: 'جوجل',
    retrievedOn: '2026-10-20',
    scope:
      'Explains how the title link is assembled from the page title, the site name and any breadcrumb, and that titles should be distinctive and descriptive. It does not guarantee a ranking outcome.',
    scopeAr:
      'يشرح كيف يُركَّب رابط العنوان من عنوان الصفحة واسم الموقع ومسار التنقّل، وأن العناوين يجب أن تكون مميّزة ووصفية. ولا يضمن نتيجة في الترتيب.',
    kind: 'internal',
  },

  AGARWOOD_CITES_2022: {
    id: 'AGARWOOD_CITES_2022',
    label: 'Biodiversity and application prospects of fungal endophytes in the agarwood-producing genera Aquilaria and Gyrinops (Thymelaeaceae): a review',
    labelAr: 'تنوّع الأحياء وفضائل الفطريات الداخلية في جنسَي العود Aquilaria وGyrinops: مراجعة',
    url: 'https://arabjchem.org/biodiversity-and-application-prospects-of-fungal-endophytes-in-the-agarwood-producing-genera-aquilaria-and-gyrinops-thymelaeaceae-a-review/',
    publisher: 'Arabian Journal of Chemistry (Elsevier)',
    publisherAr: 'المجلة العربية للكيمياء',
    retrievedOn: '2026-10-20',
    scope:
      'States that all members of the agarwood-producing genera Aquilaria and Gyrinops are placed in CITES Appendix II. Records 92 compounds identified in agarwood, of which terpenoids are 40.22%, and names eighteen fungal genera reported to promote agarwood formation. It does not establish the quality, yield or age of any material, and it is a review rather than a regulatory instrument.',
    scopeAr:
      'يفيد أن جميع أعضاء جنسَي العود Aquilaria وGyrinops مشمولون في ملحق سايتس الثاني. ويسجّل 92 مركباً عُرفت في العود، منها التيربينات 40.22%، ويسمّي ثمانية عشر جنساً فطرياً قيل إنه يعزّز تكوّن العود. ولا يثبت جودة أي مادة ولا مردودها ولا عمرها، وهو مراجعة لا أداة تنظيمية.',
    kind: 'primary',
  },

  CPSC_CHARCOAL: {
    kind: 'primary',
    id: 'CPSC_CHARCOAL', label: 'Charcoal and carbon monoxide', labelAr: 'الفحم وأول أكسيد الكربون',
    url: 'https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center/Charcoal',
    publisher: 'U.S. Consumer Product Safety Commission', publisherAr: 'لجنة سلامة المنتجات الاستهلاكية الأمريكية',
    retrievedOn: '2026-12-27',
    scope: 'Warns against burning charcoal in enclosed spaces. Does not evaluate electric incense heaters.',
    scopeAr: 'تحذير من حرق الفحم في الأماكن المغلقة، ولا يشمل اختبار المباخر الكهربائية.',
  },
  HK_INDOOR_AIR: {
    kind: 'primary',
    id: 'HK_INDOOR_AIR', label: 'Common indoor air pollutants', labelAr: 'ملوثات الهواء الداخلي الشائعة',
    url: 'https://www.iaq.gov.hk/en/what_is_iaq/common_indoor_air_pollutants.html',
    publisher: 'Hong Kong Indoor Air Quality Information Centre', publisherAr: 'مركز معلومات جودة الهواء الداخلي في هونغ كونغ',
    retrievedOn: '2026-12-27',
    scope: 'Identifies incense as a particle source and advises avoiding indoor burning. Does not rate individual products.',
    scopeAr: 'يحدد البخور مصدراً للجسيمات ويوصي بتجنب حرقه في الداخل دون تقييم منتجات بعينها.',
  },
  AGARWOOD_REVIEW_2014: {
    id: 'AGARWOOD_REVIEW_2014',
    label: 'Agarwood: A review',
    labelAr: 'العود: مراجعة',
    url: 'https://repository.naturalis.nl/document/571032',
    publisher: 'International Journal of Forestry Research (Hindawi)',
    publisherAr: 'المجلة الدولية لأبحاث الغابات',
    retrievedOn: '2026-10-20',
    scope:
      'States that CITES Appendix II covers all species of Aquilaria and Gyrinops, and reports fifteen Aquilaria species distributed across the tropical and subtropical regions of Asia, from Pakistan and India through southern China into Southeast Asia. It does not establish the legal status of any individual shipment in any particular jurisdiction.',
    scopeAr:
      'يفيد أن ملحق سايتس الثاني يشمل جميع أنواع Aquilaria وGyrinops، ويذكر خمسة عشر نوعاً من Aquilaria موزعة في المناطق المدارية وشبه المدارية في آسيا، من باكستان والهند عبر جنوب الصين إلى جنوب شرق آسيا. ولا يثبت الوضع القانوني لشحنة بعينها في أي اختصاص قضائي.',
    kind: 'primary',
  },

  ITTO_AGARWOOD_REVIEW: {
    id: 'ITTO_AGARWOOD_REVIEW',
    label: 'Expensive, Exploited and Endangered — a review of the agarwood-producing genera Aquilaria and Gyrinops',
    labelAr: 'باهظ الثمن، يُستغلّ ويُهدَّد — مراجعة لجنسَي العود المنتِجة: Aquilaria وGyrinops',
    url: 'https://cites-tsp.org/sites/default/files/resources_files/2022-12/Review_of_the_agarwood_producing_genera.pdf',
    publisher: 'International Tropical Timber Organization (ITTO), Technical Series No. 51',
    publisherAr: 'المنظمة الدولية للتجارة الخشبية (ITTO)، السلسلة الفنية رقم 51',
    retrievedOn: '2026-10-21',
    scope:
      'Table 1 lists the accepted Aquilaria and Gyrinops species with their IUCN Red List status and their range states, drawn from the IUCN Red List, the cited 2021 and 2022 species assessments, and the Kew Plants of the World Online checklist. The summary establishes that all members of both genera (at least 28 species) are in CITES Appendix II, that A. malaccensis was listed in 1995 and the other species were added in 2005, that the major Aquilaria exporters are Indonesia, Malaysia and Thailand, that more than 98% of the material exported from Malaysia and Indonesia is wild stock while the wood from Thailand is all plantation origin, that the main Gyrinops exporters are Indonesia (including Papua) and Sri Lanka, that plantation agarwood is reported to be of inferior quality and worth less than wild material, and that the global industry has been estimated at more than USD 30 billion with a litre of oil at USD 40,000-50,000. It also states the grading systems in use (Malaysia twelve grades, Indonesia nine, a separate Chinese guide), that the industry still lacks a global grading standard based on quantifiable indicators, and that the taxonomy of the two genera is not settled and requires reassessment. It does not establish the quality or grade of any individual lot, does not establish the price of any particular material, and does not establish that material from a given range state was produced there rather than traded through it.',
    scopeAr:
      'يورد الجدول الأول الأنواع المقبولة من Aquilaria وGyrinops مع حالة كل نوع في القائمة الحمراء (IUCN) ودول انتشاره، مستنداً إلى القائمة الحمراء IUCN وتقديرات الأنواع المذكورة لعامي 2021 و2022 وقائمة نباتات كيو. ويثبت الملخص أن جميع أعضاء الجنسين (لا يقل عن 28 نوعاً) في ملحق سايتس الثاني، وأن A. malaccensis أُدرج عام 1995 وأُضيفت الأنواع الأخرى عام 2005، وأن المصدّرين الرئيسيين لـ Aquilaria هم إندونيسيا وماليزيا وتايلاند، وأن أكثر من 98٪ من المواد المصدَّرة من ماليزيا وإندونيسيا برية بينما كل خشب تايلاند مزروع، وأن المصدّرين الرئيسيين لـ Gyrinops هما إندونيسيا (بما فيها بابوا) وسريلانكا، وأن عود المزارع يوصف بأنه أقل جودةً وأقل قيمة من البرّي، وأن قيمة القطاع العالمي تقدّرت بأكثر من 30 مليار دولار ولتر الزيت بـ 40,000-50,000 دولار. ويذكر أيضاً أنظمة التقييم المستعملة (ماليزيا اثنتا عشرة درجة، إندونيسيا تسع، ودليل صيني مستقل)، وأن القطاع ما يزال يفتقر إلى معيار تقييم عالمي قائم على مؤشرات قابلة للقياس، وأن تصنيف الجنسين غير مستقر ويحتاج إلى إعادة نظر. لا يحدّد هذا المرجع جودة دفعة بعينها أو درجتها أو سعرها. ووجود النوع في بلد ما لا يثبت أن البضاعة أُنتجت هناك، فقد تكون مرّت به أثناء النقل.',
    kind: 'primary',
  },

  TRAFFIC_AGARWOOD_TRADE_2000: {
    id: 'TRAFFIC_AGARWOOD_TRADE_2000',
    label: 'Heart of the matter: agarwood use and trade and CITES implementation for Aquilaria malaccensis',
    labelAr: 'قلب المسألة: استعمال العود وتجارة العود وتنفيذ سايتس لـ Aquilaria malaccensis',
    url: 'https://www.traffic.org/site/assets/files/9731/agarwood-use-and-trade-and-cites-implementation.pdf',
    publisher: 'TRAFFIC International',
    publisherAr: 'منظمة ترافيك الدولية',
    retrievedOn: '2026-10-21',
    scope:
      'A 2000 review of the agarwood trade and of CITES implementation, covering the range States, the trade, the national legal position in each range State, and the import controls of the consuming markets. It supplies the export figures by country and year compiled from Taiwan Customs data for 1993 to 1998 (in kilograms, which is the unit the source database recorded them in), and it records the finding that Bhutan and Lao PDR are not CITES Parties. It records that A. malaccensis is native to nine north-eastern Indian states, that the A. crassna listing proposal was submitted by Thailand, and that CITES import permits for A. malaccensis in the importing markets examined require a prior export or re-export permit. It also records the reported prevalence of illegal harvesting and cross-border movement, which is a trade-compliance finding and not a legal determination. The figures are historical and the trade has changed since: the document predates the 2005 extension of the Appendix II listing to all remaining species, and its year-by-year figures must not be read as current. It does not establish the current state of any range State, the current export position of any country, or the legal position of any shipment.',
    scopeAr:
      'مراجعة من عام 2000 لتجارة العود وتنفيذ سايتس، تغطي دول الانتشار، والتجارة، والموقف القانوني الوطني في كل دولة من دول الانتشار، وضوابط الاستيراد في أسواق الاستهلاك التي دُرست. وتقدّم أرقام التصدير بحسب الدولة والسنة مجمَّعة من بيانات الجمارك التايوانية للفترة 1993-1998 (بالكيلوجرامات، وهو المقياس الذي سجّلته قاعدة البيانات الأصلية)، وتسجّل أن بوتان وجمهورية لاوس ليستا طرفاً في سايتس. كما تسجّل أن A. malaccensis أصيلة في ولايات هند الشمالية الشرقية التسع، وأن اقتراح إدراج A. crassna قدّمته تايلاند، وأن تصاريح استيراد سايتس لـ A. malaccensis في أسواق الاستيراد التي دُرست تتطلب تصريح تصدير أو إعادة تصدير سابقاً. وتسجّل كذلك الانتشار المُبلَّغ عن الجمع غير المشروع وحركة عبر الحدود، وهو نتيجة في الالتزام التجاري لا تحديد قانوني. والأرقام تاريخية وتغيرت التجارة منذ ذلك الحين: فالمستند يسبق توسيع إدراج الملحق الثاني في 2005 ليشمل بقية الأنواع، ولا يصح قراءة أرقامه السنوية كحالية. ولا يثبت الحالة الراهنة لأي دولة انتشار، ولا وضع التصدير الحالي لأي بلد، ولا الوضع القانوني لأي شحنة.',
    kind: 'trade',
  },

  TRAFFIC_UAE_AGARWOOD_TRADE: {
    id: 'TRAFFIC_UAE_AGARWOOD_TRADE',
    label: 'The trade and use of agarwood (oudh) in the United Arab Emirates',
    labelAr: 'تجارة العود واستعماله في دولة الإمارات العربية المتحدة',
    url: 'https://www.trafficj.org/publication/10_Trade_Use_Agarwood.pdf',
    publisher: 'TRAFFIC International, with the UAE Ministry of Environment and Water',
    publisherAr: 'منظمة ترافيك الدولية، بالتعاون مع وزارة البيئة والمياه في دولة الإمارات',
    retrievedOn: '2026-10-21',
    scope:
      'A 2010 study of the agarwood trade and use in the United Arab Emirates, based on interviews with traders, the UAE CITES authorities, Dubai customs and retail survey work. It establishes the import and re-export structure: the UAE and Saudi Arabia are the two dominant Middle Eastern markets; Saudi Arabia is the largest recipient of agarwood re-exported from the UAE, followed by Kuwait and Qatar, which is the entrepôt role the UAE plays; the UAE market has no registered association of importers or traders and little information exchange between companies; the UAE CITES Annual Report submissions began in 2004 and reported chip imports rose from over 56 tonnes in 2004 to more than 162 tonnes in 2007; a CITES export permit is required before a CITES-listed product such as agarwood may be imported, and a UAE import permit is also required; the customs treatment applies a 5% duty on the value of agarwood imports where a customs officer detects them. It also records that the same grade from different origins may carry different value in the market, and gives the 2005-2007 retail price ranges per kilogram in AED. The study is dated 2010 and its price data is from 2005-2007, so it establishes market structure and the import-control regime rather than any current price or current volume. It does not establish who may legally ship into any particular market today, and it does not establish the quality or authenticity of any material.',
    scopeAr:
      'دراسة عام 2010 لتجارة العود واستعماله في دولة الإمارات العربية المتحدة، قائمة على مقابلات مع التجار وسلطات سايتس في الدولة وجمارك دبي ومسح ميداني للمتاجر. وتثبّت بنية الاستيراد وإعادة التصدير: فإن الإمارات والسعودية هما السوقان المهيمنان في الشرق الأوسط؛ والسعودية أكبر متلقٍّ للمنتجات المُعاد تصديرها من الإمارات، تليها الكويت وقطر، وهو دور الوسيط الذي تلعبه الإمارات؛ وسوق الإمارات لا يجتمع له أي جمعية مسجَّلة للموردين أو المتجرين، والتبادل المعلوميات بين الشركات ضعيف؛ وقد بدأت الإمارات في تقديم تقارير سايتس السنوية منذ 2004، وبلغت واردات الرقائق وحدها أكثر من 56 طناً في 2004 وأكثر من 162 طناً في 2007؛ ويلزم تصريح تصدير من سايتس قبل استيراد منتج مدرج مثل العود، كما يلزم تصريح استيراد من الإمارات؛ ويطبّق التعريف الجمركي ضريبة بنسبة 5% على قيمة الواردات من العود عند اكتشاف الضابط الجمركي لها. وتسجّل كذلك أن الدرجة نفسها من مصادر مختلفة قد تحمل قيمة مختلفة في السوق، وتورد نطاقات أسعار التجزئة للكيلوجرام بالدرهم في 2005-2007. والدراسة مؤرخة 2010 وبيانات أسعارها من 2005-2007، فهي تثبّت بنية السوق ونظام ضوابط الاستيراد لا أي سعر أو حجم حالياً. ولا تثبت من يحق له الشحن قانوناً إلى أي سوق اليوم، ولا تثبت جودة أو أصالة أي مادة.',
    kind: 'trade',
  },

  TRAFFIC_PNG_AGARWOOD: {
    id: 'TRAFFIC_PNG_AGARWOOD',
    label: 'Sustainable management of Papua New Guinea\'s agarwood resource',
    labelAr: 'الإدارة المستدامة لمورد العود في بابوا غينيا الجديدة',
    url: 'https://www.traffic.org/site/assets/files/9739/sustainable-management-of-papua-new-guineas-agarwood.pdf',
    publisher: 'TRAFFIC International',
    publisherAr: 'منظمة ترافيك الدولية',
    retrievedOn: '2026-10-21',
    scope:
      'A study of the agarwood (gaharu) resource in Papua New Guinea, covering the harvesting and trade in the country, the species recorded, the scale of the export trade, and the management proposals that followed. It establishes that the country was one of the major exporters of agarwood in international trade, that the material was recorded under the name Aquilaria malaccensis in trade even where the producing species were Gyrinops, and that the principal market for the material was the Middle East. It documents the harvest and trading arrangements and the pressure on the resource. It is a study of a national situation at a particular time and does not establish the current export position, the current species composition, or the legal status of any present-day shipment.',
    scopeAr:
      'دراسة لمورد العود (غاهارو) في بابوا غينيا الجديدة، تغطي الجمع والتجارة في البلاد، والأنواع المسجَّلة، وحجم التجارة التصديرية، والمقترحات الإدارية التي تلت ذلك. وتثبّت أن كانت البلاد من المصدّرين الكبار للعود في التجارة الدولية، وأن المادة سُجِّلت في التجارة باسم Aquilaria malaccensis حتى حيث كانت الأنواع المنتِجة من Gyrinops، وأن السوق الرئيسي للمادة كان الشرق الأوسط. وتوثّق ترتيبات الجمع والتجارة والضغط على المورد. وهي دراسة لحالة وطنية في زمن معيَّن، ولا تثبت وضع التصدير الحالي ولا تركيب الأنواع اليوم ولا الوضع القانوني لأي شحنة حالية.',
    kind: 'trade',
  },

  POWO_AQUILARIA_CRASSNA: {
    id: 'POWO_AQUILARIA_CRASSNA',
    label: 'Aquilaria crassna Pierre ex Lecomte — Plants of the World Online',
    labelAr: 'Aquilaria crassna — نباتات العالم عبر الإنترنت',
    url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:837976-1',
    publisher: 'Royal Botanic Gardens, Kew',
    publisherAr: 'الحدائق النباتية الملكية، كيو',
    retrievedOn: '2026-10-21',
    scope:
      'The accepted taxonomic record for Aquilaria crassna Pierre ex Lecomte, published in Bulletin de la Société Botanique de France 61: 411 (1914). It establishes the accepted name, the valid publication, and the native range as Indo-China — Cambodia, Laos, Myanmar, Thailand and Vietnam — with the species a tree of the wet tropical biome. It does not establish that agarwood is harvested in any of those countries now, that any lot came from any of them, or the commercial standing of the species. PROVENANCE: this record was read through a research tool on 21 October 2026. A direct request to the URL returns 403, so unlike the other entries here it was not retrieved by a plain fetch. The species range it carries is also given by ITTO_AGARWOOD_REVIEW, whose first table gives every accepted species with its range states, and no claim rests on this entry alone.',
    scopeAr:
      'السجل التصنيفي المقبول للنوع Aquilaria crassna، المنشور في مجلة الجمعية البوتانية الفرنسية، المجلد 61، صفحة 411، سنة 1914. ويثبت الاسم المقبول ونشره الصحيح والنطاق الأصلي وهو الهند الصينية — كمبوديا ولاوس وميانمار وتايلاند وفيتنام — وينمو هذا النوع من الأشجار في المناطق المدارية الرطبة. ولا يثبت أن العود يُجمع في أي من تلك البلدان الآن، ولا أن دفعة بعينها جاءت منها، ولا أي قيمة تجارية للأنواع. وقد قُرئ هذا السجل عبر أداة بحث في 21 أكتوبر 2026، فالطلب المباشر إلى الرابط يعيد خطأ 403، فلم يُسترجع هذا السجل بطلب عادي على نحو بقية المدخلات. والنطاق الجغرافي الذي يحمله يورده أيضاً مرجع مراجعة الأنواع في جدوله الأول، فلا يستند ادعاء إلى هذا المدخل وحده.',
    kind: 'primary',
  },

  CITES_APPENDICES: {
    id: 'CITES_APPENDICES',
    label: 'CITES Appendices — what each listing requires for trade',
    labelAr: 'ملاحق سايتس — ما الذي يستلزمه كل إدراج في التجارة',
    url: 'https://www.fws.gov/international-affairs/cites/cites-appendices',
    publisher: 'U.S. Fish and Wildlife Service, International Affairs',
    publisherAr: 'إدارة الأسماك والحياة البرية الأمريكية والشؤون الدولية',
    retrievedOn: '2026-10-21',
    scope:
      'Establishes what each of the three CITES Appendices requires for trade. Appendix I: international trade is permitted only in exceptional circumstances and cannot be primarily for commercial use, and both an import and an export permit or re-export certificate are required. Appendix II: an export permit or re-export certificate from the country of export is required, and no import permit is needed unless a country\'s national law requires one. Appendix III: an export permit is required from the country that listed the species, and a certificate of origin is required for exports of a listed species from elsewhere. It does not name any particular species, it does not establish that a shipment complies, and it is not itself a permit.',
    scopeAr:
      'يثبت ما يستلزمه كل ملحق من ملاحق سايتس الثلاثة للتجارة. الملحق الأول:التجارة الدولية مسموح به في حالات استثنائية فقط ولا يجوز أن يكون في المقام الأول تجارياً، ويلزم تصريحا استيراد وتصدير أو شهادة إعادة تصدير. والملحق الثاني: يلزم تصريح تصدير أو شهادة إعادة تصدير من بلد التصدير، ولا يلزم تصريح استيراد إلا إذا اشترطته قوانين الدولة الوطنية. والملحق الثالث: يلزم تصريح تصدير من البلد الذي أدرج النوع، وتلزم شهادة منشأ لتصدير النوع المدرج من بلد آخر. ولا يسمّي أي نوع بعينه، ولا يثبت مطابقة شحنة، وليس تصريحاً بذاته.',
    kind: 'regulatory',
  },

  CITES_AGARWOOD_2004: {
    id: 'CITES_AGARWOOD_2004',
    label: 'ITTO — CITES COP examines agarwood',
    labelAr: 'المنظمة الدولية للأخشاب الاستوائية — مؤتمر سايتس يناقش العود',
    url: 'https://www.itto.int/news/2022/11/22/cites_cop_examines_agarwood_after_release_of_itto_cites_report/',
    publisher: 'International Tropical Timber Organization',
    publisherAr: 'المنظمة الدولية للأخشاب الاستوائية',
    retrievedOn: '2026-10-21',
    scope:
      'Establishes that all species of Aquilaria and Gyrinops have been listed in CITES Appendix II since 2004, and that the listing followed unsustainable extraction. Establishes that the report reviews wild and planted agarwood resources, processing technologies, products and regulatory practices, and that cultivation and inoculation of agarwood species are described as relieving pressure on wild populations in natural forests. It does not state what an Appendix II listing requires for trade, and it does not establish the origin, age or quality of any material.',
    scopeAr:
      'يثبت أن جميع أنواع جنسَي Aquilaria وGyrinops مدرجة في ملحق سايتس الثاني منذ عام 2004، وأن الإدراج جاء بعد استنزاف غير مستدام. ويثبت أن التقرير يراجع موارد العود البري والمزروع وتقنيات المعالجة والمنتجات والممارسات التنظيمية، وأن الزراعة والتلقيح في أنواع العود يوصفان بأنهما يخففان الضغط عن العود البري في الغابات الطبيعية. ولا يذكر ما يستلزمه الإدراج في الملحق الثاني من تصميم للتجارة، ولا يثبت منشأ أي مادة ولا عمرها ولا جودتها.',
    kind: 'trade',
  },

  IFRA_STANDARDS: {
    id: 'IFRA_STANDARDS',
    label: 'IFRA — Understanding the IFRA Standards',
    labelAr: 'IFRA — شرح معايير IFRA',
    url: 'https://ifrafragrance.org/understanding-standards',
    publisher: 'International Fragrance Association',
    publisherAr: 'الجمعية الدولية للعطور',
    retrievedOn: '2026-10-21',
    scope:
      'Establishes that the IFRA Standards operate through three kinds of control — prohibition of a material, restriction of the maximum quantity used, and specification of conditions on a material — and that quantitative limits are expressed as an upper concentration in the finished consumer product rather than in the fragrance mixture. Establishes that product types are set out in the guidance documents and that the applicable category is determined from the product\'s intended use. Establishes that IFRA itself does not issue certificates, does not authorise any third party to certify on its behalf, does not certify products, and that a Certificate of Conformity does not replace a safety assessment. It does not establish the safety of any particular product, the concentration of any material in any product, or compliance by any named supplier.',
    scopeAr:
      'يثبت أن معايير IFRA تعمل بثلاثة أنواع من التحكم — منع مادة، وتقييد أقصى كمية تستعمل، ومواصفات شروط على مادة — وأن الحدود الكمية تُحدَّد كحدّ أعلى لتركيز المادة العطرية في المنتج النهائي لا في الخصلة العطرية. ويثبت أن أنواع المنتجات مثبتة في أدلة المعايير وأن الفئة المنطبقة تُحدَّد من الاستخدام المقصود للمنتج. ويثبت أن IFRA لا تصدر هي شهادات ولا تفوّض أي طرف ثالث بالتصديق نيابةً عنها ولا تصدّق المنتجات، وأن شهادة المطابقة لا تُغني عن تقييم السلامة. ولا يثبت سلامة أي منتج بعينه ولا تركيز أي مادة في أي منتج ولا مطابقة أي مورد بعينه.',
    kind: 'regulatory',
  },

  IFRA_LIBRARY: {
    id: 'IFRA_LIBRARY',
    label: 'IFRA — Standards library',
    labelAr: 'IFRA — مكتبة المعايير',
    url: 'https://ifrafragrance.org/standards-library',
    publisher: 'International Fragrance Association',
    publisherAr: 'الجمعية الدولية للعطور',
    retrievedOn: '2026-10-21',
    scope:
      'Establishes that the IFRA Standards are held in a searchable database and that each record can be filtered by control type — restriction, specification or prohibition — as well as by amendment, CAS number and status. It is the place a specific limit is looked up. It does not establish which category a product belongs to, and it does not establish that any finished product conforms to any standard.',
    scopeAr:
      'يثبت أن معايير IFRA محفوظة في قاعدة بيانات قابلة للبحث، وأن كل سجل يمكن ترشيحه بنوع التحكم — تقييد أو مواصفة أو منع — وبالتعديل وبالرقم الكيميائي وبالحالة. وهو المكان الذي يُبحث فيه عن حدّ بعينه. ولا يثبت أي فئة ينتمي إليها منتج، ولا يثبت مطابقة أي منتج منتهٍ لأي معيار.',
    kind: 'regulatory',
  },

  IFRA_APPLYING: {
    id: 'IFRA_APPLYING',
    label: 'IFRA — Using the IFRA Standards',
    labelAr: 'IFRA — استعمال معايير IFRA',
    url: 'https://ifrafragrance.org/using-the-standards',
    publisher: 'International Fragrance Association',
    publisherAr: 'الجمعية الدولية للعطور',
    retrievedOn: '2026-10-21',
    scope:
      'Establishes that conformity for a fragrance mixture\'s intended use is established by the fragrance-mixture formulator or supplier, that a Certificate of Conformity applies exclusively to fragrance mixtures intended for incorporation into finished consumer products, and that IFRA Certificates are generally not issued for raw materials. Establishes that the final decision and responsibility for the finished product lies with the end consumer product manufacturer, and that conformity with the Standards does not exempt a company from applicable national or local regulation. It does not establish that any named supplier holds a certificate, nor what any certificate says about a finished product.',
    scopeAr:
      'يثبت أن مطابقة الخصلة العطرية لاستخدامها المقصود يثبتها مُركِّب الخصلة العطرية أو مورّدها، وأن شهادة المطابقة تنطبق حصراً على الخصلات العطرية المزمع إدخالها في منتجات استهلاكية منتهية، وأن شهادات IFRA لا تُصدر عادةً للمواد الخام. ويثبت أن القرار النهائي والمسؤولية عن المنتج المنتهي تقعان على الشركة المصنّعة للمنتج الاستهلاكي النهائي، وأن المطابقة مع المعايير لا تعفي الشركة من الأنظمة الوطنية أو المحلية المنطبقة. ولا يثبت أن أي مورد بعينه يحمل شهادة، ولا ما تقوله شهادة عن منتج منتهٍ.',
    kind: 'regulatory',
  },

  NIST_WEIGHT_TABLES: {
    id: 'NIST_WEIGHT_TABLES',
    label: 'Handbook 44, Appendix C, General Tables of Units of Measurement',
    labelAr: 'جداول وحدات القياس في الملحق ج من الدليل ٤٤',
    url: 'https://www.nist.gov/system/files/documents/2024/01/14/NIST%20HB%2044%202024%20Appendix%20C%20General%20Tables%20of%20Units%20of%20Measurement.pdf',
    publisher: 'National Institute of Standards and Technology',
    publisherAr: 'المعهد الوطني الأمريكي للمعايير والتقنية',
    retrievedOn: '2026-12-05',
    scope: 'The ordinary ounce conversion uses 28.349523125 grams. The calculator separately assumes 11.6638 grams per tola. The table does not establish the net fill of a particular bottle.',
    scopeAr: 'نعتمد ٢٨٫٣٤٩٥٢٣١٢٥ غراماً للأونصة العادية. وتفترض الحاسبة على حدة ١١٫٦٦٣٨ غراماً للتولة. ولا يثبت الجدول وزن الدهن الصافي في عبوة محددة.',
    kind: 'regulatory',
  },
  FAOLEX: {
    id: 'FAOLEX',
    label: 'FAOLEX — the FAO legal and policy database',
    labelAr: 'قاعدة FAOLEX القانونية والسياسية',
    url: 'https://faolex.fao.org',
    publisher: 'Food and Agriculture Organization of the United Nations',
    publisherAr: 'منظمة الأغذية والزراعة التابعة للأمم المتحدة',
    retrievedOn: '2026-10-20',
    scope:
      'Full-text legislative and policy documents relating to food, agriculture, forestry and trade from FAO member states. It establishes the published text of a national instrument. It does not establish how an instrument is enforced in practice.',
    scopeAr:
      'نصوص تشريعية وسياسية كاملة تتعلق بالأغذية والزراعة والغابات والتجارة من الدول الأعضاء في الفاو. وتثبت النص المنشور لأداة وطنية. ولا تثبت كيفية تطبيقها عملياً.',
    kind: 'regulatory',
  },

  CBIC_AGARWOOD_PERSONAL_CARRIAGE: {
    id: 'CBIC_AGARWOOD_PERSONAL_CARRIAGE',
    label: 'CBIC Instruction 05/2025-Customs: CITES personal-carriage exemption for agarwood',
    labelAr: 'تعليمات مجلس ضرائب الدخل والجمارك 05/2025-الجمارك: إعفاء سايتس من العود المنقول شخصياً',
    url: 'https://sjexim.services/cbic-clarifies-cites-exemption-for-personal-carriage-of-agarwood-products/',
    publisher: 'Central Board of Indirect Taxes and Customs (India), as clarified by the Ministry of Environment, Forest and Climate Change',
    publisherAr: 'مجلس ضرائب الدخل والجمارك المركزية (الهند)، تقييداً من وزارة البيئة والغابات وتغيّر المناخ',
    retrievedOn: '2026-10-26',
    scope:
      'Records the personal-carriage quantities under CITES Resolution Conf. 13.7 (Rev. CoP17) that are exempt from a CITES document for personal or household use of dead specimens of Appendix II agarwood: up to 1 kg of wood chips, up to 24 ml of oil, and two sets of beads or prayer beads (two necklaces or bracelets). It does not establish the personal-import law of any other country, and a national customs limit (for example a ZATCA allowance reported for Saudi personal imports) is a separate national layer that must be checked against that country’s current rules.',
    scopeAr:
      'يسجّل الكميات التي يُعفى فيها من وثيقة سايتس عند النقل الشخصي للعينات الميتة لأصناف الملحق الثاني من العود للاستخدام الشخصي أو المنزلي، بموجب قرار سايتس 13.7 (المراجعة 17): حتى كيلوغرام واحد من الشرائح، وحتى 24 مل من الزيت، وقضتان من الحبات (سبحتان أو عقدان). ولا يثبت قانون الاستيراد الشخصي لأي بلد آخر، فالسقف الجمركي الوطني (مثل ما أُفيد به عن السعودية) طبقة وطنية منفصلة يجب التحقق منها من قواعد البلد السارية.',
    kind: 'regulatory',
  },
};

// Bound abbreviated legacy descriptions to their actual evidentiary role.
const scopeLimits: Record<ArticleSource['kind'], string> = {
  trade: 'It does not independently establish batch composition, legal compliance, availability, origin or suitability.',
  internal: 'It does not independently establish the accuracy of supplier claims, product quality or legal compliance.',
  primary: 'It does not establish the composition, safety, conformity or availability of a particular commercial product.',
  regulatory: 'It does not establish that a particular product or shipment complies with the applicable requirements.',
  tertiary: 'It does not establish the identity or quality of a particular commercial lot.',
};
for (const source of Object.values(SOURCE_REGISTRY)) {
  if (source.scope.length <= 40 || !/does not|not establish|no[t]?\b/i.test(source.scope)) {
    source.scope = source.scope.replace(/[.\s]+$/, '') + '. ' + scopeLimits[source.kind];
  }
}

/**
 * Every source id used across the content layer.
 */
export function sourceIds(): string[] {
  return Object.keys(SOURCE_REGISTRY);
}

/**
 * Resolve a list of source ids to full source records.
 *
 * Throws when an id is unknown: an article that cites a source that does
 * not not exist is a defect, not a rendering edge case.
 */
export function resolveSources(ids: string[]): ArticleSource[] {
  return ids.map((id) => {
    const source = SOURCE_REGISTRY[id];
    if (!source) {
      throw new Error(`Unknown source id "${id}". Add it to SOURCE_REGISTRY before citing it.`);
    }
    return Object.hasOwn(translations,id) ? {...source,...translations[id as keyof typeof translations]} : source;
  });
}
