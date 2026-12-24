import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

// Testing Library chỉ tự dọn DOM khi Vitest bật globals, repo này không bật.
afterEach(cleanup)
