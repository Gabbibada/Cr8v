"use client";

import { startTransition, useActionState } from "react";
import type { FormState } from "../actions";

/** Runs a form action without React's automatic reset, so nothing typed is lost when there's an error. */
export function useFormAction(action: (prev: FormState, formData: FormData) => Promise<FormState>) {
  const [state, dispatch, pending] = useActionState(action, {});

  function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget, event.nativeEvent.submitter);
    startTransition(() => dispatch(formData));
  }

  return { state, pending, formProps: { action: dispatch, onSubmit, noValidate: true } };
}
