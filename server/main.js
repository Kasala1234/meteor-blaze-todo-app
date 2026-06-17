import '../common/collections.js';
import { Meteor } from 'meteor/meteor';
import { TasksCollection } from '../common/collections.js';

Meteor.startup(async () => {
  // Publish all tasks to connected clients securely
  Meteor.publish('tasks.all', function () {
    return TasksCollection.find({});
  });
});