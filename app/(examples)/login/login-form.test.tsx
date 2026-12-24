import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { LoginForm } from "./login-form"

const replace = vi.hoisted(() => vi.fn())
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }))

const api = vi.fn<typeof fetch>()

beforeEach(() => {
  replace.mockReset()
  api.mockReset()
  vi.stubGlobal("fetch", api)
  render(
    <QueryClientProvider client={new QueryClient()}>
      <LoginForm />
    </QueryClientProvider>
  )
})

afterEach(() => vi.unstubAllGlobals())

const email = () => screen.getByLabelText("Email")
const password = () => screen.getByLabelText("Mật khẩu")
const submit = () => screen.getByRole("button", { name: /Đăng nhập$/ })
const alerts = () => screen.getAllByRole("alert").map((el) => el.textContent)

function fillAndSubmit() {
  fireEvent.change(email(), { target: { value: "an@example.com" } })
  fireEvent.change(password(), { target: { value: "mat-khau" } })
  fireEvent.click(submit())
}

function apiError(statusCode: number, body: object) {
  return Response.json(
    { statusCode, requestId: "req-1", ...body },
    { status: statusCode }
  )
}

describe("LoginForm", () => {
  it("thiếu dữ liệu thì báo dưới từng ô, không gọi API", async () => {
    fireEvent.click(submit())

    await waitFor(() => expect(alerts()).toEqual(["Nhập email", "Nhập mật khẩu"]))
    expect(document.activeElement).toBe(email())
    expect(api).not.toHaveBeenCalled()
  })

  it("trong lúc gửi thì khoá nút, xong thì về trang chủ", async () => {
    let respond: (response: Response) => void = () => {}
    api.mockReturnValue(new Promise((resolve) => (respond = resolve)))
    fillAndSubmit()

    await waitFor(() =>
      expect(submit().getAttribute("aria-disabled")).toBe("true")
    )
    fireEvent.click(submit())
    expect(api).toHaveBeenCalledTimes(1)
    expect(api).toHaveBeenCalledWith(
      "/api/auth/login",
      expect.objectContaining({
        method: "POST",
        body: '{"email":"an@example.com","password":"mat-khau"}',
      })
    )
    expect(replace).not.toHaveBeenCalled()

    await act(async () => respond(Response.json({ id: "u1" })))
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/"))
  })

  it("fieldErrors hiện dưới đúng ô, focus vào ô lỗi đầu tiên", async () => {
    api.mockResolvedValue(
      apiError(400, {
        errorCode: "validation_failed",
        message: "Dữ liệu không hợp lệ",
        fieldErrors: [
          { field: "email", message: "Email đã bị khoá" },
          { field: "password", message: "Mật khẩu quá ngắn" },
        ],
      })
    )
    fillAndSubmit()

    await waitFor(() =>
      expect(alerts()).toEqual(["Email đã bị khoá", "Mật khẩu quá ngắn"])
    )
    expect(email().getAttribute("aria-invalid")).toBe("true")
    expect(document.activeElement).toBe(email())
  })

  it("lỗi không gắn với ô nào thì hiện trên đầu form, gửi lại thì mất", async () => {
    api.mockResolvedValueOnce(
      apiError(401, {
        errorCode: "invalid_credentials",
        message: "Email hoặc mật khẩu không đúng",
      })
    )
    fillAndSubmit()

    await waitFor(() =>
      expect(alerts()).toEqual([
        "Chưa đăng nhập đượcEmail hoặc mật khẩu không đúng",
      ])
    )
    expect(replace).not.toHaveBeenCalled()

    api.mockReturnValue(new Promise(() => {}))
    fireEvent.click(submit())
    await waitFor(() => expect(screen.queryByRole("alert")).toBeNull())
  })

  it("mất mạng thì báo bằng tiếng Việt, không hiện lỗi của trình duyệt", async () => {
    api.mockRejectedValue(new TypeError("Failed to fetch"))
    fillAndSubmit()

    await waitFor(() =>
      expect(alerts()).toEqual([
        "Chưa đăng nhập đượcMáy chủ chưa phản hồi đúng. Kiểm tra mạng rồi thử lại.",
      ])
    )
  })
})
