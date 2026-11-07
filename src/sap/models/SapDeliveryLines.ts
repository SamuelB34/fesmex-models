import mongoose, { Schema, model } from "mongoose"

/**
 * SAP B1 DeliveryNotes line (DLN1). Keeps the raw SAP base references
 * (base_type/base_entry/base_line) plus derived references that are
 * directly verifiable from them: a line based on an Order
 * (BaseType = 17) exposes order_doc_entry/order_line_num. Lines based
 * on other document types keep null derived refs — the raw base_*
 * triple always preserves what SAP returned.
 */
export interface SapDeliveryLineType {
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
	gross_profit?: number | null
	sales_person_code?: number | null
	warehouse_code?: string | null
	line_status?: string | null
	remaining_open_quantity?: number | null
	base_type?: number | null
	base_entry?: number | null
	base_line?: number | null
	order_doc_entry?: number | null
	order_line_num?: number | null
	created_at?: Date
	updated_at?: Date
}

const sapDeliveryLineSchema = new Schema<SapDeliveryLineType>(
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
		gross_profit: { type: Number },
		sales_person_code: { type: Number, index: true },
		warehouse_code: { type: String, index: true },
		line_status: { type: String },
		remaining_open_quantity: { type: Number },
		base_type: { type: Number },
		base_entry: { type: Number },
		base_line: { type: Number },
		order_doc_entry: { type: Number },
		order_line_num: { type: Number },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
)

sapDeliveryLineSchema.index(
	{ doc_entry: 1, line_num: 1 },
	{ name: "sap_delivery_lines_doc_entry_line_num_unique", unique: true },
)

sapDeliveryLineSchema.index(
	{ order_doc_entry: 1, order_line_num: 1 },
	{ name: "sap_delivery_lines_order_doc_entry_line_num" },
)

sapDeliveryLineSchema.index(
	{ base_type: 1, base_entry: 1 },
	{ name: "sap_delivery_lines_base_type_base_entry" },
)

export default mongoose.models.SapDeliveryLine ||
	model<SapDeliveryLineType>(
		"SapDeliveryLine",
		sapDeliveryLineSchema,
		"sap_delivery_lines",
	)
