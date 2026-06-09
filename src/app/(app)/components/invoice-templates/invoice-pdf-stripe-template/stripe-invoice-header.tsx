import { Image, Text, View } from "@react-pdf/renderer/lib/react-pdf.browser";
import { type InvoiceData } from "@/app/schema";
import { INVOICE_PDF_TRANSLATIONS } from "@/app/(app)/pdf-i18n-translations/pdf-translations";
import { resolvePdfImageSrc } from "@/app/(app)/components/invoice-templates/common/resolve-pdf-image-src";
import type { STRIPE_TEMPLATE_STYLES } from ".";

export function StripeInvoiceHeader({
  invoiceData,
  styles,
}: {
  invoiceData: InvoiceData;
  styles: typeof STRIPE_TEMPLATE_STYLES;
}) {
  const language = invoiceData.language;
  const t = INVOICE_PDF_TRANSLATIONS[language];
  const hasLogo = invoiceData.logo && invoiceData.logo.length > 0;

  return (
    <View style={[hasLogo ? {} : { marginBottom: 16 }]}>
      {hasLogo ? (
        // Header with logo and title side by side
        <View
          style={[
            styles.spaceBetween,
            {
              alignItems: "flex-start",
              minHeight: 50, // Ensure consistent height
            },
          ]}
        >
          <View style={{ flex: 1, alignItems: "flex-start" }}>
            <Text style={[styles.fontSize18, styles.fontBold, styles.textDark]}>
              {t.stripe.invoice}
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <Image
              src={resolvePdfImageSrc(invoiceData.logo)}
              style={{
                maxWidth: 48,
                maxHeight: 30,
                objectFit: "contain",
              }}
            />
            <Text
              style={[
                styles.fontSize12,
                styles.fontBold,
                styles.textDark,
                { marginLeft: 8 },
              ]}
            >
              {invoiceData.seller.name}
            </Text>
          </View>
        </View>
      ) : (
        // Header with title only
        <Text style={[styles.fontSize18, styles.fontBold, styles.textDark]}>
          {t.stripe.invoice}
        </Text>
      )}
    </View>
  );
}
