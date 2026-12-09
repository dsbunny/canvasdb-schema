// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab
//
// `@type` field is optional for requests with no other required fields.
//
// Query and path parameters together with schema fields all follow snake_case
// convention for consistency with the API design.
//
// Schema and type names follow PascalCase convention for consistency with the
// API design.

import * as z from "zod";
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
import { ErrorResponseSchema } from "@dsbunny/error-schema";
import { JsonPatchOperationSchema } from "@dsbunny/patch-schema";
import {
	CanvasSchema,
	CanvasBaseSchema,
	CanvasRegistrationSchema,
} from "./canvas.schema.js";

export const CanvasDbPingResponseSchema = z.object({
	ping: z.literal('pong'),
	timestamp: z.iso.datetime(),
}).register(dsbunnyRegistry, {
	id: 'CanvasDbPingResponseSchema',
	description: 'CanvasDB ping response schema',
});
export type CanvasDbPingResponse = z.infer<typeof CanvasDbPingResponseSchema>;

// #region Canvases
const commaSeparatedStrings = z.codec(
	z.union([z.string(), z.array(z.string())]),
	z.array(z.string()),
	{
		decode: value => (Array.isArray(value) ? value : [value])
			.flatMap(item => item.split(',').map(part => part.trim()).filter(Boolean)),
		encode: value => value,
	},
);

export const ListCanvasesQuerySchema = z.object({
	canvas_type: z.string().optional(),
	viewport_range: z.string().optional(),
	sort_by: z.string().optional(),
	sort_dir: z.string().optional(),
	max_results: z.string().optional(),
	next_token: z.string().optional(),
	q: z.string().optional(),
	canvas_id: commaSeparatedStrings.optional(),
	tags: commaSeparatedStrings.optional(),
}).register(dsbunnyRegistry, {
	id: 'ListCanvasesQuerySchema',
	description: 'List canvases query schema',
});
export type ListCanvasesQuery = z.infer<typeof ListCanvasesQuerySchema>;

export const GetCanvasSuggestionsQuerySchema = z.object({
	q: z.string().optional(),
}).register(dsbunnyRegistry, {
	id: 'GetCanvasSuggestionsQuerySchema',
	description: 'Get canvas suggestions query schema',
});
export type GetCanvasSuggestionsQuery = z.infer<typeof GetCanvasSuggestionsQuerySchema>;

export const GetCanvasAvailabilityQuerySchema = z.object({
	name: z.string(),
}).register(dsbunnyRegistry, {
	id: 'GetCanvasAvailabilityQuerySchema',
	description: 'Get canvas availability query schema',
});
export type GetCanvasAvailabilityQuery = z.infer<typeof GetCanvasAvailabilityQuerySchema>;

export const CanvasIdParamsSchema = z.object({
	canvas_id: z.string(),
}).register(dsbunnyRegistry, {
	id: 'CanvasIdParamsSchema',
	description: 'Canvas ID path parameter schema',
});
export type CanvasIdParams = z.infer<typeof CanvasIdParamsSchema>;

export const ListCanvasesResponseSchema = z.object({
	'@type': z.literal('ListCanvasesResponse')
		.describe('Type of the list canvases response'),
	canvases: z.array(CanvasSchema),
	next_token: z.string().nullable(),
}).register(dsbunnyRegistry, {
	id: 'ListCanvasesResponseSchema',
	description: 'List canvases response schema',
});
export type ListCanvasesResponse = z.infer<typeof ListCanvasesResponseSchema>;

export const GetCanvasSuggestionsResponseSchema = z.object({
	'@type': z.literal('GetCanvasSuggestionsResponse').optional()
		.describe('Type of the get canvas suggestions response'),
	c: z.string()
		.describe('Canvas name or tag auto-complete for given prefix'),
	s: z.array(z.string())
		.describe('Canvas name and tag suggestions for given input'),
}).register(dsbunnyRegistry, {
	id: 'GetCanvasSuggestionsResponseSchema',
	description: 'Get canvas suggestions response schema',
});
export type GetCanvasSuggestionsResponse = z.infer<typeof GetCanvasSuggestionsResponseSchema>;

export const GetCanvasAvailabilityResponseSchema = z.object({
	'@type': z.literal('GetCanvasAvailabilityResponse')
		.describe('Type of the get canvas availability response'),
	is_available: z.boolean()
		.describe('Indicates if the canvas name is available'),
}).register(dsbunnyRegistry, {
	id: 'GetCanvasAvailabilityResponseSchema',
	description: 'Get canvas availability response schema',
});
export type GetCanvasAvailabilityResponse = z.infer<typeof GetCanvasAvailabilityResponseSchema>;

export const CreateCanvasBodySchema = z.object({
	'@type': z.literal('CreateCanvasBody')
		.describe('Type of the create canvas body'),
	client_request_token: z.string().max(64).optional()
		.describe('Client request token for short-term idempotency.'),
	canvas_data: CanvasBaseSchema
		.describe('Data of the canvas to be created'),
}).register(dsbunnyRegistry, {
	id: 'CreateCanvasBodySchema',
	description: 'Create canvas body schema',
});
export type CreateCanvasBody = z.infer<typeof CreateCanvasBodySchema>;

export const CreateCanvasResponseSchema = z.object({
	'@type': z.literal('CreateCanvasResponse')
		.describe('Type of the create canvas response'),
	canvas_registration: CanvasRegistrationSchema
		.describe('Registration data of the created canvas'),
}).register(dsbunnyRegistry, {
	id: 'CreateCanvasResponseSchema',
	description: 'Create canvas response schema',
});
export type CreateCanvasResponse = z.infer<typeof CreateCanvasResponseSchema>;

export const GetCanvasResponseSchema = z.object({
	'@type': z.literal('GetCanvasResponse')
		.describe('Type of the get canvas response'),
	canvas: CanvasSchema
		.describe('Data of the retrieved canvas'),
}).register(dsbunnyRegistry, {
	id: 'GetCanvasResponseSchema',
	description: 'Get canvas response schema',
});
export type GetCanvasResponse = z.infer<typeof GetCanvasResponseSchema>;

export const DeleteCanvasResponseSchema = z.object({
	'@type': z.literal('DeleteCanvasResponse')
		.describe('Type of the delete canvas response'),
}).register(dsbunnyRegistry, {
	id: 'DeleteCanvasResponseSchema',
	description: 'Delete canvas response schema',
});
export type DeleteCanvasResponse = z.infer<typeof DeleteCanvasResponseSchema>;

/**
 * @internal Pending UI design for recover canvas request.
 */
export const RecoverCanvasResponseSchema = z.object({
	'@type': z.literal('RecoverCanvasResponse')
		.describe('Type of the recover canvas response'),
	canvas: CanvasSchema
		.describe('Data of the recovered canvas'),
}).register(dsbunnyRegistry, {
	id: 'RecoverCanvasResponseSchema',
	description: 'Recover canvas response schema',
});
export type RecoverCanvasResponse = z.infer<typeof RecoverCanvasResponseSchema>;

export const PatchCanvasBodySchema = z.object({
	'@type': z.literal('PatchCanvasBody'),
	patch_operations: z.array(JsonPatchOperationSchema).max(50),
}).register(dsbunnyRegistry, {
	id: 'PatchCanvasBodySchema',
	description: 'Patch canvas body schema',
});
export type PatchCanvasBody = z.infer<typeof PatchCanvasBodySchema>;

export const PatchCanvasResponseSchema = z.object({
	'@type': z.literal('PatchCanvasResponse')
		.describe('Type of the patch canvas response'),
	canvas: CanvasSchema
		.describe('Data of the patched canvas'),
}).register(dsbunnyRegistry, {
	id: 'PatchCanvasResponseSchema',
	description: 'Patch canvas response schema',
});
export type PatchCanvasResponse = z.infer<typeof PatchCanvasResponseSchema>;
// #endregion

// #region API
export const CanvasDbBodySchema = z.union([
	CreateCanvasBodySchema,
	PatchCanvasBodySchema,
]).register(dsbunnyRegistry, {
	id: 'CanvasDbBodySchema',
	description: 'CanvasDB body schema',
});
export type CanvasDbBody = z.infer<typeof CanvasDbBodySchema>;

export const CanvasDbResponseSchema = z.union([
	ListCanvasesResponseSchema,
	GetCanvasSuggestionsResponseSchema,
	GetCanvasAvailabilityResponseSchema,
	CreateCanvasResponseSchema,
	GetCanvasResponseSchema,
	DeleteCanvasResponseSchema,
	RecoverCanvasResponseSchema,
	PatchCanvasResponseSchema,
	ErrorResponseSchema,
]).register(dsbunnyRegistry, {
	id: 'CanvasDbResponseSchema',
	description: 'CanvasDB response schema',
});
export type CanvasDbResponse = z.infer<typeof CanvasDbResponseSchema>;
// #endregion
