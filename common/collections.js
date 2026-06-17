import { Mongo } from 'meteor/mongo';
import { Meteor } from 'meteor/meteor';

export const TasksCollection = new Mongo.Collection('tasks');

Meteor.methods({
  async 'tasks.insert'(text, category) {
    // Crucial: Only execute the database insert logic on the true server backend
    if (Meteor.isServer) {
      try {
        const lastTask = await TasksCollection.findOneAsync({}, { sort: { order: -1 } });
        const nextOrder = lastTask ? (lastTask.order || 0) + 1 : 0;

        return await TasksCollection.insertAsync({
          text,
          category,
          checked: false,
          createdAt: new Date(),
          order: nextOrder,
        });
      } catch (error) {
        console.error("Error in tasks.insert:", error);
        throw new Meteor.Error('insert-failed', 'Failed to insert task');
      }
    }
  },

  async 'tasks.updateChecked'(taskId, checkedStatus) {
    if (Meteor.isServer) {
      try {
        return await TasksCollection.updateAsync(taskId, {
          $set: { checked: checkedStatus },
        });
      } catch (error) {
        console.error("Error in tasks.updateChecked:", error);
        throw new Meteor.Error('update-failed', 'Failed to update task');
      }
    }
  },

  async 'tasks.remove'(taskId) {
    if (Meteor.isServer) {
      try {
        return await TasksCollection.removeAsync(taskId);
      } catch (error) {
        console.error("Error in tasks.remove:", error);
        throw new Meteor.Error('remove-failed', 'Failed to remove task');
      }
    }
  },

  async 'tasks.swapOrder'(draggedId, targetId) {
    if (Meteor.isServer) {
      try {
        const draggedTask = await TasksCollection.findOneAsync(draggedId);
        const targetTask = await TasksCollection.findOneAsync(targetId);

        if (draggedTask && targetTask) {
          const draggedOrder = draggedTask.order || 0;
          const targetOrder = targetTask.order || 0;

          await TasksCollection.updateAsync(draggedId, { $set: { order: targetOrder } });
          await TasksCollection.updateAsync(targetId, { $set: { order: draggedOrder } });
        }
      } catch (error) {
        console.error("Error in tasks.swapOrder:", error);
        throw new Meteor.Error('swap-failed', 'Failed to swap task ordering');
      }
    }
  }
});