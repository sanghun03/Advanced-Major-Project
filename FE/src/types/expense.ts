// DTO 타입 파일: 프론트가 백엔드와 주고받는 요청/응답 데이터 형식을 정의합니다.
export interface CreateExpenseRequestDto {
  description: string;
  amount: number;
}

export interface ExpenseResponseDto {
  id: number;
  description: string;
  amount: number;
  createdAt: string;
}
