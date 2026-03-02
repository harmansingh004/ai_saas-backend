const User = require("../models/User");

const useCredits = async (userId, amount) => {
  const user = await User.findById(userId);

  if (!user) throw new Error("User not found");

  if (user.credits < amount) {
    throw new Error("Not enough credits");
  }

  user.credits -= amount;
  await user.save();

  return user.credits;
};

module.exports = { useCredits };