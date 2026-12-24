import * as z from "zod"

// Đúng bảng lỗi trong docs/API_CONTRACT.md. Contract đổi thì sửa ở đây.
const errorBodySchema = z.object({
  statusCode: z.int(),
  errorCode: z.enum([
    "validation_failed",
    "missing_credentials",
    "invalid_token",
    "invalid_credentials",
    "refresh_token_invalid",
    "refresh_token_expired",
    "refresh_token_reused",
    "forbidden",
    "not_found",
    "conflict",
    "rate_limited",
    "internal_error",
  ]),
  message: z.string(),
  fieldErrors: z
    .array(z.object({ field: z.string(), message: z.string() }))
    .optional(),
  requestId: z.string(),
})

export type ApiErrorBody = z.infer<typeof errorBodySchema>

/** Lỗi API theo contract. Rẽ nhánh theo `errorCode`, không theo `message`. */
export class ApiError extends Error {
  readonly body: ApiErrorBody

  constructor(body: ApiErrorBody) {
    super(body.message)
    this.name = "ApiError"
    this.body = body
  }

  get statusCode() {
    return this.body.statusCode
  }

  get errorCode() {
    return this.body.errorCode
  }

  get fieldErrors() {
    return this.body.fieldErrors ?? []
  }

  get requestId() {
    return this.body.requestId
  }
}

/**
 * Đọc response theo contract: lỗi thì ném `ApiError`, thành công thì validate
 * bằng `schema`. Endpoint trả 204 dùng `z.undefined()`.
 */
export async function readResponse<T>(
  response: Response,
  schema: z.ZodType<T>
): Promise<T> {
  const body = await readBody(response)
  if (!response.ok) {
    throw new ApiError(parseContract(errorBodySchema, body, response))
  }
  return parseContract(schema, body, response)
}

async function readBody(response: Response): Promise<unknown> {
  const text = await response.text()
  if (text === "") return undefined
  try {
    return JSON.parse(text)
  } catch {
    // Không phải JSON (ví dụ trang lỗi HTML): để schema báo sai contract.
    return text
  }
}

function parseContract<T>(
  schema: z.ZodType<T>,
  body: unknown,
  response: Response
): T {
  const result = schema.safeParse(body)
  if (!result.success) {
    throw new Error(
      `Phản hồi không đúng contract (${response.status} ${response.url}):\n${z.prettifyError(result.error)}`
    )
  }
  return result.data
}
