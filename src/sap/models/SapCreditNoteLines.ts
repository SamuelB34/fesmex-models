import mongoose, { Schema, model } from "mongoose"

/**
 * SAP B1 CreditNotes line (RIN1). Keeps raw SAP base references plus
 * derived references that are directly verifiable from them:
 * BaseType 13 → originating Invoice, 15 → Delivery, 17 → Sales Order.
 * A credit note can therefore be traced back to the commercial chain
 * invoice → delivery → order by line.
 */
export interface SapCreditNoteLineType {
	doc_entry: number
	line_num: number
	item_code?: string | null
	item_description?: string | null
	quantity?: number | null
	ship_date?: Date | null
	price?: number | null
	unit_price?: number | null
	discount_percent?: number | null
	currency?: string | null
	rate?: number | null
	line_total?: number | null
	row_total_fc?: number | null
	row_total_sc?: number | null
	tax_code?: string | null
	tax_total?: number | null
	price_after_vat?: number | null
	gross_total?: number | null
	gross_total_fc?: number | null
	gross_total_sc?: number | null
	gross_profit?: number | null
	gross_profit_fc?: number | null
	gross_profit_sc?: number | null
	sales_person_code?: number | null
	warehouse_code?: string | null
	line_status?: string | null
	remaining_open_quantity?: number | null
	actual_delivery_date?: Date | null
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

const sapCreditNoteLineSchema = new Schema<SapCreditNoteLineType>(
	{
		doc_entry: { type: Number, required: true },
		line_num: { type: Number, required: true },
		item_code: { type: String, index: true },
		item_description: { type: String },
		quantity: { type: Number },
		ship_date: { type: Date, index: true },
		price: { type: Number },
		unit_price: { type: Number },
		discount_percent: { type: Number },
		currency: { type: String },
		rate: { type: Number },
		line_total: { type: Number },
		row_total_fc: { type: Number },
		row_total_sc: { type: Number },
		tax_code: { type: String },
		tax_total: { type: Number },
		price_after_vat: { type: Number },
		gross_total: { type: Number },
		gross_total_fc: { type: Number },
		gross_total_sc: { type: Number },
		gross_profit: { type: Number },
		gross_profit_fc: { type: Number },
		gross_profit_sc: { type: Number },
		sales_person_code: { type: Number, index: true },
		warehouse_code: { type: String, index: true },
		line_status: { type: String },
		remaining_open_quantity: { type: Number },
		actual_delivery_date: { type: Date },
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

sapCreditNoteLineSchema.index(
	{ doc_entry: 1, line_num: 1 },
	{ name: "sap_credit_note_lines_doc_entry_line_num_unique", unique: true },
)

sapCreditNoteLineSchema.index(
	{ order_doc_entry: 1, order_line_num: 1 },
	{ name: "sap_credit_note_lines_order_doc_entry_line_num" },
)

sapCreditNoteLineSchema.index(
	{ invoice_doc_entry: 1, invoice_line_num: 1 },
	{ name: "sap_credit_note_lines_invoice_doc_entry_line_num" },
)

sapCreditNoteLineSchema.index(
	{ delivery_doc_entry: 1, delivery_line_num: 1 },
	{ name: "sap_credit_note_lines_delivery_doc_entry_line_num" },
)

sapCreditNoteLineSchema.index(
	{ base_type: 1, base_entry: 1 },
	{ name: "sap_credit_note_lines_base_type_base_entry" },
)

export default mongoose.models.SapCreditNoteLine ||
	model<SapCreditNoteLineType>(
		"SapCreditNoteLine",
		sapCreditNoteLineSchema,
		"sap_credit_note_lines",
	)
