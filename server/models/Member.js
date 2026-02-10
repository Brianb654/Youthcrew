const User = require('./User'); // always require the same User model

// Example function to create a member
async function createMember(data) {
  try {
    const member = new User({
      name: data.name,
      email: data.email,
      role: 'member' // always safe, included in enum
    });

    await member.save();
    console.log('Member created successfully:', member);
    return member;
  } catch (err) {
    console.error('Error creating member:', err.message);
    throw err;
  }
}

module.exports = { createMember };

