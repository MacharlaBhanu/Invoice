import { type InvoiceData } from "@/app/schema";
import { INVOICE_PDF_TRANSLATIONS } from "@/app/(app)/pdf-i18n-translations/pdf-translations";
import { Text, View } from "@react-pdf/renderer/lib/react-pdf.browser";
import type { PDF_DEFAULT_TEMPLATE_STYLES } from ".";

export function InvoiceFooter({
  invoiceData,
  styles,
}: {
  invoiceData: InvoiceData;
  styles: typeof PDF_DEFAULT_TEMPLATE_STYLES;
}) {
  const language = invoiceData.language;
  const t = INVOICE_PDF_TRANSLATIONS[language];

  return (
    <View style={styles.footer} fixed>
      <View style={styles.spaceBetween}>
        {/* Invoice number, due amount, and "Created with" footer text intentionally hidden. */}
        <View />
        <Text
          style={[styles.fontSize8]}
          render={({ pageNumber, totalPages }) =>
            `${t.stripe.page} ${pageNumber} ${t.stripe.of} ${totalPages}`
          }
        />
      </View>
    </View>
  );
}
