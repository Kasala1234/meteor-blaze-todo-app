import { Template } from 'meteor/templating';
import { Meteor } from 'meteor/meteor';
import { TasksCollection } from '../../common/collections.js';
import './task.html';

Template.task.events({
  'click .toggle-checked'() {
    // Call the update method securely
    Meteor.call('tasks.updateChecked', this._id, !this.checked);
  },
  
  'click .delete'() {
    Meteor.call('tasks.remove', this._id);
  },

  'dragstart .task-item'(event) {
    event.originalEvent.dataTransfer.setData('text/plain', this._id);
  },

  'dragover .task-item'(event) {
    event.preventDefault(); 
  },

  'drop .task-item'(event) {
    event.preventDefault();
    
    const draggedTaskId = event.originalEvent.dataTransfer.getData('text/plain');
    const targetTaskId = this._id;

    if (draggedTaskId === targetTaskId) return;

    Meteor.call('tasks.swapOrder', draggedTaskId, targetTaskId);
  }
});