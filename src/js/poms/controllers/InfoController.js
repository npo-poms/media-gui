angular.module('poms.media.controllers').controller('InfoController', [
    '$scope',
    '$http',
    'appConfig',
    '$modalInstance',
    'PomsEvents',
    'InfoService',
    'SearchService',
    (function() {

        function InfoController($scope, $http, appConfig, $modalInstance, PomsEvents, InfoService, SearchService) {

            this.pomsEvents = PomsEvents;
            this.infoService = InfoService;
            this.searchService = SearchService;

            this.$scope = $scope;
            this.$http = $http;
            this.appConfig = appConfig;
            this.$modalInstance = $modalInstance;

            this.init();
        }

        InfoController.prototype = {

            cancel : function() {
                this.$modalInstance.dismiss();
            },

            init : function() {
                this.infoService.getInfo().then(
                        function(info) {
                            this.$scope.info = info;
                        }.bind(this),
                        function(error) {
                            this.$scope.$emit(this.pomsEvents.error, error);
                        }.bind(this)
                );
                // VERSIES.adoc of media (Dutch summary of VERSIONS.adoc), converted to an html fragment during the build of the media server.
                // It is shown with ng-bind-html, so it is sanitized, and not compiled by angular.
                this.$http.get(this.appConfig.apiHost + '/VERSIES.html', {cache: true}).then(
                        function(response) {
                            this.$scope.versions = response.data;
                        }.bind(this),
                        function() {
                            // not available (e.g. an older media server), just don't show it
                            this.$scope.versions = null;
                        }.bind(this)
                );
            },

            showUserUpdates : function( displayName ) {
                this.searchService.searchUserUpdates( displayName );
                this.cancel();
            },

            showUserUpdatesLastHour : function( displayName ) {
                var start = new Date();
                var stop = new Date();

                start.setHours(start.getHours() - 1);

                this.searchService.searchUserUpdates( displayName, { start: start, stop : stop } );
                this.cancel();
            },

            showUserUpdatesLastDay : function( displayName ) {
                var start = new Date(),
                        stop = new Date();

                start.setDate(start.getDate() - 1);

                this.searchService.searchUserUpdates( displayName, { start: start, stop : stop } );
                this.cancel();
            }
        };

        return InfoController;
    }())
]);
