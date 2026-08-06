function ok(res, data, status = 200) {
  return res.status(status).json({ success: true, data });
}

function fail(res, message, status = 400, code = undefined) {
  return res.status(status).json({ success: false, error: { message, code } });
}

/**
 * Shared 422 responder for zod's safeParse failures. The raw zod message
 * alone (e.g. "Expected integer, received float") doesn't say which field
 * it's about when a payload has several — this prefixes the field path so
 * the error is actually actionable instead of a guessing game.
 */
function failValidation(res, zodResult) {
  const issue = zodResult.error.errors[0];
  const field = issue.path.join('.') || 'request';
  return fail(res, `${field}: ${issue.message}`, 422);
}

module.exports = { ok, fail, failValidation };
