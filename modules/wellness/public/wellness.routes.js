'use strict';

angular.module('atwork.wellness')
  .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/wellness', {
        templateUrl: '/modules/wellness/views/dashboard.html',
        controller: 'WellnessCtrl',
        resolve: {
          initialData: ['appWellness', function(appWellness) {
            return appWellness.bootstrap();
          }]
        }
      });
    $locationProvider.html5Mode(true);
  }]);
