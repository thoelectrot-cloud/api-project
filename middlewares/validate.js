// Checks the request body with a Zod schema
function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: 'Invalid data', details: result.error.issues });
    }
    req.body = result.data;
    next();
  };
}

// Checks that :id is a positive whole number
function checkId(req, res, next, value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
    return res.status(400).json({ error: 'Invalid id' });
  }
  next();
}

module.exports = { validate, checkId };
