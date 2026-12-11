// Points `typescript` at the TypeScript 7.1 install (the `typescript7` dev dependency),
// so that type-coverage-core takes its TypeScript 7 engine in a child process.
const Module = require('module')

const resolveFilename = Module._resolveFilename
Module._resolveFilename = function (request, parent, ...rest) {
  if (request === 'typescript' || request.startsWith('typescript/')) {
    return resolveFilename.call(this, request.replace(/^typescript/, 'typescript7'), parent, ...rest)
  }
  return resolveFilename.call(this, request, parent, ...rest)
}
