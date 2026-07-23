import { NextResponse } from "next/server";

/**
 * Create a success response
 */
export function createSuccessResponse(data, message, status = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
      ...(message && { message }),
    },
    { status }
  );
}

/**
 * Create an error response
 */
function getErrorCauseMessage(error) {
  const cause = error?.cause;
  if (!cause) return undefined;
  if (typeof cause === "string") return cause;
  if (cause instanceof Error) return cause.message;
  if (typeof cause.message === "string") return cause.message;
  return undefined;
}

export function createErrorResponse(error, status = 500) {
  const isDevelopment = process.env.NODE_ENV === "development";
  const causeMessage = getErrorCauseMessage(error);

  return NextResponse.json(
    {
      success: false,
      error: causeMessage || error.message || "Internal server error",
      ...(isDevelopment && {
        details: {
          message: error.message,
          cause: causeMessage,
          stack: error.stack,
          name: error.name,
          ...(error.code && { code: error.code }),
        },
      }),
    },
    { status },
  );
}

/**
 * Create a validation error response
 */
export function createValidationErrorResponse(errors, status = 400) {
  return NextResponse.json(
    {
      success: false,
      error: errors,
    },
    { status }
  );
}

/**
 * Handle API route errors
 */
export function handleApiError(
  error,
  defaultMessage = "Internal server error"
) {
  if (error instanceof Error) {
    return {
      message: error.message || defaultMessage,
      status: 500,
    };
  }

  return {
    message: defaultMessage,
    status: 500,
  };
}
