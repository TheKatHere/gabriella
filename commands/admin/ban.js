const { User } = require("../../args.js");
const { client } = require("../../index.js");
const { logButFancy } = require("../../utils.js");

module.exports = {
  args: [new User()],
  aliases: ["KILL!", "burn-with-fire", "end", "murder"],
  description: "Bans bad guy",
  extDescription: "It doesn't actually ban them, it just says they are banned.",
  async execute({ message, args }) {
    const [userId] = args;
    const user = await client.users.fetch(userId);
<<<<<<< HEAD
<<<<<<< HEAD
    logButFancy("warnadmin", message.author.displayName + " (" + message.author.id + ") has \"banned\" "+ user.displayName + " (" + user + ")");
=======
    logButFancy("warnadmin", message.author.displayName + " (" + message.author.userId + ") has \"banned\"" + user);
>>>>>>> a52ffff (Drive-in Theatre)
=======
    logButFancy("warnadmin", message.author.displayName + " (" + message.author.id + ") has \"banned\" "+ user.displayName + " (" + user + ")");
>>>>>>> 49b4344 (Log, but fancy!)
    await message.reply({
      content: `${user.toString()} is now banned forever permanently 😂 (||Joe king||)`,
      allowedMentions: { parse: [] },
    });
  },
};
