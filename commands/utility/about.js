const { EmbedBuilder } = require("discord.js");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { execSync } = require("child_process");
const { client } = require("../..");
const { logButFancy } = require("../../utils");
<<<<<<< HEAD
<<<<<<< HEAD
const { AttachmentBuilder } = require("discord.js");
=======
>>>>>>> 49b4344 (Log, but fancy!)
=======
const { AttachmentBuilder } = require("discord.js");
>>>>>>> 966d427 (Add banner field also fix)

function getCpuUsage() {
  const cpus = os.cpus();
  let totalIdle = 0;
  let totalTick = 0;

  cpus.forEach((cpu) => {
    for (const type in cpu.times) {
      totalTick += cpu.times[type];
    }
    totalIdle += cpu.times.idle;
  });

  const idle = totalIdle / cpus.length;
  const total = totalTick / cpus.length;
  const usage = (((total - idle) / total) * 100).toFixed(1);

  return {
    usage: `${usage}%`,
    cores: cpus.length,
    model: cpus[0].model.trim(),
  };
}

function getGpuUsage() {
  try {
    if (os.platform() === "win32") {
<<<<<<< HEAD
<<<<<<< HEAD
      /* DISCLAIMER: made by Artificial Intelligence 😨 */

=======
      
      
      /* DISCLAIMER: made by Artificial Intelligence 😨 */
      
      
>>>>>>> 49b4344 (Log, but fancy!)
=======
      /* DISCLAIMER: made by Artificial Intelligence 😨 */

>>>>>>> 966d427 (Add banner field also fix)
      const output = execSync(
        "wmic path win32_videocontroller get name,AdapterRAM /format:csv",
        { encoding: "utf-8" },
      );
      const lines = output
        .trim()
        .split("\n")
        .filter((l) => l.includes(","));
      if (lines.length > 1) {
        const parts = lines[1].split(",");
        const ram = parseInt(parts[1]) || 0;
        const name = parts.slice(2).join(",").trim() || "Unknown GPU";
        return {
          name,
          vram: ram ? `${(ram / 1073741824).toFixed(2)} GB` : "N/A",
        };
      }
    } else if (os.platform() === "linux") {
<<<<<<< HEAD
<<<<<<< HEAD
      /* this part was instead made by AutoTheKat Intelligence */

      const lspci = execSync("lspci | grep -i vga", { encoding: "utf-8" });
      // this gets the video adapter. output looks like this:
      // 01:00.0 VGA compatible controller: NVIDIA Corporation AD104 [GeForce RTX 4070] (rev a1)
      var name = lspci.match(/: (.+)/);
      // that cleans it up to look like this:
      // NVIDIA Corporation AD104 [GeForce RTX 4070] (rev a1)
      name = name[1];
      // for brevity i want to KILL the Corporation so
      if (name.substring(0, 6) == "NVIDIA") {
        name = name.split("Corporation");
        name = name[0] + name[1].substring(1);
      } else if (name.substring(0, 28) == "Advanced Micro Devices, Inc. ")
        name = "AMD, Inc. " + name.substring(28);
      else if (name.substring(0, 5) == "Intel") {
        name = name.split("Corporation");
        name = name[0] + name[1].substring(1);
      }
=======
      
      
=======
>>>>>>> 966d427 (Add banner field also fix)
      /* this part was instead made by AutoTheKat Intelligence */

      const lspci = execSync("lspci | grep -i vga", { encoding: "utf-8" });
      // this gets the video adapter. output looks like this:
      // 01:00.0 VGA compatible controller: NVIDIA Corporation AD104 [GeForce RTX 4070] (rev a1)
      var name = lspci.match(/: (.+)/);
      // that cleans it up to look like this:
      // NVIDIA Corporation AD104 [GeForce RTX 4070] (rev a1)
<<<<<<< HEAD

>>>>>>> 49b4344 (Log, but fancy!)
=======
      name = name[1];
      // for brevity i want to KILL the Corporation so
      if (name.substring(0, 6) == "NVIDIA") {
        name = name.split("Corporation");
        name = name[0] + name[1].substring(1);
      } else if (name.substring(0, 28) == "Advanced Micro Devices, Inc. ")
        name = "AMD, Inc. " + name.substring(28);
      else if (name.substring(0, 5) == "Intel") {
        name = name.split("Corporation");
        name = name[0] + name[1].substring(1);
      }
>>>>>>> 966d427 (Add banner field also fix)
      // Now, we need vram. This is a challenge to do driver-agnostically.
      var vramcount = 0;
      const exps = ["K", "M", "G", "T", "P", "E", "Z"];
      // Output is typically in the form of "512K" under coreutils.
<<<<<<< HEAD
<<<<<<< HEAD
      // as a little cheat, we can use the index of each of these,
=======
      // as a little cheat, we can use the index of each of these, 
>>>>>>> 49b4344 (Log, but fancy!)
=======
      // as a little cheat, we can use the index of each of these,
>>>>>>> 966d427 (Add banner field also fix)
      // since they're the power of 1024 that they correspond to.
      const vramlist = execSync(
        "lspci -vs " + lspci.substring(0, 7) + ' | grep "\=.*"',
        { encoding: "utf-8" },
      )
        .split("=")
        .slice(1)
        .forEach((element) => {
          element = element.split("]")[0];
          var c = exps.includes(element.slice(-1))
            ? 1024 ** exps.indexOf(element.slice(-1)) * element.slice(0, -1)
            : element.slice(0, -1);
          vramcount = vramcount < c ? c : vramcount;
        });
      return {
<<<<<<< HEAD
<<<<<<< HEAD
        name: name ? name : "Unknown GPU",
        vram: vramcount ? `${vramcount / 1024 ** 2} GB` : "idk",
=======
        name: name ? name[1] : "Unknown GPU",
        vram: vramcount
          ? `${vramcount / 1024 ** 2} GB`
          : "idk",
>>>>>>> 49b4344 (Log, but fancy!)
=======
        name: name ? name : "Unknown GPU",
        vram: vramcount ? `${vramcount / 1024 ** 2} GB` : "idk",
>>>>>>> 966d427 (Add banner field also fix)
      };
    }
  } catch {
    return { name: "Unable to detect", vram: "N/A" };
  }
  return { name: "N/A (unsupported platform)", vram: "N/A" };
}

module.exports = {
  args: [],
  description: "Information about gabriel",
  execute({ message, args }) {
    const packagePath = path.join(__dirname, "../../package.json");
    const packages = JSON.parse(fs.readFileSync(packagePath, "utf-8"));
    const { dependencies } = packages;
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 966d427 (Add banner field also fix)
    logButFancy(
      "infoutil",
      message.author.displayName +
        " (" +
        message.author.id +
        ") wanted to know what i'm all about with args " +
        args,
    );
<<<<<<< HEAD
    const depList = Object.entries(dependencies)
      .map(([name, version]) => "`" + `${name}: ${version + ","}` + "`")
=======
    logButFancy("infoutil", message.author.displayName + " (" + message.author.id + ") wanted to know what i'm all about with args "+args)
    const depList = Object.entries(dependencies)
      .map(
        ([name, version]) =>
          '`' + `${name}: ${(version + ',')}`+ '`',
      )
>>>>>>> 49b4344 (Log, but fancy!)
=======
    const depList = Object.entries(dependencies)
      .map(([name, version]) => "`" + `${name}: ${version + ","}` + "`")
>>>>>>> 966d427 (Add banner field also fix)
      .join("\n");
    const cpu = getCpuUsage();
    const gpu = getGpuUsage();
    const memUsed = ((os.totalmem() - os.freemem()) / 1073741824).toFixed(2);
    const memTotal = (os.totalmem() / 1073741824).toFixed(2);
    const uptime = os.uptime();
    var colour = "";
    var emoji = "";
    var osname = "";
    switch (os.platform()) {
      case "aix":
        colour = "Cyan";
        emoji = "<:bsd:1539772410738515968>";
        osname = "AIX";
        break;
      case "android":
        colour = "Green";
        emoji = "<:tux:1539777749827199039>";
        osname = "Android";
        break;
      case "darwin":
        colour = "Gray";
        emoji = "<:apl:1539768839732986007>";
        osname = "Apple macOS";
        break;
      case "freebsd":
        colour = "Red";
        emoji = "<:bsd:1539772410738515968>";
        osname = "FreeBSD";
        break;
      case "linux":
        colour = "Orange";
        emoji = "<:tux:1539777749827199039>";
        osname = "Linux";
        break;
      case "openbsd":
        colour = "Yellow";
        emoji = "<:bsd:1539772410738515968>";
<<<<<<< HEAD
<<<<<<< HEAD
        osname = "OpenBSD";
=======
        osname = "OpenBSD"
>>>>>>> 49b4344 (Log, but fancy!)
=======
        osname = "OpenBSD";
>>>>>>> 966d427 (Add banner field also fix)
        break;
      case "sunos":
        colour = "Orange";
        emoji = "<:bsd:1539772410738515968>";
<<<<<<< HEAD
<<<<<<< HEAD
        osname = "Solaris";
=======
        osname = "Solaris"
>>>>>>> 49b4344 (Log, but fancy!)
=======
        osname = "Solaris";
>>>>>>> 966d427 (Add banner field also fix)
        break;
      case "win32":
        colour = "Blue";
        emoji = "<:msw:1539753664363634778>";
        osname = "Microsoft Windows:r:";
        break;
    }
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 966d427 (Add banner field also fix)
    const attachment = new AttachmentBuilder("databases/banner.png");
    var embw = 56;
    const embed = new EmbedBuilder()
      .setTitle("About")
      .setColor(colour)
      .setImage("attachment://banner.png")
<<<<<<< HEAD
=======
    const embed = new EmbedBuilder()
      .setTitle("About")
      .setColor(colour)
>>>>>>> 49b4344 (Log, but fancy!)
=======
>>>>>>> 966d427 (Add banner field also fix)
      .setFooter({ text: `i'm in about ${client.guilds.cache.size} servers` })
      .addFields(
        {
          name: `**${emoji + " " + osname}** ${os.release()}`,
          value: [
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 966d427 (Add banner field also fix)
            `${osname == "Apple macOS" ? "-# (or other Darwin-based OS)\n" : "\n"}` +
              ` **Uptime: ${uptime}s**`,
            `\`CPU: ${cpu.model} (${cpu.cores} cores)`.padEnd(embw) + "`",
            `\`RAM: ${memUsed} / ${memTotal} GB`.padEnd(embw) + "`",
            `\`GPU: ${gpu.name}`.padEnd(embw) + "`",
            `\`VRM: ${gpu.vram}`.padEnd(embw) + "`",
<<<<<<< HEAD
=======
            (`${(osname == "Apple macOS" ? "-# (or other Darwin-based OS)\n" : "\n") }`  
          + ` **Uptime: ${uptime}s**`),
            `\`   CPU: ${cpu.model} (${cpu.cores} cores)`.padEnd(62) + '`',
            `\`   GPU: ${gpu.name}`.padEnd(62) + '`',
            `\`  VRAM: ${gpu.vram}`.padEnd(62) + '`',
            `\`Memory: ${memUsed} / ${memTotal} GB`.padEnd(62) + '`'
>>>>>>> 49b4344 (Log, but fancy!)
=======
>>>>>>> 966d427 (Add banner field also fix)
          ].join("\n"),
          inline: false,
        },
        {
          name: "Dependencies",
<<<<<<< HEAD
<<<<<<< HEAD
          value: depList || "No dependencies found.",
=======
          value: (depList || "No dependencies found."),
>>>>>>> 49b4344 (Log, but fancy!)
=======
          value: depList || "No dependencies found.",
>>>>>>> 966d427 (Add banner field also fix)
          inline: true,
        },
      );

<<<<<<< HEAD
<<<<<<< HEAD
    return message.reply({ embeds: [embed], files: [attachment] });
=======
    return message.reply({ embeds: [embed] });
>>>>>>> 49b4344 (Log, but fancy!)
=======
    return message.reply({ embeds: [embed], files: [attachment] });
>>>>>>> 966d427 (Add banner field also fix)
  },
};
