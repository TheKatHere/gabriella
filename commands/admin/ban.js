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
    logButFancy("warnadmin", message.author.displayName + " (" + message.author.id + ") has \"banned\" "+ user.displayName + " (" + user + ")");
    await message.reply({
      content: `${user.toString()} is now banned forever permanently 😂 (||Joe king||)`,
      allowedMentions: { parse: [] },
    });
  },
};
