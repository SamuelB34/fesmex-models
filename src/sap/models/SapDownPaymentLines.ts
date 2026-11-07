import mongoose, { Schema, model } from "mongoose"

/**
 * SAP B1 DownPayments line (DPI1). Same convention as the other
 * synced document lines: raw SAP base references plus derived refs
 * for the directly verifiable origins (Order 17, Invoice 13,
 * Delivery 15).
 */
export interface SapDownPaymentLineType {
	doc_entry: number
	line_num: number
	item_code?: string | null
	item_description?: string | null
	quantity?: number | null
	ship_date?: Date | null
	price?: number | null
	discount_percent?: number | null
	line_total?: number | null
	row_total_fc?: number | null
	currency?: string | null
	rate?: number | null
	sales_person_code?: number | null
	warehouse_code?: string | null
	line_status?: string | null
	base_type?: number | null
	base_entry?: number | null
	base_line?: number | null
	order_doc_entry?: number | null
	order_line_num?: number | null
	invoice_doc_entry?: number | null
	invoice_line_num?: number | null
	delivery_doc_entry?: number | null
	delivery_line_num?: number | null
	created_at?: Date
	updated_at?: Date
}

const sapDownPaymentLineSchema = new Schema<SapDownPaymentLineType>(
	{
		doc_entry: { type: Number, required: true },
		line_num: { type: Number, required: true },
		item_code: { type: String, index: true },
		item_description: { type: String },
		quantity: { type: Number },
		ship_date: { type: Date, index: true },
		price: { type: Number },
		discount_percent: { type: Number },
		line_total: { type: Number },
		row_total_fc: { type: Number },
		currency: { type: String },
		rate: { type: Number },
		sales_person_code: { type: Number, index: true },
		warehouse_code: { type: String, index: true },
		line_status: { type: String },
		base_type: { type: Number },
		base_entry: { type: Number },
		base_line: { type: Number },
		order_doc_entry: { type: Number },
		order_line_num: { type: Number },
		invoice_doc_entry: { type: Number },
		invoice_line_num: { type: Number },
		delivery_doc_entry: { type: Number },
		delivery_line_num: { type: Number },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
)

sapDownPaymentLineSchema.index(
	{ doc_entry: 1, line_num: 1 },
	{ name: "sap_down_payment_lines_doc_entry_line_num_unique", unique: true },
)

sapDownPaymentLineSchema.index(
	{ order_doc_entry: 1, order_line_num: 1 },
	{ name: "sap_down_payment_lines_order_doc_entry_line_num" },
)

sapDownPaymentLineSchema.index(
	{ invoice_doc_entry: 1, invoice_line_num: 1 },
	{ name: "sap_down_payment_lines_invoice_doc_entry_line_num" },
)

export default mongoose.models.SapDownPaymentLine ||
	model<SapDownPaymentLineType>(
		"SapDownPaymentLine",
		sapDownPaymentLineSchema,
		"sap_down_payment_lines",
	)
