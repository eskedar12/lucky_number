function ok(res, data, status = 200) {
  return res.status(status).json({ success: true, data });
}

function fail(res, message, status = 400, code = undefined) {
  return res.status(status).json({ success: false, error: { message, code } });
}

module.exports = { ok, fail };
