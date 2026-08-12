"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FieldWrapper, TextInput, TextArea, SelectInput } from "@/components/ui/Field";
import { CATEGORY_LABELS } from "@/lib/constants";
import { validateExpenseForm, isFormValid } from "@/lib/validation";
import { todayIso } from "@/lib/utils";
import { useExpenses } from "@/context/ExpenseContext";
import type { Expense, ExpenseFormErrors, ExpenseFormValues } from "@/types/expense";

interface ExpenseFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  expense?: Expense | null;
}

const EMPTY_VALUES: ExpenseFormValues = {
  date: todayIso(),
  amount: "",
  category: "Food",
  description: "",
};

function toFormValues(expense: Expense): ExpenseFormValues {
  return {
    date: expense.date,
    amount: String(expense.amount),
    category: expense.category,
    description: expense.description,
  };
}

export function ExpenseFormModal({ isOpen, onClose, expense }: ExpenseFormModalProps) {
  const { addExpense, updateExpense } = useExpenses();
  const [values, setValues] = useState<ExpenseFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ExpenseFormErrors>({});
  const isEditing = Boolean(expense);

  useEffect(() => {
    if (isOpen) {
      setValues(expense ? toFormValues(expense) : EMPTY_VALUES);
      setErrors({});
    }
  }, [isOpen, expense]);

  function handleChange<K extends keyof ExpenseFormValues>(key: K, value: ExpenseFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validateExpenseForm(values);
    setErrors(validationErrors);
    if (!isFormValid(validationErrors)) return;

    const input = {
      date: values.date,
      amount: Number(values.amount),
      category: values.category,
      description: values.description.trim(),
    };

    if (expense) {
      updateExpense(expense.id, input);
    } else {
      addExpense(input);
    }
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? "Edit Expense" : "Add Expense"}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FieldWrapper label="Date" htmlFor="date" error={errors.date}>
            <TextInput
              id="date"
              type="date"
              max={todayIso()}
              value={values.date}
              error={Boolean(errors.date)}
              onChange={(e) => handleChange("date", e.target.value)}
            />
          </FieldWrapper>

          <FieldWrapper label="Amount" htmlFor="amount" error={errors.amount}>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                $
              </span>
              <TextInput
                id="amount"
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                placeholder="0.00"
                className="pl-6"
                value={values.amount}
                error={Boolean(errors.amount)}
                onChange={(e) => handleChange("amount", e.target.value)}
              />
            </div>
          </FieldWrapper>
        </div>

        <FieldWrapper label="Category" htmlFor="category" error={errors.category}>
          <SelectInput
            id="category"
            value={values.category}
            error={Boolean(errors.category)}
            onChange={(e) => handleChange("category", e.target.value as ExpenseFormValues["category"])}
          >
            {CATEGORY_LABELS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </SelectInput>
        </FieldWrapper>

        <FieldWrapper label="Description" htmlFor="description" error={errors.description}>
          <TextArea
            id="description"
            rows={3}
            placeholder="What was this expense for?"
            value={values.description}
            error={Boolean(errors.description)}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </FieldWrapper>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{isEditing ? "Save Changes" : "Add Expense"}</Button>
        </div>
      </form>
    </Modal>
  );
}
