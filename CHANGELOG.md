# Changelog
## v9.0.19
- Add optional `client_request_token` to the request for canvas creation.
- Convert query and path parameters to follow snake_case.
- Remove deprecated schemas.
- Split `tags` into `user_tags` and `system_tags`.
- Normalize autocomplete & suggest response schema with other services.
- Add `/api/v1/ping` endpoint for connection testing.
- Migrate to `canvas_id` to lower _id_ confusion.
- Migrate to flexible `canvas_id`/`tags` list query parameters.

## v8.0.18
- Add `@type` fields to all schemas to enable discovery.
- Nest schema structures to preserve `@type` values.
- Mark _optional_ schema values for HTTP requests that typically do not include a _body_.
- Rename `*RequestSchema` to `*BodySchema` to add `*QuerySchema` and `*ParamsSchema`.

## v7.1.17
- Add `id` _ZOD_ metadata for schemas.

## v7.0.16
- Split schema definitions to separate Schema suffix to resolve vsCode and tooling confusion.

## v6.0.15
- Rename exports `CanvasDaemon` to `CanvasDb`.
- Update import to `@dsbunny/capdb-schema`.
- Drop `@dsbunny/sequential-task`, internal schema moved to internal package.
- Bump to `zod@4.3.6`.

## v5.1.14
- Add new schema for task inspection.
- Add dependency on `@dsbunny/sequential-task`.

## v5.0.13
- Add new composite `CanvasDaemonRequest` and `CanvasDaemonResponse` for public API.
- Migrate to `@dsbunny/error-schema` and `@dsbunny/webhook-schema`.
- New internal schema for WebHook tasks.

## v4.0.12
- Extend _suggestions_ with canvas ID in responses.

## v3.0.11
- Rename `UpdateCanvasRequest` to `PatchCanvasRequest` and set a limit of 50 operations.

## v2.3.10
- Add API for name availability.

## v2.2.9
- Bump to `zod@4.1.11`.
- Move Zod to `peerDependencies` so users can bring their own Zod.

## v2.1.8
- Add API endpoint schemas.

## v2.0.7
- Add limits to array sizes, minimum 1 tag and viewport.

## v2.0.6
- Bump to `zod@next` with `zod/v4` imports.

## v2.0.5
- Bump to `zod@4.0.0-beta`.

## v2.0.4
- Rename `fps` to `frame_rate` for consistency.

## v1.0.3
- Add `name` and `tags` to the `Canvas`, enabling search and filter.

## v1.0.2
- Remove `viewport_id` as a schema simplification.
- Replace `CanvasCapability` with upstream `CapabilityBase`.

## v1.0.1
- Add `CanvasRegistration` as response to registering a _canvas_ definition.

## v1.0.0
- Initial release.
