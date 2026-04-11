// API 호출 파일: 환경변수에 저장된 백엔드 주소를 읽어 GET /expenses, POST /expenses와 통신합니다.
import type {
  CreateExpenseRequestDto,
  ExpenseResponseDto,
} from "../types/expense";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/api";

export async function getExpenses(): Promise<ExpenseResponseDto[]> {
  const response = await fetch(`${API_BASE_URL}/expenses`);

  if (!response.ok) {
    throw new Error("Failed to fetch expenses");
  }

  const data = (await response.json()) as ExpenseResponseDto[];
  return data;
}

export async function createExpense(
  requestDto: CreateExpenseRequestDto,
): Promise<ExpenseResponseDto> {
  const response = await fetch(`${API_BASE_URL}/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestDto),
  });

  if (!response.ok) {
    throw new Error("Failed to create expense");
  }

  const data = (await response.json()) as ExpenseResponseDto;
  return data;
}
