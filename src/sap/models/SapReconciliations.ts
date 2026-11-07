import mongoose, { Schema, SchemaTypes, model } from "mongoose"

/**
 * Internal reconciliation row (SAP OITR/ITR1) — one row of a
 * reconciliation event pairing receivable documents (invoices,
 * credit notes, down payments, incoming payments) inside SAP.
 *
 * Identity is the ITR1 natural key `(recon_num, line_seq)` — one
 * reconciliation (ReconNum) has many rows (LineSeq). `trans_id` +
 * `trans_row_id` point at the reconciled JDT1 journal line and are
 * REFERENCE fields, not the row identity: the same journal line can
 * take part in several reconciliations over time, so keying by it
 * would silently drop events.
 *
 * Populated only when the tenant exposes a named SQL query for it via
 * the Service Layer SQLQueries endpoint. Expected query columns
 * (alias as needed): ReconNum, LineSeq, TransId, TransRowId,
 * SrcObjTyp, SrcObjAbs, Account, ShortName, IsCredit, ReconSum,
 * ReconSumFC, ReconSumSC, CashDisSum, ReconDate, ReconType,
 * Cancelled. Anything unmapped lands in `extra`.
 */
export interface SapReconciliationType {
	recon_num: number
	line_seq: number
	trans_id?: number | null
	trans_row_id?: number | null
	src_obj_type?: number | null
	src_obj_abs?: number | null
	account?: string | null
	short_name?: string | null
	is_credit?: string | null
	recon_sum?: number | null
	recon_sum_fc?: number | null
	recon_sum_sc?: number | null
	cash_dis_sum?: number | null
	recon_date?: Date | null
	recon_type?: number | null
	cancelled?: string | null
	extra?: Record<string, unknown> | null
	source_query?: string | null
	created_at?: Date
	updated_at?: Date
}

const sapReconciliationSchema = new Schema<SapReconciliationType>(
	{
		recon_num: { type: Number, required: true },
		line_seq: { type: Number, required: true },
		trans_id: { type: Number },
		trans_row_id: { type: Number },
		src_obj_type: { type: Number },
		src_obj_abs: { type: Number, index: true },
		account: { type: String },
		short_name: { type: String },
		is_credit: { type: String },
		recon_sum: { type: Number },
		recon_sum_fc: { type: Number },
		recon_sum_sc: { type: Number },
		cash_dis_sum: { type: Number },
		recon_date: { type: Date },
		recon_type: { type: Number },
		cancelled: { type: String },
		extra: { type: SchemaTypes.Mixed, default: null },
		source_query: { type: String },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
)

sapReconciliationSchema.index(
	{ recon_num: 1, line_seq: 1 },
	{ name: "sap_reconciliations_recon_num_line_seq_unique", unique: true },
)

sapReconciliationSchema.index(
	{ trans_id: 1, trans_row_id: 1 },
	{ name: "sap_reconciliations_journal_line" },
)

sapReconciliationSchema.index(
	{ src_obj_type: 1, src_obj_abs: 1 },
	{ name: "sap_reconciliations_source_object" },
)

export default mongoose.models.SapReconciliation ||
	model<SapReconciliationType>(
		"SapReconciliation",
		sapReconciliationSchema,
		"sap_reconciliations",
	)
