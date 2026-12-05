// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab

import * as z from "zod";
import { dsbunnyRegistry } from '@dsbunny/zod-registry';
import { CapabilitySchema } from "@dsbunny/capdb-schema";

export const ViewportSchema = z.object({
	'@type': z.literal('Viewport')
		.describe('Type of the viewport'),
	reference_id: z.string()
		.describe('The reference ID of the viewport'),
	x: z.number().int()
		.describe('The X coordinate of the viewport'),
	y: z.number().int()
		.describe('The Y coordinate of the viewport'),
	width: z.number().int()
		.describe('The width of the viewport'),
	height: z.number().int()
		.describe('The height of the viewport'),
}).register(dsbunnyRegistry, {
	id: 'ViewportSchema',
	description: 'The viewport',
});
export type Viewport = z.infer<typeof ViewportSchema>;

export const CanvasBaseSchema = z.object({
	'@type': z.literal('CanvasBase')
		.describe('Type of the canvas base'),
	name: z.string()
		.describe('A descriptive name for the canvas'),
	user_tags: z.array(z.string().max(64))
		.describe('The user tags of the canvas'),
	system_tags: z.array(z.string().max(64))
		.describe('The system tags of the canvas'),
	width: z.number().int().min(1).max(99999)
		.describe('The width of the canvas'),
	height: z.number().int().min(1).max(99999)
		.describe('The height of the canvas'),
	frame_rate: z.number().int().min(1).max(1000)
		.describe('The maximum frames per second of the canvas'),
	viewports: z.array(ViewportSchema).min(1).max(1000)
		.describe('The viewports of the canvas'),
	capabilities: z.array(CapabilitySchema.shape.data).max(1000)
		.describe('The capabilities of the canvas'),
}).register(dsbunnyRegistry, {
	id: 'CanvasBaseSchema',
	description: 'The base information of the canvas, including name, tags, dimensions, frame rate, viewports, and capabilities',
});
export type CanvasBase = z.infer<typeof CanvasBaseSchema>;

export const CanvasRegistrationSchema = z.object({
	'@type': z.literal('CanvasRegistration')
		.describe('Type of the canvas registration'),
	tenant_id: z.string()
		.describe('The tenant ID of the canvas'),
	canvas_id: z.uuid()
		.describe('The UUID of the canvas'),
	create_timestamp: z.iso.datetime()  // ISO 8601
		.describe('The ISO datetime of the canvas creation'),
}).register(dsbunnyRegistry, {
	id: 'CanvasRegistrationSchema',
	description: 'The registration of the canvas',
});
export type CanvasRegistration = z.infer<typeof CanvasRegistrationSchema>;

export const CanvasMetadataSchema = CanvasRegistrationSchema.extend({
	'@type': z.literal('CanvasMetadata')
		.describe('Type of the canvas metadata'),
	modify_timestamp: z.iso.datetime()
		.describe('The ISO datetime of when the canvas was last modified'),
	is_deleted: z.boolean().default(false)
		.describe('Whether the canvas is deleted'),
	tags: z.array(z.string().max(64))
		.describe('The tags of the canvas'),
}).register(dsbunnyRegistry, {
	id: 'CanvasMetadataSchema',
	description: 'The metadata of the canvas',
});
export type CanvasMetadata = z.infer<typeof CanvasMetadataSchema>;

export const CanvasSchema = CanvasBaseSchema.extend(CanvasMetadataSchema.shape).extend({
	'@type': z.literal('Canvas')
		.describe('Type of the canvas'),
}).register(dsbunnyRegistry, {
	id: 'CanvasSchema',
	description: 'The complete schema of the canvas, including base information and metadata',
});
export type Canvas = z.infer<typeof CanvasSchema>;
