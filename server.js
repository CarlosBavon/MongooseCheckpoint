// Import required modules
require('dotenv').config();//Load envirenment variables from .env file
const mongoose = require('mongoose');

//MongoDB Atlas connection URI from environment variables
const mongoURI = process.env.MONGO_URI;

//Connect to MongoDB using Mongoose
mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Connection error:', err));

//Define Person Schema
const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    favoriteFoods: [String] //Array of strings
});

//Create Person model
const Person = mongoose.model('Person', personSchema);

/**
 * Creates and saves a single Person record
 * @param {string} name - Person's name
 * @param {number} age - Person's age
 * @param {string[]} favoriteFoods - Array of favorite foods
 * @param {function} callback - Node-style callback (err, data)
 */
function createAndSavePerson(name, age, favoriteFoods, callback) {
    const person = new Person({ name, age, favoriteFoods });

    person.save(function (err, data) {
        if (err) return callback(err);
        callback(null, data);
    });
}

/**
 * Creates multiple Person records
 * @param {Array} arrayOfPeople - Array of person objects
 * @param {function} callback - Node-style callback (err, data)
 */
function createManyPeople(arrayOfPeople, callback) {
    Person.create(arrayOfPeople, function (err, data) {
        if (err) return callback(err);
        callback(null, data);
    });
}

/**
 * Finds all people with a given name
 * @param {string} name - Name to search for
 * @param {function} callback - Node-style callback (err, data)
 */
function findPeopleByName(name, callback) {
    Person.find({ name }, function (err, data) {
        if (err) return callback(err);
        callback(null, data);
    });
}

/**
 * Finds one person by a favorite food
 * @param {string} food - Food to search for
 * @param {function} callback - Node-style callback (err, data)
 */
function findOneByFood(food, callback) {
    Person.findOne({ favoriteFoods: food }, function (err, data) {
        if (err) return callback(err);
        callback(null, data);
    });
}

/**
 * Finds a person by their ID
 * @param {string} personId - MongoDB _id
 * @param {function} callback - Node-style callback (err, data)
 */
function findPersonById(personId, callback) {
    Person.findById(personId, function (err, data) {
        if (err) return callback(err);
        callback(null, data);
    });
}

/**
 * Updates a person's favoriteFoods by adding hamburger
 * @param {string} personId - MongoDB _id
 * @param {function} callback - Node-style callback (err, data)
 */
function findEditThenSave(personId, callback) {
    Person.findById(personId, function (err, person) {
        if (err) return callback(err);

        // Add hamburger to favoriteFoods
        person.favoriteFoods.push('hamburger');

        person.save(function (err, updatedPerson) {
            if (err) return callback(err);
            callback(null, updatedPerson);
        });
    });
}

/**
 * Updates a person's age by their name
 * @param {string} personName - Name to search for
 * @param {function} callback - Node-style callback (err, data)
 */
function findAndUpdate(personName, callback) {
    Person.findOneAndUpdate(
        { name: personName },
        { age: 20 },
        { new: true }, // Return the updated document
        function (err, updatedDoc) {
            if (err) return callback(err);
            callback(null, updatedDoc);
        }
    );
}

/**
 * Removes a person by their ID
 * @param {string} personId - MongoDB _id
 * @param {function} callback - Node-style callback (err, data)
 */
function removeById(personId, callback) {
    Person.findByIdAndRemove(personId, function (err, removedDoc) {
        if (err) return callback(err);
        callback(null, removedDoc);
    });
}

/**
 * Removes all people with a given name
 * @param {string} name - Name to remove by
 * @param {function} callback - Node-style callback (err, data)
 */
function removeManyPeople(name, callback) {
    Person.remove({ name }, function (err, result) {
        if (err) return callback(err);
        callback(null, result);
    });
}

/**
 * Chain query helpers to find burrito lovers
 * @param {function} callback - Node-style callback (err, data)
 */
function queryChain(callback) {
    Person.find({ favoriteFoods: 'burritos' })
        .sort('name')
        .limit(2)
        .select('-age') // Exclude age field
        .exec(function (err, data) {
            if (err) return callback(err);
            callback(null, data);
        });
}

// Export all functions for testing or use in other modules
module.exports = {
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};