import mongoose, { Schema, model } from "mongoose"

/**
 * One application row of an IncomingPayments document (SAP RCT2 /
 * PaymentInvoices): which receivable document the payment settles and
 * for how much. `invoice_doc_entry` is the applied document's DocEntry —
 * despite the name it can reference any receivable object type
 * (invoice, credit note, down payment); `invoice_type` keeps the raw
 * SAP object type so consumers can distinguish them.
 *
 * Stored as its own collection (not embedded in the payment) because
 * the sales view needs both directions: payment → applied documents
 * (payment_doc_entry) and document → payments (invoice_doc_entry).
 */
export interface SapPaymentInvoiceType {
	payment_doc_entry: number
	line_num: number
	invoice_doc_entry?: number | null
	invoice_type?: number | null
	invoice_doc_line?: number | null
	doc_num?: number | null
	sum_applied?: number | null
	applied_fc?: number | null
	applied_sys?: number | null
	installment_id?: number | null
	created_at?: Date
	updated_at?: Date
}

const sapPaymentInvoiceSchema = new Schema<SapPaymentInvoiceType>(
	{
		payment_doc_entry: { type: Number, required: true },
		line_num: { type: Number, required: true },
		invoice_doc_entry: { type: Number, index: true },
		invoice_type: { type: Number },
		invoice_doc_line: { type: Number },
		doc_num: { type: Number },
		sum_applied: { type: Number },
		applied_fc: { type: Number },
		applied_sys: { type: Number },
		installment_id: { type: Number },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
)

sapPaymentInvoiceSchema.index(
	{ payment_doc_entry: 1, line_num: 1 },
	{
		name: "sap_payment_invoices_payment_doc_entry_line_num_unique",
		unique: true,
	},
)

sapPaymentInvoiceSchema.index(
	{ invoice_doc_entry: 1, invoice_type: 1 },
	{ name: "sap_payment_invoices_invoice_doc_entry_type" },
)

export default mongoose.models.SapPaymentInvoice ||
	model<SapPaymentInvoiceType>(
		"SapPaymentInvoice",
		sapPaymentInvoiceSchema,
		"sap_payment_invoices",
	)
