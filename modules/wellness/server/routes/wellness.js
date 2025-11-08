'use strict';

var controllerFactory = require('../controllers/wellness');

module.exports = function(System) {
  var controller = controllerFactory(System);
  var routes = [];

  routes.push({
    method: 'get',
    path: '/journal',
    handler: controller.listJournal,
    authorized: true
  });

  routes.push({
    method: 'post',
    path: '/journal',
    handler: controller.createJournal,
    authorized: true
  });

  routes.push({
    method: 'get',
    path: '/journal/:entryId',
    handler: controller.getJournal,
    authorized: true
  });

  routes.push({
    method: 'get',
    path: '/insights',
    handler: controller.getInsights,
    authorized: true
  });

  routes.push({
    method: 'get',
    path: '/graph',
    handler: controller.getGraph,
    authorized: true
  });

  routes.push({
    method: 'get',
    path: '/integrations',
    handler: controller.getIntegrations,
    authorized: true
  });

  routes.push({
    method: 'get',
    path: '/context',
    handler: controller.getContext,
    authorized: true
  });

  routes.push({
    method: 'get',
    path: '/chat/history',
    handler: controller.getChatHistory,
    authorized: true
  });

  routes.push({
    method: 'post',
    path: '/chat',
    handler: controller.sendChat,
    authorized: true
  });

  return routes;
};
