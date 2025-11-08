'use strict';

angular.module('atwork.wellness')
  .factory('appWellness', ['$http', '$q', function($http, $q) {
    var baseUrl = '/wellness';

    function unwrap(request) {
      return request.then(function(response) {
        return response.data;
      });
    }

    var service = {
      getJournal: function() {
        return unwrap($http.get(baseUrl + '/journal'));
      },

      saveJournal: function(payload) {
        return unwrap($http.post(baseUrl + '/journal', payload));
      },

      getInsights: function() {
        return unwrap($http.get(baseUrl + '/insights'));
      },

      getGraph: function() {
        return unwrap($http.get(baseUrl + '/graph'));
      },

      getIntegrations: function() {
        return unwrap($http.get(baseUrl + '/integrations'));
      },

      getContext: function() {
        return unwrap($http.get(baseUrl + '/context'));
      },

      getChatHistory: function() {
        return unwrap($http.get(baseUrl + '/chat/history'));
      },

      sendChat: function(payload) {
        return unwrap($http.post(baseUrl + '/chat', payload));
      },

      bootstrap: function() {
        return $q.all({
          journal: service.getJournal(),
          integrations: service.getIntegrations(),
          graph: service.getGraph(),
          chat: service.getChatHistory(),
          context: service.getContext()
        }).then(function(payload) {
          payload.insights = payload.journal.insights;
          return payload;
        });
      }
    };

    return service;
  }]);
