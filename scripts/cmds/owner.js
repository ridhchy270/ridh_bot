const fs = require("fs-extra");
const request = require("request");
const path = require("path");

module.exports = {
  config: {
    name: "owner",
    aliases: ["info"],
    version: "1.3.0",
    author: "Anik Islam Sadik",
    role: 0,
    shortDescription: "Owner information with image",
    category: "Information",
    guide: {
      en: "owner"
    }
  },

  onStart: async function ({ api, event }) {
    const ownerText = 
`╭─ 👑 𝐎𝐰𝐧𝐞𝐫 𝐈𝐧𝐟𝐨 👑 ─╮
│ 👤 𝐍𝐚𝐦𝐞 : 𝐑𝐢𝐝𝐡 𝐈𝐬𝐥𝐚𝐦 𝐀𝐲𝐚𝐧
│ 🦋 𝐍𝐢𝐜𝐤 : 𝐙𝐚𝐱𝐲
│ 🎂 𝐀𝐠𝐞 : 𝟏𝟖+
│ 💘 𝐑𝐞𝐥𝐚𝐭𝐢𝐨𝐧 : Singel
│ 🎓 𝐏𝐫𝐨𝐟𝐞𝐬𝐬𝐢𝐨𝐧 : Job holders 
│ 📚 𝐄𝐝𝐮𝐜𝐚𝐭𝐢𝐨𝐧 : 𝐒𝐒𝐂 𝟐𝟓
│ 🏡 𝐋𝐨𝐜𝐚𝐭𝐢𝐨𝐧 : 𝐂𝐨𝐱'𝐬 𝐁𝐚𝐳𝐚𝐫
├─ 🔗 𝐂𝐨𝐧𝐭𝐚𝐜𝐭 ─╮
│ 📘 𝐅𝐚𝐜𝐞𝐛𝐨𝐨𝐤 : 𝐑𝐢𝐝𝐡 𝐈𝐬𝐥𝐚𝐦 𝐀𝐲𝐚𝐧
│ 💬 𝐌𝐞𝐬𝐬𝐞𝐧𝐠𝐞𝐫 : 𝐑𝐢𝐝𝐡 𝐈𝐬𝐥𝐚𝐦 𝐀𝐲𝐚𝐧
│ 📞 𝐖𝐡𝐚𝐭𝐬𝐀𝐩𝐩 : 𝟎𝟏𝟖𝟐𝟓𝟕𝟖𝟒𝟐𝟕𝟒
╰────────────────╯

    const cacheDir = path.join(__dirname, "cache");
    const imgPath = path.join(cacheDir, "owner.jpg");

    if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir);

    const imgLink = "https://i.imgur.com/gyVwtoC.gif";

    const send = () => {
      api.sendMessage(
        {
          body: ownerText,
          attachment: fs.createReadStream(imgPath)
        },
        event.threadID,
        () => fs.unlinkSync(imgPath),
        event.messageID
      );
    };

    request(encodeURI(imgLink))
      .pipe(fs.createWriteStream(imgPath))
      .on("close", send)
  }
};
