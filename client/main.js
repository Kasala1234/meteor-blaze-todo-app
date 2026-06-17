import { Template } from 'meteor/templating';
import { Meteor } from 'meteor/meteor';
import { TasksCollection } from '../common/collections.js';
import './main.html';
import './components/task.js';

// --- ADD THIS SUBSCRIPTION BLOCK ---
Template.body.onCreated(function bodyOnCreated() {
  this.subscribe('tasks.all');
});
// -----------------------------------

Template.body.helpers({
  tasks() {
    return TasksCollection.find({}, { sort: { order: 1, createdAt: -1 } });
  },
});

Template.body.events({
  'submit .new-task'(event) {
    event.preventDefault();

    const target = event.target;
    const text = target.text.value;
    const category = target.category.value;

    Meteor.call('tasks.insert', text, category, (error) => {
      if (error) {
        alert("Error saving task: " + error.reason);
      }
    });

    target.text.value = '';
  },
});