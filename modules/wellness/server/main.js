'use strict';

var routes = require('./routes/wellness');

module.exports = function(System) {
  var moduleName = 'wellness';
  var builtRoutes = routes(System);
  System.route(builtRoutes, moduleName);
};
