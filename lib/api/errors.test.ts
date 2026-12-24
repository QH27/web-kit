// @vitest-environment node
import { describe, expect, it } from "vitest"
import * as z from "zod"

import { ApiError, readResponse } from "@/lib/api/errors"

const orderSchema = z.object({ id: z.string() })

function json(status: number, body: unknown) {
  return Response.json(body, { status })
}

describe("readResponse", () => {
  it("trả dữ liệu đã validate", async () => {
    await expect(
      readResponse(json(200, { id: "1024" }), orderSchema)
    ).resolves.toEqual({ id: "1024" })
  })

  it("204 không có body thì trả undefined", async () => {
    const response = new Response(null, { status: 204 })
    await expect(readResponse(response, z.undefined())).resolves.toBeUndefined()
  })

  it("lỗi đúng contract thành ApiError", async () => {
    const error = await readResponse(
      json(400, {
        statusCode: 400,
        errorCode: "validation_failed",
        message: "Dữ liệu không hợp lệ",
        fieldErrors: [{ field: "email", message: "Email không đúng định dạng" }],
        requestId: "req-1",
      }),
      orderSchema
    ).catch((error: unknown) => error)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({
      statusCode: 400,
      errorCode: "validation_failed",
      message: "Dữ liệu không hợp lệ",
      fieldErrors: [{ field: "email", message: "Email không đúng định dạng" }],
      requestId: "req-1",
    })
  })

  it.each([
    ["trang lỗi HTML", new Response("<h1>Bad gateway</h1>", { status: 502 })],
    ["errorCode lạ", json(418, { statusCode: 418, errorCode: "teapot" })],
    ["body thành công sai kiểu", json(200, { id: 1024 })],
  ])("%s thì báo sai contract, không phải ApiError", async (_, response) => {
    const error = await readResponse(response, orderSchema).catch(
      (error: unknown) => error
    )

    expect(error).not.toBeInstanceOf(ApiError)
    expect(String(error)).toContain("Phản hồi không đúng contract")
  })
})
