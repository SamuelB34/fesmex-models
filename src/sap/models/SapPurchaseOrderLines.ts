import mongoose, { Schema, model } from "mongoose"

/**
 * SAP B1 Purchase Order line (POR1 / PurchaseOrders/DocumentLines).
 * Unlike sales-order lines, POR1 exposes RowTotalSC — line amounts are
 * already in system currency (USD), so no proration is needed.
 * `item_code` joins to articles.article_number for brand resolution at
 * query time; lines without item_code (service/free-text rows) keep
 * null and are excluded from brand reports.
 * base_type/base_entry/base_line keep the raw SAP references to the
 * source document the line was copied from (e.g. a purchase request).
 */
export interface SapPurchaseOrderLineType {
	doc_entry: number
	line_num: number
	item_code?: string | null
	item_description?: string | null
	quantity?: number | null
	ship_date?: Date | null
	price?: number | null
	unit_price?: number | null
	discount_percent?: number | null
	line_total?: number | null
	row_total_fc?: number | null
	row_total_sc?: number | null
	currency?: string | null
	rate?: number | null
	tax_code?: string | null
	tax_percentage_per_row?: number | null
	tax_total?: number | null
	price_after_vat?: number | null
	gross_profit?: number | null
	sales_person_code?: number | null
	warehouse_code?: string | null
	project_code?: string | null
	costing_code?: string | null
	line_status?: string | null
	remaining_open_quantity?: number | null
	actual_delivery_date?: Date | null
	base_type?: number | null
	base_entry?: number | null
	base_line?: number | null
	created_at?: Date
	updated_at?: Date
}

const sapPurchaseOrderLineSchema = new Schema<SapPurchaseOrderLineType>(
	{
		doc_entry: { type: Number, required: true },
		line_num: { type: Number, required: true },
		item_code: { type: String, index: true },
		item_description: { type: String },
		quantity: { type: Number },
		ship_date: { type: Date, index: true },
		price: { type: Number },
		unit_price: { type: Number, default: null },
		discount_percent: { type: Number },
		line_total: { type: Number },
		row_total_fc: { type: Number },
		row_total_sc: { type: Number },
		currency: { type: String },
		rate: { type: Number },
		tax_code: { type: String, default: null },
		tax_percentage_per_row: { type: Number, default: null },
		tax_total: { type: Number, default: null },
		price_after_vat: { type: Number, default: null },
		gross_profit: { type: Number, default: null },
		sales_person_code: { type: Number, index: true },
		warehouse_code: { type: String, index: true },
		project_code: { type: String, default: null },
		costing_code: { type: String, default: null },
		line_status: { type: String },
		remaining_open_quantity: { type: Number },
		actual_delivery_date: { type: Date },
		base_type: { type: Number, default: null },
		base_entry: { type: Number, default: null },
		base_line: { type: Number, default: null },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
)

sapPurchaseOrderLineSchema.index(
	{ doc_entry: 1, line_num: 1 },
	{
		name: "sap_purchase_order_lines_doc_entry_line_num_unique",
		unique: true,
	}
)

sapPurchaseOrderLineSchema.index(
	{ line_status: 1, remaining_open_quantity: 1 },
	{ name: "sap_purchase_order_lines_line_status_remaining_open" }
)

export default mongoose.models.SapPurchaseOrderLine ||
	model<SapPurchaseOrderLineType>(
		"SapPurchaseOrderLine",
		sapPurchaseOrderLineSchema,
		"sap_purchase_order_lines"
	)
