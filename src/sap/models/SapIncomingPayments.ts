import mongoose, { Schema, model } from "mongoose"

/**
 * SAP B1 IncomingPayments header (ORCT) — a payment received from a
 * customer. Raw SAP values — no currency conversion. The payment means
 * breakdown (cash/check/transfer/credit sums) is kept because it is the
 * only split SAP exposes on the header; per-instrument detail lives in
 * sibling collections (PaymentChecks, PaymentCreditCards, …) that are
 * not synced.
 */
export interface SapIncomingPaymentType {
	doc_entry: number
	doc_num?: number | null
	series?: number | null
	series_string?: string | null
	doc_date?: Date | null
	tax_date?: Date | null
	doc_due_date?: Date | null
	doc_time?: number | null
	update_date?: Date | null
	update_time?: number | null
	card_code?: string | null
	card_name?: string | null
	contact_person_code?: number | null
	num_at_card?: string | null
	sales_person_code?: number | null
	documents_owner?: number | null
	doc_currency?: string | null
	doc_rate?: number | null
	doc_total?: number | null
	doc_total_fc?: number | null
	doc_total_sys?: number | null
	cash_sum?: number | null
	check_sum?: number | null
	transfer_sum?: number | null
	credit_sum?: number | null
	cancelled?: string | null
	document_status?: string | null
	reference_1?: string | null
	reference_2?: string | null
	comments?: string | null
	created_at?: Date
	updated_at?: Date
}

const sapIncomingPaymentSchema = new Schema<SapIncomingPaymentType>(
	{
		doc_entry: { type: Number, required: true, unique: true },
		doc_num: { type: Number, index: true },
		series: { type: Number },
		series_string: { type: String, default: null },
		doc_date: { type: Date, index: true },
		tax_date: { type: Date },
		doc_due_date: { type: Date },
		doc_time: { type: Number },
		update_date: { type: Date, index: true },
		update_time: { type: Number },
		card_code: { type: String, index: true },
		card_name: { type: String },
		contact_person_code: { type: Number, default: null },
		num_at_card: { type: String, default: null },
		sales_person_code: { type: Number, index: true },
		documents_owner: { type: Number, default: null },
		doc_currency: { type: String },
		doc_rate: { type: Number },
		doc_total: { type: Number },
		doc_total_fc: { type: Number },
		doc_total_sys: { type: Number },
		cash_sum: { type: Number },
		check_sum: { type: Number },
		transfer_sum: { type: Number },
		credit_sum: { type: Number },
		cancelled: { type: String },
		document_status: { type: String },
		reference_1: { type: String, default: null },
		reference_2: { type: String, default: null },
		comments: { type: String, default: null },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
)

sapIncomingPaymentSchema.index(
	{ document_status: 1, cancelled: 1 },
	{ name: "sap_incoming_payments_document_status_cancelled" },
)

export default mongoose.models.SapIncomingPayment ||
	model<SapIncomingPaymentType>(
		"SapIncomingPayment",
		sapIncomingPaymentSchema,
		"sap_incoming_payments",
	)
