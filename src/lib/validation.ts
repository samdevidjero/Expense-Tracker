import type { ExpenseFormErrors, ExpenseFormValues } from "@/types/expense";
import { todayIso } from "@/lib/utils";

export function validateExpenseForm(values: ExpenseFormValues): ExpenseFormErrors {
  const errors: ExpenseFormErrors = {};

  if (!values.date) {
    errors.date = "Date is required.";
  } else if (values.date > todayIso()) {
    errors.date = "Date cannot be in the future.";
  }

  const amountNum = Number(values.amount);
  if (!values.amount.trim()) {
    errors.amount = "Amount is required.";
  } else if (Number.isNaN(amountNum)) {
    errors.amount = "Amount must be a number.";
  } else if (amountNum <= 0) {
    errors.amount = "Amount must be greater than zero.";
  } else if (amountNum > 1_000_000) {
    errors.amount = "Amount seems too large.";
  }

  if (!values.category) {
    errors.category = "Category is required.";
  }

  const description = values.description.trim();
  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length < 2) {
    errors.description = "Description is too short.";
  } else if (description.length > 200) {
    errors.description = "Description must be under 200 characters.";
  }

  return errors;
}

export function isFormValid(errors: ExpenseFormErrors): boolean {
  return Object.keys(errors).length === 0;
}
