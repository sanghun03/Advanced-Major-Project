// 메인 페이지 파일: API 호출, 폼 제출, 목록 새로고침을 연결하는 화면 단위 컴포넌트입니다.
import { useEffect, useState } from "react";
import { createExpense, getExpenses } from "../api/expenseApi";
import { ExpenseForm } from "../components/ExpenseForm";
import { ExpenseList } from "../components/ExpenseList";
import type {
  CreateExpenseRequestDto,
  ExpenseResponseDto,
} from "../types/expense";

export function ExpensePage() {
  const [expenses, setExpenses] = useState<ExpenseResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    void loadExpenses();
  }, []);

  const loadExpenses = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const expenseList = await getExpenses();
      setExpenses(expenseList);
    } catch {
      setErrorMessage("지출 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateExpense = async (requestDto: CreateExpenseRequestDto) => {
    setIsSaving(true);
    setErrorMessage("");

    try {
      const createdExpense = await createExpense(requestDto);
      setExpenses((previous) => [createdExpense, ...previous]);
    } catch {
      setErrorMessage("지출 저장에 실패했습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="hero-panel__eyebrow">Travel Expense Logger</p>
        <h1 className="hero-panel__title">무지성 여행 지출 기록기</h1>
        <p className="hero-panel__description">
          여행 중 먹고 쓰고 산 내용을 빠르게 적고 바로 저장하는 초간단
          지출 메모장입니다.
        </p>
      </section>

      <section className="content-grid">
        <ExpenseForm onSubmit={handleCreateExpense} isSaving={isSaving} />
        <ExpenseList
          expenses={expenses}
          isLoading={isLoading}
          errorMessage={errorMessage}
        />
      </section>
    </main>
  );
}
