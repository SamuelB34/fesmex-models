import mongoose, { Schema, model } from "mongoose"

/**
 * SAP B1 Purchase Order header (OPCH / oPurchaseOrders, DocObjectCode 22).
 * Procurement side of the commercial chain — the purchase counterpart of
 * SapOrders. `card_code`/`card_name` reference the SUPPLIER (BP), not a
 * customer. `doc_type` keeps SAP's document classification
 * (dDocument_Items vs dDocument_Service) so service purchases can be
 * told apart from goods purchases. Amounts follow the same system
 * semantics as sales docs: doc_total* are VAT-inclusive, and net is
 * doc_total_sys − vat_sum_sys.
 */
export interface SapPurchaseOrderType {
	doc_entry: number
	doc_num?: number | null
	series?: number | null
	series_string?: string | null
	doc_type?: string | null
	document_subtype?: string | null
	doc_date?: Date | null
	doc_due_date?: Date | null
	tax_date?: Date | null
	doc_time?: number | null
	creation_date?: Date | null
	update_date?: Date | null
	update_time?: number | null
	card_code?: string | null
	card_name?: string | null
	contact_person_code?: number | null
	num_at_card?: string | null
	doc_total?: number | null
	doc_total_fc?: number | null
	doc_total_sys?: number | null
	doc_currency?: string | null
	doc_rate?: number | null
	discount_percent?: number | null
	total_discount?: number | null
	total_discount_fc?: number | null
	total_discount_sc?: number | null
	sales_person_code?: number | null
	vat_sum?: number | null
	vat_sum_fc?: number | null
	vat_sum_sys?: number | null
	cancelled?: string | null
	cancel_status?: string | null
	document_status?: string | null
	confirmed?: string | null
	comments?: string | null
	reference_1?: string | null
	reference_2?: string | null
	journal_memo?: string | null
	project?: string | null
	created_at?: Date
	updated_at?: Date
}

const sapPurchaseOrderSchema = new Schema<SapPurchaseOrderType>(
	{
		doc_entry: { type: Number, required: true, unique: true },
		doc_num: { type: Number, index: true },
		series: { type: Number },
		series_string: { type: String, default: null },
		doc_type: { type: String, default: null },
		document_subtype: { type: String, default: null },
		doc_date: { type: Date, index: true },
		doc_due_date: { type: Date },
		tax_date: { type: Date },
		doc_time: { type: Number },
		creation_date: { type: Date },
		update_date: { type: Date, index: true },
		update_time: { type: Number },
		card_code: { type: String, index: true },
		card_name: { type: String },
		contact_person_code: { type: Number, default: null },
		num_at_card: { type: String, default: null },
		doc_total: { type: Number },
		doc_total_fc: { type: Number },
		doc_total_sys: { type: Number },
		doc_currency: { type: String },
		doc_rate: { type: Number },
		discount_percent: { type: Number, default: null },
		total_discount: { type: Number, default: null },
		total_discount_fc: { type: Number, default: null },
		total_discount_sc: { type: Number, default: null },
		sales_person_code: { type: Number, index: true },
		vat_sum: { type: Number },
		vat_sum_fc: { type: Number, default: null },
		vat_sum_sys: { type: Number, default: null },
		cancelled: { type: String },
		cancel_status: { type: String, default: null },
		document_status: { type: String },
		confirmed: { type: String, default: null },
		comments: { type: String, default: null },
		reference_1: { type: String, default: null },
		reference_2: { type: String, default: null },
		journal_memo: { type: String, default: null },
		project: { type: String, default: null },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
)

sapPurchaseOrderSchema.index(
	{ doc_date: 1, doc_num: 1 },
	{ name: "sap_purchase_orders_doc_date_doc_num" }
)

sapPurchaseOrderSchema.index(
	{ document_status: 1, cancelled: 1 },
	{ name: "sap_purchase_orders_document_status_cancelled" }
)

export default mongoose.models.SapPurchaseOrder ||
	model<SapPurchaseOrderType>(
		"SapPurchaseOrder",
		sapPurchaseOrderSchema,
		"sap_purchase_orders"
	)
