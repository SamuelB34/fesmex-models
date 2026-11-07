import mongoose, { Schema, model } from "mongoose"

/**
 * Open receivable item (partida por cobrar) — one row per accounting
 * journal-entry line on customer control accounts, derived from
 * OJDT/JDT1 through a tenant-defined SQL query executed via the
 * Service Layer SQLQueries endpoint.
 *
 * IMPORTANT — semantics:
 * - `trans_id` is the SAP journal-entry DocEntry (OJDT), which equals
 *   the originating marketing document's DocEntry for invoices and
 *   credit notes; `trans_type` keeps the SAP transaction type so
 *   consumers can tell them apart.
 * - `balance`/`debit`/`credit` are the SAP-reported amounts in the
 *   company (local) currency; `*_fc` variants are populated only when
 *   the source query provides foreign-currency columns.
 * - This is a snapshot produced by the named query — it is NOT a
 *   `DocTotal − PaidToDate` derivation and has not been reconciled
 *   against SAP reports yet.
 * - `source_query` records which tenant query produced the row.
 */
export interface SapOpenItemType {
	trans_id: number
	line_id: number
	account?: string | null
	card_code?: string | null
	short_name?: string | null
	trans_type?: number | null
	debit?: number | null
	credit?: number | null
	balance?: number | null
	debit_fc?: number | null
	credit_fc?: number | null
	balance_fc?: number | null
	currency?: string | null
	doc_date?: Date | null
	due_date?: Date | null
	ref1?: string | null
	ref2?: string | null
	project?: string | null
	source_query?: string | null
	created_at?: Date
	updated_at?: Date
}

const sapOpenItemSchema = new Schema<SapOpenItemType>(
	{
		trans_id: { type: Number, required: true },
		line_id: { type: Number, required: true },
		account: { type: String, index: true },
		card_code: { type: String, index: true },
		short_name: { type: String },
		trans_type: { type: Number, index: true },
		debit: { type: Number },
		credit: { type: Number },
		balance: { type: Number },
		debit_fc: { type: Number },
		credit_fc: { type: Number },
		balance_fc: { type: Number },
		currency: { type: String },
		doc_date: { type: Date, index: true },
		due_date: { type: Date, index: true },
		ref1: { type: String },
		ref2: { type: String },
		project: { type: String },
		source_query: { type: String },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
)

sapOpenItemSchema.index(
	{ trans_id: 1, line_id: 1 },
	{ name: "sap_open_items_trans_id_line_id_unique", unique: true },
)

sapOpenItemSchema.index(
	{ card_code: 1, due_date: 1 },
	{ name: "sap_open_items_card_code_due_date" },
)

export default mongoose.models.SapOpenItem ||
	model<SapOpenItemType>("SapOpenItem", sapOpenItemSchema, "sap_open_items")
