import mongoose, { Schema, model, SchemaTypes } from "mongoose"

/**
 * Audit record for one stage of a SAP sales-documents sync run
 * (orders, deliveries, invoices, …) — one document per stage per run,
 * written by SapSyncService whether the stage succeeded, failed, or
 * was skipped. Gives the pipeline observability that console logs
 * alone cannot provide and lets operators verify per-stage freshness
 * and retry history.
 */
export type SapSyncRunStatus = "success" | "error" | "skipped"

export interface SapSyncRunType {
	job: string
	stage: string
	trigger?: string | null
	status: SapSyncRunStatus
	window_from?: string | null
	window_to?: string | null
	date_field?: string | null
	stats?: Record<string, unknown> | null
	error?: string | null
	started_at?: Date | null
	finished_at?: Date | null
	duration_ms?: number | null
	created_at?: Date
	updated_at?: Date
}

const sapSyncRunSchema = new Schema<SapSyncRunType>(
	{
		job: { type: String, required: true, index: true },
		stage: { type: String, required: true, index: true },
		trigger: { type: String, default: null },
		status: { type: String, required: true },
		window_from: { type: String, default: null },
		window_to: { type: String, default: null },
		date_field: { type: String, default: null },
		stats: { type: SchemaTypes.Mixed, default: null },
		error: { type: String, default: null },
		started_at: { type: Date },
		finished_at: { type: Date },
		duration_ms: { type: Number },
	},
	{ timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
)

sapSyncRunSchema.index({ started_at: -1 })
sapSyncRunSchema.index({ job: 1, stage: 1, started_at: -1 })

export default mongoose.models.SapSyncRun ||
	model<SapSyncRunType>("SapSyncRun", sapSyncRunSchema, "sap_sync_runs")
