'use strict';

const { createHash } = require('crypto');

module.exports = function (env) {
  const hash = createHash('md5');
  hash.update(JSON.stringify(env));
  return hash.digest('hex');
};
