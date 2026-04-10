// 지출 입력 폼 파일: 내용과 금액을 입력받고 저장 버튼 클릭 시 POST API 요청을 보냅니다.
import { useState } from "react";
import type { CreateExpenseRequestDto } from "../types/expense";

interface ExpenseFormProps {
  onSubmit: (requestDto: CreateExpenseRequestDto) => Promise<void>;
  isSaving: boolean;
}

const initialFormValue: CreateExpenseRequestDto = {
  description: "",
  amount: 0,
};

export function ExpenseForm({ onSubmit, isSaving }: ExpenseFormProps) {
  const [formValue, setFormValue] =
    useState<CreateExpenseRequestDto>(initialFormValue);

  const handleDescriptionChange = (value: string) => {
    setFormValue((previous) => ({
      ...previous,
      description: value,
    }));
  };

  const handleAmountChange = (value: string) => {
    setFormValue((previous) => ({
      ...previous,
      amount: Number(value),
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formValue.description.trim() || formValue.amount <= 0) {
      return;
    }

    await onSubmit({
      description: formValue.description.trim(),
      amount: formValue.amount,
    });

    setFormValue(initialFormValue);
  };

  return (
    <section className="panel">
      <div className="panel__header">
        <h2 className="panel__title">지출 입력</h2>
        <p className="panel__description">
          예: 이치란 라멘 / 1000엔 같은 식으로 빠르게 기록합니다.
        </p>
      </div>

      <form className="expense-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">장소/내용</span>
          <input
            className="field__input"
            type="text"
            placeholder="예: 이치란 라멘"
            value={formValue.description}
            onChange={(event) => handleDescriptionChange(event.target.value)}
          />
        </label>

        <label className="field">
          <span className="field__label">금액</span>
          <input
            className="field__input"
            type="number"
            min="1"
            placeholder="예: 1000"
            value={formValue.amount === 0 ? "" : formValue.amount}
            onChange={(event) => handleAmountChange(event.target.value)}
          />
        </label>

        <button className="primary-button" type="submit" disabled={isSaving}>
          {isSaving ? "저장 중..." : "저장"}
        </button>
      </form>
    </section>
  );
}
