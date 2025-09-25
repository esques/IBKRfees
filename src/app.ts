import * as angular from 'angular';
import { AppController } from './app.controller';

// Create the AngularJS application module
const app = angular.module('ibkrFeesApp', []);

// Register the controller
app.controller('AppController', AppController);

// Bootstrap the application
angular.element(document).ready(() => {
  angular.bootstrap(document, ['ibkrFeesApp']);
});
