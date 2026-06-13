export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong"
): string => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    typeof (error as { response?: { data?: { message?: unknown } } }).response
      ?.data?.message === "string"
  ) {
    return (error as { response: { data: { message: string } } }).response.data
      .message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error &&
    Array.isArray(
      (error as { response?: { data?: { message?: unknown } } }).response?.data
        ?.message
    )
  ) {
    const messages = (
      error as { response: { data: { message: string[] } } }
    ).response.data.message;
    return messages.join(", ");
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
};
