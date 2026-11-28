import React from "react";
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

const COLORS = {
  pageBg: "#eef2f7",
  cardBg: "#ffffff",
  sealBlue: "#253664",
  sealBlueDark: "#162347",
  navyDeep: "#0a1122",
  bronze: "#b6812a",
  bronzeLight: "#f0cf93",
  tintBg: "#f4f7fb",
  rowAlt: "#f8fafc",
  tableHeaderBg: "#eaf0f7",
  border: "#d7e0ec",
  borderLight: "#e6ecf4",
  textPrimary: "#0f172a",
  textSecondary: "#334155",
  textMuted: "#64748b",
};

const FONT_SANS =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const FONT_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

function getAbsoluteSiteUrl(siteUrl) {
  const raw = (siteUrl || process.env.NEXT_PUBLIC_SITE_URL || "https://www.sealforge.in").trim();
  const normalized = raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, "");
}

function formatReadableDate(isoString) {
  try {
    return new Date(isoString).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }) + " IST";
  } catch {
    return new Date(isoString).toUTCString();
  }
}

export function TechnicalEnquiryEmail({
  enquiry,
  datasheetSections = [],
  submittedAt = new Date().toISOString(),
  siteUrl,
  bannerSrc,
}) {
  const baseUrl = getAbsoluteSiteUrl(siteUrl);
  const bannerUrl = bannerSrc || `${baseUrl}/email/sealforge-portfolio-banner.jpg`;
  const previewText = `New Technical Enquiry: ${enquiry.enquiryType} — ${enquiry.companyName}`;
  const formattedTime = formatReadableDate(submittedAt);

  const purchaserItems = [
    { label: "Full Name / Engineer", value: enquiry.fullName },
    { label: "Buyer / Company", value: enquiry.companyName },
    enquiry.endUser ? { label: "End User / Plant", value: enquiry.endUser } : null,
    { label: "Work Email", value: enquiry.workEmail, href: `mailto:${enquiry.workEmail}` },
    {
      label: "Phone / WhatsApp",
      value: enquiry.phoneNumber,
      href: `tel:${enquiry.phoneNumber.replace(/\s+/g, "")}`,
    },
    enquiry.location ? { label: "Plant / Delivery Location", value: enquiry.location } : null,
  ].filter(Boolean);

  return (
    <Html lang="en">
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          {/* SealForge Blue Header */}
          <Section style={styles.header}>
            <Row>
              <Column style={{ verticalAlign: "middle" }}>
                <Text style={styles.logoBox}>SealForge®</Text>
                <Text style={styles.brandTagline}>PRECISION · PERFORMANCE · TRUST</Text>
              </Column>
              <Column align="right" style={{ verticalAlign: "middle" }}>
                <Text style={styles.headerPill}>TECHNICAL ENQUIRY</Text>
              </Column>
            </Row>
          </Section>

          {/* Seamless SealForge Blue Portfolio Banner */}
          <Section style={styles.bannerSection}>
            <Img
              src={bannerUrl}
              alt="SealForge Mechanical Seals, Industrial Pumps, and Cutlass Bearings"
              width="600"
              height="180"
              style={styles.bannerImage}
            />
          </Section>

          {/* Thin Bronze Accent Bar */}
          <Section style={styles.bronzeBar} />

          {/* Main White Card Body */}
          <Section style={styles.contentSection}>
            {/* Title & Timestamp */}
            <Text style={styles.eyebrow}>INCOMING APPLICATION ENQUIRY</Text>
            <Heading as="h1" style={styles.h1}>
              New Technical Enquiry
            </Heading>
            <Text style={styles.timestamp}>Received {formattedTime}</Text>

            {/* Top Highlight Summary Grid */}
            <Section style={styles.summaryCard}>
              <Row style={styles.summaryTopRow}>
                <Column style={styles.summaryHalfCol}>
                  <Text style={styles.metaLabel}>PRODUCT CATEGORY</Text>
                  <Text style={styles.categoryBadge}>{enquiry.enquiryType}</Text>
                </Column>
                <Column style={styles.summaryHalfColRight}>
                  <Text style={styles.metaLabel}>ENQUIRY TYPE</Text>
                  <Text style={styles.metaValue}>{enquiry.nature}</Text>
                </Column>
              </Row>
              <Row style={styles.summaryBottomRow}>
                <Column style={styles.summaryHalfCol}>
                  <Text style={styles.metaLabel}>BUYER / COMPANY</Text>
                  <Text style={styles.metaValueStrong}>{enquiry.companyName}</Text>
                </Column>
                <Column style={styles.summaryHalfColRight}>
                  <Text style={styles.metaLabel}>
                    {enquiry.enquiryNo ? "CUSTOMER REF NO." : "CONTACT PERSON"}
                  </Text>
                  <Text style={enquiry.enquiryNo ? styles.refValue : styles.metaValueStrong}>
                    {enquiry.enquiryNo || enquiry.fullName}
                  </Text>
                </Column>
              </Row>
            </Section>

            {/* Full-Width Customer Message */}
            <Section style={styles.sectionBlock}>
              <Text style={styles.sectionHeading}>Customer Message &amp; Remarks</Text>
              <Section style={styles.messageBox}>
                <Text style={styles.messageText}>{enquiry.message}</Text>
              </Section>
            </Section>

            {/* Quick Action Buttons */}
            <Section style={styles.actionsSection}>
              <Row>
                <Column style={{ paddingRight: "8px" }}>
                  <Button
                    href={`mailto:${enquiry.workEmail}?subject=${encodeURIComponent(
                      `Re: SealForge Technical Enquiry — ${enquiry.enquiryType}`,
                    )}`}
                    style={styles.primaryButton}
                  >
                    Reply to {enquiry.fullName}
                  </Button>
                </Column>
                <Column align="right">
                  <Button
                    href={`tel:${enquiry.phoneNumber.replace(/\s+/g, "")}`}
                    style={styles.bronzeButton}
                  >
                    Call {enquiry.phoneNumber}
                  </Button>
                </Column>
              </Row>
            </Section>

            {/* Purchaser & Contact Details Table */}
            <Section style={styles.sectionBlock}>
              <Section style={styles.tableCard}>
                <Section style={styles.tableHeader}>
                  <Text style={styles.tableHeaderTitle}>Purchaser &amp; Contact Details</Text>
                </Section>
                {purchaserItems.map((item, idx) => {
                  const isAlt = idx % 2 === 1;
                  const isLast = idx === purchaserItems.length - 1;
                  return (
                    <Row
                      key={item.label}
                      style={{
                        ...(isLast ? styles.tableRow : styles.tableRowBorder),
                        backgroundColor: isAlt ? COLORS.rowAlt : COLORS.cardBg,
                      }}
                    >
                      <Column style={styles.tableLabelCol}>
                        <Text style={styles.tableLabel}>{item.label}</Text>
                      </Column>
                      <Column style={styles.tableValueCol}>
                        {item.href ? (
                          <Link href={item.href} style={styles.tableLink}>
                            {item.value}
                          </Link>
                        ) : (
                          <Text style={styles.tableValue}>{item.value}</Text>
                        )}
                      </Column>
                    </Row>
                  );
                })}
              </Section>
            </Section>

            {/* Populated 4-Tab Datasheet Sections */}
            {datasheetSections.map((section) => (
              <Section key={section.title} style={styles.sectionBlock}>
                <Section style={styles.tableCard}>
                  <Section style={styles.tableHeader}>
                    <Text style={styles.tableHeaderTitle}>
                      Technical Datasheet · {section.title}
                    </Text>
                  </Section>
                  {section.rows.map((row, idx) => {
                    const isAlt = idx % 2 === 1;
                    const hasMore = idx < section.rows.length - 1 || section.flags.length > 0;
                    return (
                      <Row
                        key={row.label}
                        style={{
                          ...(hasMore ? styles.tableRowBorder : styles.tableRow),
                          backgroundColor: isAlt ? COLORS.rowAlt : COLORS.cardBg,
                        }}
                      >
                        <Column style={styles.tableLabelCol}>
                          <Text style={styles.tableLabel}>{row.label}</Text>
                        </Column>
                        <Column style={styles.tableValueCol}>
                          <Text style={styles.tableValue}>{row.value}</Text>
                        </Column>
                      </Row>
                    );
                  })}

                  {section.flags.length > 0 && (
                    <Row
                      style={{
                        ...styles.tableRow,
                        backgroundColor:
                          section.rows.length % 2 === 1 ? COLORS.rowAlt : COLORS.cardBg,
                      }}
                    >
                      <Column style={styles.tableLabelCol}>
                        <Text style={styles.tableLabel}>Selected Requirements</Text>
                      </Column>
                      <Column style={styles.tableValueCol}>
                        {section.flags.map((flag) => (
                          <Text key={flag} style={styles.flagItem}>
                            ▪ {flag}
                          </Text>
                        ))}
                      </Column>
                    </Row>
                  )}
                </Section>
              </Section>
            ))}
          </Section>

          {/* SealForge Blue Footer */}
          <Section style={styles.footer}>
            <Text style={styles.footerHeading}>SealForge Application Engineering Desk</Text>
            <Text style={styles.footerText}>
              Reply directly to this email to respond to{" "}
              <Link href={`mailto:${enquiry.workEmail}`} style={styles.footerLink}>
                {enquiry.fullName} ({enquiry.workEmail})
              </Link>
              .
            </Text>
            <Text style={styles.footerAddress}>
              A1 Chunawala Compound, LBS Marg, Kurla (West), Mumbai 400 070, Maharashtra, India
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export function buildTechnicalEnquiryPlainText({
  enquiry,
  datasheetSections = [],
  submittedAt = new Date().toISOString(),
}) {
  const lines = [
    "NEW TECHNICAL ENQUIRY — SEALFORGE",
    "============================================================",
    `Received: ${formatReadableDate(submittedAt)}`,
    `Category: ${enquiry.enquiryType}`,
    `Enquiry Type: ${enquiry.nature}`,
    `Company: ${enquiry.companyName}`,
  ];

  if (enquiry.enquiryNo) {
    lines.push(`Customer Ref No.: ${enquiry.enquiryNo}`);
  }

  lines.push(
    "",
    "CUSTOMER MESSAGE & REMARKS",
    "------------------------------------------------------------",
    enquiry.message,
    "",
    "PURCHASER & CONTACT DETAILS",
    "------------------------------------------------------------",
    `Full Name / Engineer: ${enquiry.fullName}`,
    `Buyer / Company: ${enquiry.companyName}`,
  );
  if (enquiry.endUser) lines.push(`End User / Plant: ${enquiry.endUser}`);
  lines.push(`Work Email: ${enquiry.workEmail}`, `Phone / WhatsApp: ${enquiry.phoneNumber}`);
  if (enquiry.location) lines.push(`Plant / Delivery Location: ${enquiry.location}`);

  for (const section of datasheetSections) {
    lines.push("", section.title.toUpperCase(), "------------------------------------------------------------");
    for (const row of section.rows) {
      lines.push(`${row.label}: ${row.value}`);
    }
    if (section.flags.length > 0) {
      lines.push("Selected Requirements:");
      for (const flag of section.flags) {
        lines.push(`  - ${flag}`);
      }
    }
  }

  lines.push(
    "",
    "------------------------------------------------------------",
    "SealForge · A1 Chunawala Compound, LBS Marg, Kurla (West), Mumbai 400 070, India",
  );

  return lines.join("\n");
}

const styles = {
  body: {
    backgroundColor: COLORS.pageBg,
    fontFamily: FONT_SANS,
    margin: "0",
    padding: "24px 12px",
    color: COLORS.textPrimary,
  },
  container: {
    maxWidth: "600px",
    width: "100%",
    margin: "0 auto",
    backgroundColor: COLORS.cardBg,
    border: `1px solid ${COLORS.border}`,
    borderRadius: "10px",
    overflow: "hidden",
  },
  header: {
    backgroundColor: COLORS.sealBlue,
    padding: "22px 24px 14px 24px",
  },
  logoBox: {
    display: "inline-block",
    margin: "0",
    padding: "5px 12px",
    border: "1.5px solid #ffffff",
    borderRadius: "6px",
    fontSize: "18px",
    fontWeight: "800",
    letterSpacing: "0.04em",
    color: "#ffffff",
  },
  brandTagline: {
    margin: "7px 0 0 0",
    fontFamily: FONT_MONO,
    fontSize: "9px",
    fontWeight: "700",
    letterSpacing: "0.14em",
    color: COLORS.bronzeLight,
  },
  headerPill: {
    display: "inline-block",
    margin: "0",
    padding: "5px 11px",
    backgroundColor: COLORS.sealBlueDark,
    border: `1px solid ${COLORS.bronze}`,
    borderRadius: "999px",
    fontFamily: FONT_MONO,
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "0.1em",
    color: COLORS.bronzeLight,
  },
  bannerSection: {
    backgroundColor: COLORS.sealBlue,
    padding: "0",
  },
  bannerImage: {
    display: "block",
    width: "100%",
    maxWidth: "600px",
    height: "auto",
  },
  bronzeBar: {
    backgroundColor: COLORS.bronze,
    height: "4px",
    lineHeight: "4px",
    fontSize: "1px",
  },
  contentSection: {
    padding: "26px 24px 24px 24px",
    backgroundColor: COLORS.cardBg,
  },
  eyebrow: {
    margin: "0 0 6px 0",
    fontFamily: FONT_MONO,
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.14em",
    color: COLORS.bronze,
  },
  h1: {
    margin: "0 0 4px 0",
    fontSize: "25px",
    lineHeight: "1.2",
    fontWeight: "700",
    color: COLORS.navyDeep,
  },
  timestamp: {
    margin: "0 0 20px 0",
    fontFamily: FONT_MONO,
    fontSize: "11px",
    color: COLORS.textMuted,
  },
  summaryCard: {
    backgroundColor: COLORS.tintBg,
    border: `1px solid ${COLORS.border}`,
    borderTop: `3px solid ${COLORS.sealBlue}`,
    borderRadius: "8px",
    padding: "14px 16px",
    marginBottom: "22px",
  },
  summaryTopRow: {
    paddingBottom: "12px",
    borderBottom: `1px solid ${COLORS.border}`,
  },
  summaryBottomRow: {
    paddingTop: "12px",
  },
  summaryHalfCol: {
    width: "50%",
    verticalAlign: "top",
    paddingRight: "10px",
  },
  summaryHalfColRight: {
    width: "50%",
    verticalAlign: "top",
    paddingLeft: "10px",
  },
  metaLabel: {
    margin: "0 0 5px 0",
    fontFamily: FONT_MONO,
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "0.08em",
    color: COLORS.textMuted,
  },
  categoryBadge: {
    display: "inline-block",
    margin: "0",
    padding: "4px 10px",
    backgroundColor: COLORS.sealBlue,
    borderRadius: "5px",
    fontSize: "12px",
    fontWeight: "700",
    color: "#ffffff",
  },
  metaValue: {
    margin: "0",
    fontSize: "13px",
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  metaValueStrong: {
    margin: "0",
    fontSize: "14px",
    fontWeight: "700",
    color: COLORS.navyDeep,
  },
  refValue: {
    margin: "0",
    fontFamily: FONT_MONO,
    fontSize: "13px",
    fontWeight: "700",
    color: COLORS.bronze,
  },
  sectionBlock: {
    marginBottom: "20px",
  },
  sectionHeading: {
    margin: "0 0 8px 0",
    fontFamily: FONT_MONO,
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    color: COLORS.sealBlue,
  },
  messageBox: {
    backgroundColor: COLORS.tintBg,
    border: `1px solid ${COLORS.border}`,
    borderLeft: `4px solid ${COLORS.bronze}`,
    borderRadius: "8px",
    padding: "14px 16px",
  },
  messageText: {
    margin: "0",
    fontSize: "14px",
    lineHeight: "1.65",
    color: COLORS.textPrimary,
    whiteSpace: "pre-wrap",
  },
  actionsSection: {
    marginBottom: "22px",
  },
  primaryButton: {
    backgroundColor: COLORS.sealBlue,
    borderRadius: "6px",
    color: "#ffffff",
    display: "inline-block",
    fontSize: "13px",
    fontWeight: "700",
    padding: "10px 16px",
    textDecoration: "none",
  },
  bronzeButton: {
    backgroundColor: COLORS.bronze,
    borderRadius: "6px",
    color: "#ffffff",
    display: "inline-block",
    fontSize: "13px",
    fontWeight: "700",
    padding: "10px 16px",
    textDecoration: "none",
  },
  tableCard: {
    backgroundColor: COLORS.cardBg,
    border: `1px solid ${COLORS.border}`,
    borderRadius: "8px",
    overflow: "hidden",
  },
  tableHeader: {
    backgroundColor: COLORS.tableHeaderBg,
    borderBottom: `1px solid ${COLORS.border}`,
    padding: "9px 14px",
  },
  tableHeaderTitle: {
    margin: "0",
    fontFamily: FONT_MONO,
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: COLORS.sealBlue,
  },
  tableRow: {
    padding: "9px 14px",
  },
  tableRowBorder: {
    padding: "9px 14px",
    borderBottom: `1px solid ${COLORS.borderLight}`,
  },
  tableLabelCol: {
    width: "190px",
    verticalAlign: "top",
    paddingRight: "12px",
  },
  tableValueCol: {
    verticalAlign: "top",
  },
  tableLabel: {
    margin: "0",
    fontSize: "12px",
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  tableValue: {
    margin: "0",
    fontSize: "13px",
    fontWeight: "500",
    color: COLORS.textPrimary,
  },
  tableLink: {
    fontSize: "13px",
    fontWeight: "600",
    color: COLORS.sealBlue,
    textDecoration: "underline",
  },
  flagItem: {
    margin: "0 0 4px 0",
    fontSize: "13px",
    fontWeight: "600",
    color: COLORS.sealBlueDark,
  },
  footer: {
    backgroundColor: COLORS.sealBlue,
    padding: "18px 24px",
    borderTop: `3px solid ${COLORS.bronze}`,
  },
  footerHeading: {
    margin: "0 0 6px 0",
    fontFamily: FONT_MONO,
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    color: COLORS.bronzeLight,
  },
  footerText: {
    margin: "0 0 6px 0",
    fontSize: "12px",
    lineHeight: "1.5",
    color: "#e2e8f0",
  },
  footerLink: {
    color: "#ffffff",
    fontWeight: "700",
    textDecoration: "underline",
  },
  footerAddress: {
    margin: "0",
    fontSize: "11px",
    color: "#cbd5e1",
  },
};

export default TechnicalEnquiryEmail;
