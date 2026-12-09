module.exports = {
  config: {
    name: "adminReactUnsend",
    version: "1.0",
    author: "Ridh Islam Ayan",
    category: "events"
  },

  onStart: async function ({ api, event }) {
    // Sudhu reaction aslei kaj korbe
    if (event.type !== "message_reaction") return;

    // Tor admin ID gula - config.json theke newa
    const adminIDs = ["61595452016831", "61553004827618"];
    if (!adminIDs.includes(event.userID)) return;

    // Kon react dile unsend hobe
    const unsendReacts = ["🫯", "💉"];

    if (unsendReacts.includes(event.reaction)) {
      try {
        await api.unsendMessage(event.messageID);
        console.log(`Admin react ${event.reaction} diye msg unsend korse: ${event.messageID}`);
      } catch (e) {
        console.log("Unsend hoynai:", e.message);
      }
    }
  }
};
