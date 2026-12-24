import * as z from "zod"

/** Form login và route handler dùng chung. */
export const loginSchema = z.object({
  email: z.email({
    error: (issue) =>
      issue.input ? "Email không đúng định dạng" : "Nhập email",
  }),
  password: z.string().min(1, "Nhập mật khẩu"),
})

export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(1, "Nhập tên"),
})

/** Contract v1 chưa định nghĩa các field của `user`. Chốt ở nest-kit rồi mới thêm. */
export const userSchema = z.looseObject({})
