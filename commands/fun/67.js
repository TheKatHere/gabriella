const { AttachmentBuilder } = require("discord.js");
const path = require("path");
const { logButFancy } = require("../../utils");

module.exports = {
  args: [],
  aliases: ["mango-mustard", "six-seven"],
  description: "HAHAHA 67 😂🤣",
  execute({ message, args }) {
    logButFancy("infofun", message.author.displayName + " (" + message.author.id + "): SIX SEVENNNNNN!!!!! ")
    const attachment = new AttachmentBuilder(path.join(__dirname, "../../files/67.jpg"), {
      name: `67.jpg`
    });
    message.reply({
      files: [attachment]
    });
  }
};
