const { AttachmentBuilder } = require("discord.js");
const path = require("path");
const { logButFancy } = require("../../utils");

module.exports = {
  args: null,
  description: "Is it time for a cheeky nando's?",
  aliases: ["cheeky-nandos-time", "is-it-cheeky-nandos-time", "nandos", "peri-peri-wings"],
  async execute({ message }) {
    logButFancy("infofun", message.author.displayName + " (" + message.author.id + ") wants to know if its cheeky nando's time")
    try {
      await message.react("🛎");
    } catch(_) { /* empty */ }
    await message.reply("it's always time for a cheeky nandos innit mate stop chatting rubbish and just go get some peri peri wings already");
  }
};
