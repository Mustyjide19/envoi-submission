import * as React from "react";
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import appUrl from "../../utils/appUrl";

export const EmailTemplate = ({ senderName, fileName, fileId }) => {
  const sharedUrl = appUrl.buildFileViewUrl(fileId, appUrl.getServerAppUrl());

  return (
    <Html>
      <Head />
      <Preview>Someone shared a file with you on Envoi</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={headerTitle}>ENVOI</Heading>
            <Text style={headerSubtitle}>Secure Student File Sharing</Text>
          </Section>

          <Section style={content}>
            <Heading style={title}>A file was shared with you</Heading>

            <Text style={paragraph}>
              {senderName ? `${senderName} shared a file with you on Envoi.` : "A file was shared with you on Envoi."}
            </Text>

            <Section style={fileBox}>
              <Text style={fileLabel}>File name</Text>
              <Text style={fileName}>{fileName}</Text>
            </Section>

            <Text style={paragraph}>
              Open the link below to preview or download the file.
            </Text>

            <Section style={buttonContainer}>
              <Button style={button} href={sharedUrl}>
                Open Shared File
              </Button>
            </Section>

            <Text style={paragraph}>
              If you were not expecting this file, you can ignore this email.
            </Text>

            <Text style={linkText}>
              If the button does not work, copy and paste this link into your browser:
            </Text>
            <Text style={urlText}>{sharedUrl}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

const main = {
  backgroundColor: "#f9fafb",
  fontFamily: "Arial, sans-serif",
  padding: "24px 0",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  maxWidth: "600px",
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 4px 6px rgba(15, 23, 42, 0.08)",
};

const header = {
  backgroundColor: "#1d4ed8",
  padding: "28px 32px",
  textAlign: "center",
};

const headerTitle = {
  color: "#ffffff",
  fontSize: "28px",
  fontWeight: "bold",
  margin: "0",
};

const headerSubtitle = {
  color: "#dbeafe",
  fontSize: "14px",
  margin: "8px 0 0 0",
};

const content = {
  padding: "36px 32px",
};

const title = {
  color: "#0f172a",
  fontSize: "24px",
  marginBottom: "20px",
};

const paragraph = {
  color: "#475569",
  fontSize: "16px",
  lineHeight: "1.6",
  marginBottom: "18px",
};

const fileBox = {
  backgroundColor: "#eff6ff",
  border: "1px solid #bfdbfe",
  borderRadius: "10px",
  padding: "18px",
  marginBottom: "24px",
};

const fileLabel = {
  margin: "0 0 4px 0",
  color: "#1d4ed8",
  fontSize: "13px",
  fontWeight: "600",
  textTransform: "uppercase",
};

const fileName = {
  margin: "0",
  color: "#0f172a",
  fontSize: "16px",
  fontWeight: "700",
};

const buttonContainer = {
  textAlign: "center",
  margin: "28px 0",
};

const button = {
  backgroundColor: "#2563eb",
  color: "#ffffff",
  padding: "14px 36px",
  borderRadius: "10px",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "16px",
  display: "inline-block",
};

const linkText = {
  color: "#475569",
  fontSize: "14px",
  marginBottom: "8px",
};

const urlText = {
  color: "#1d4ed8",
  fontSize: "14px",
  lineHeight: "1.6",
  wordBreak: "break-all",
};
