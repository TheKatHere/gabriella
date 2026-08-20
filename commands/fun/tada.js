const { EmbedBuilder, AttachmentBuilder } = require("discord.js");
const { Text, Num, Bool, Union } = require("../../args.js");
const { client } = require("../../index.js");
const { logButFancy } = require("../../utils.js");

module.exports = {
  description: "Send soo many tada emojis",
  execute({ message }) {
      logButFancy("infofun", message.author.displayName + " (" + message.author.id + ") 🎉" )
    const amount = Math.floor(Math.random() * 4) + 2;
    message.reply("🎉".repeat(amount));
  },
};
