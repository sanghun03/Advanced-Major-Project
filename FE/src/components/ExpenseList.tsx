// 지출 목록 파일: GET API로 받아온 지출 데이터를 시간순 카드 목록으로 보여줍니다.
import type { ExpenseResponseDto } from "../types/expense";

interface ExpenseListProps {
  expenses: ExpenseResponseDto[];
  isLoading: boolean;
  errorMessage: string;
}

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function ExpenseList({
  expenses,
  isLoading,
  errorMessage,
}: ExpenseListProps) {
  return (
    <section className="panel">
      <div className="panel__header">
        <h2 className="panel__title">지출 타임라인</h2>
        <p className="panel__description">
          저장된 지출이 최신순으로 아래에 쌓입니다.
        </p>
      </div>

      {isLoading ? <p className="status-text">불러오는 중...</p> : null}
      {!isLoading && errorMessage ? (
        <p className="status-text status-text--error">{errorMessage}</p>
      ) : null}
      {!isLoading && !errorMessage && expenses.length === 0 ? (
        <p className="status-text">아직 저장된 지출이 없습니다.</p>
      ) : null}

      {!isLoading && !errorMessage && expenses.length > 0 ? (
        <ul className="expense-list">
          {expenses.map((expense) => (
            <li key={expense.id} className="expense-card">
              <div className="expense-card__top">
                <strong className="expense-card__title">
                  {expense.description}
                </strong>
                <span className="expense-card__amount">
                  {expense.amount.toLocaleString()}엔
                </span>
              </div>
              <time className="expense-card__date">
                {dateFormatter.format(new Date(expense.createdAt))}
              </time>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
