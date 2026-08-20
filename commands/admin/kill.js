const { client } = require("../../index.js");
const { logButFancy } = require("../../utils.js");

module.exports = {
  description: "KILLS the bot",
  aliases: ["STOP!!!","burger", "#", "you-thought-you-could-get-past-me-HUH?-well-think-again-buddy"],
  extDescription: "Kills the bot, it will need to be restarted manually.",
  async execute({ message }) {
<<<<<<< HEAD
<<<<<<< HEAD
    logButFancy("fataladmin", message.author.displayName + " (" + message.author.id + ") has KILLED ME!!!!")
=======
    logButFancy("fataladmin", "KILLED ME!!!")
>>>>>>> a52ffff (Drive-in Theatre)
=======
    logButFancy("fataladmin", message.author.displayName + " (" + message.author.id + ") has KILLED ME!!!!")
>>>>>>> 49b4344 (Log, but fancy!)
    await message.reply("☹");
    client.destroy();
  },
};
