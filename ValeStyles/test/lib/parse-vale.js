// Parse Vale's JSON output. When Vale stops before it lints, for example on a
// rule it can't load, it writes the reason to stderr or as a JSON error: show it.
function parseVale(vale) {
  if (vale.error) { throw vale.error }

  const stdout = vale.stdout.toString()
  const stderr = vale.stderr.toString()

  let output
  try {
    output = JSON.parse(stdout)
  }
  catch (err) {
    throw new Error(`Vale exited with ${vale.status} and no JSON output.\n${stdout}${stderr}`)
  }
  if (output.Code && output.Text) {
    throw new Error(`Vale exited with ${vale.status}: ${output.Code} ${output.Text}`)
  }
  return output
}

module.exports = { parseVale }
