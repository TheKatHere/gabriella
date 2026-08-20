const { client } = require("../../index.js");
const { logButFancy } = require("../../utils.js");

module.exports = {
  description: "KILLS the bot",
  aliases: ["STOP!!!","burger", "#", "you-thought-you-could-get-past-me-HUH?-well-think-again-buddy"],
  extDescription: "Kills the bot, it will need to be restarted manually.",
  async execute({ message }) {
    logButFancy("fataladmin", message.author.displayName + " (" + message.author.id + ") has KILLED ME!!!!")
    await message.reply("☹");
    client.destroy();
  },
};
