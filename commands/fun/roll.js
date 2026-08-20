const { EmbedBuilder, AttachmentBuilder } = require("discord.js");
const { Text, Num, Bool, Union } = require("../../args.js");
const { client } = require("../../index.js");
const { logButFancy } = require("../../utils.js");

module.exports = {
  args: [new Num({ whole: true, min: 1, default: 6 })],
  description: "Roll a random number",
  execute({ message, args }) {

      logButFancy("infofun", message.author.displayName + " (" + message.author.id + ") Rolled A Die with args "+args)
    const [sides] = args;
    const result = Math.floor(Math.random() * sides) + 1;
    message.reply(`rolled ${result} (1-${sides})`);
  },
};
