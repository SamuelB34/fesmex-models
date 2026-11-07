import mongoose, { Schema, model } from "mongoose"

/**
 * SAP B1 DownPayments header (ODPI — down payment invoice). Synced
 * only when the tenant actually uses down-payment invoices for sales;
 * the stage is env-gated until verified. Raw SAP values, no conversion.
 * The applied-to-invoice link lives on the invoice side
 * (DownPaymentsToDraw, currently not selectable in this tenant) so this
 * collection stores the advance document itself, not its application.
 */
export interface SapDownPaymentType {
	doc_entry: number
	doc_num?: number | null
	series?: number | null
	series_string?: string | null
	doc_date?: Date | null
	doc_due_date?: Date | null
	tax_date?: Date | null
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
	vat_sum?: number | null
	vat_sum_fc?: number | null
	vat_sum_sys?: number | null
	discount_percent?: number | null
	total_discount?: number | null
	cancelled?: string | null
	document_status?: string | null
	reference_1?: string | null
	reference_2?: string | null
	comments?: string | null
	created_at?: Date
	updated_at?: Date
}

const sapDownPaymentSchema = new Schema<SapDownPaymentType>(
	{
		doc_entry: { type: Number, required: true, unique: true },
		doc_num: { type: Number, index: true },
		series: { type: Number },
		series_string: { type: String, default: null },
		doc_date: { type: Date, index: true },
		doc_due_date: { type: Date },
		tax_date: { type: Date },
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
		vat_sum: { type: Number },
		vat_sum_fc: { type: Number, default: null },
		vat_sum_sys: { type: Number, default: null },
		discount_percent: { type: Number, default: null },
		total_discount: { type: Number, default: null },
		cancelled: { type: String },
		document_status: { type: String },
		reference_1: { type: String, default: null },
		reference_2: { type: String, default: null },
		comments: { type: String, default: null },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
)

sapDownPaymentSchema.index(
	{ document_status: 1, cancelled: 1 },
	{ name: "sap_down_payments_document_status_cancelled" },
)

export default mongoose.models.SapDownPayment ||
	model<SapDownPaymentType>(
		"SapDownPayment",
		sapDownPaymentSchema,
		"sap_down_payments",
	)
