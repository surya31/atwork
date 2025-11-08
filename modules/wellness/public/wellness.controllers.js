'use strict';

angular.module('atwork.wellness')
  .controller('WellnessCtrl', [
    '$scope',
    '$mdToast',
    'appWellness',
    'initialData',
    function($scope, $mdToast, appWellness, initialData) {
      $scope.form = {
        mood: 'calm',
        title: '',
        body: '',
        tags: ''
      };

      $scope.moodPalette = [
        { key: 'joy', label: 'Joy', icon: '😊', color: 'md-warn' },
        { key: 'calm', label: 'Calm', icon: '😌', color: 'md-primary' },
        { key: 'focused', label: 'Focused', icon: '🎯', color: '' },
        { key: 'curious', label: 'Curious', icon: '🤔', color: '' },
        { key: 'neutral', label: 'Neutral', icon: '😐', color: '' },
        { key: 'reflective', label: 'Reflective', icon: '🪞', color: '' },
        { key: 'tired', label: 'Tired', icon: '🥱', color: '' },
        { key: 'overwhelmed', label: 'Overwhelmed', icon: '🌧️', color: '' },
        { key: 'sad', label: 'Sad', icon: '😢', color: '' },
        { key: 'anxious', label: 'Anxious', icon: '💭', color: '' }
      ];

      $scope.state = {
        entries: initialData.journal.entries,
        insights: initialData.insights,
        integrations: initialData.integrations,
        graph: initialData.graph || { nodes: [], edges: [] },
        context: initialData.context,
        chatHistory: initialData.chat.history || []
      };

      function notify(message) {
        $mdToast.show(
          $mdToast.simple()
            .textContent(message)
            .position('top right')
            .hideDelay(2500)
        );
      }

      $scope.isSelectedMood = function(key) {
        return $scope.form.mood === key;
      };

      $scope.selectMood = function(key) {
        $scope.form.mood = key;
      };

      $scope.submitEntry = function(form) {
        if (form && form.$invalid) {
          return;
        }

        if (!$scope.form.body && !$scope.form.title) {
          notify('Add a reflection or a title to capture this moment.');
          return;
        }

        var payload = angular.copy($scope.form);
        appWellness.saveJournal(payload).then(function(response) {
          $scope.state.entries.unshift(response.entry);
          $scope.state.insights = response.insights;
          $scope.form.body = '';
          $scope.form.title = '';
          $scope.form.tags = '';
          notify('Reflection anchored. I logged it to our shared mind-space.');
          refreshContext();
        });
      };

      function refreshContext() {
        appWellness.getContext().then(function(context) {
          $scope.state.context = context;
        });
        appWellness.getGraph().then(function(graph) {
          $scope.state.graph = graph;
        });
      }

      $scope.sendChat = function() {
        if (!$scope.chatInput) {
          return;
        }
        appWellness.sendChat({
          text: $scope.chatInput,
          mood: $scope.form.mood
        }).then(function(response) {
          $scope.state.chatHistory = response.history;
          $scope.chatInput = '';
        });
      };

      $scope.getMoodCount = function(key) {
        return ($scope.state.insights.counts && $scope.state.insights.counts[key]) || 0;
      };

      $scope.hasEntries = function() {
        return $scope.state.entries && $scope.state.entries.length > 0;
      };
    }
  ]);
